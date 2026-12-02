import { validateContact } from '../../src/utils/contactValidation';
interface Limiter { limit(options: {key: string}): Promise<{success: boolean}> }
interface Env {
    ALLOWED_ORIGINS: string; TURNSTILE_HOSTNAMES: string;
    TURNSTILE_SECRET_KEY: string; RESEND_API_KEY: string;
    CONTACT_FROM: string; CONTACT_TO: string;
    IP_LIMIT: Limiter; GLOBAL_LIMIT: Limiter;
}
const MAX_BYTES = 16384;
async function readBody(request: Request): Promise<unknown> {
    if (Number(request.headers.get('content-length')) > MAX_BYTES) throw new RangeError();
    const reader = request.body?.getReader();
    if (!reader) throw new SyntaxError();
    const decoder = new TextDecoder('utf-8', {fatal: true});
    let size = 0, text = '';
    try {
        while (true) {
            const {done, value} = await reader.read();
            if (done) break;
            size += value.byteLength;
            if (size > MAX_BYTES) { await reader.cancel(); throw new RangeError(); }
            text += decoder.decode(value, {stream: true});
        }
        return JSON.parse(text + decoder.decode());
    } finally { reader.releaseLock(); }
}
export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const origin = request.headers.get('Origin') ?? '';
        const allowed = (env.ALLOWED_ORIGINS ?? '').split(',').map(v => v.trim()).includes(origin) && !!origin;
        const headers = new Headers({'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'});
        if (allowed) headers.set('Access-Control-Allow-Origin', origin);
        const reply = (status: number, code: string) => new Response(JSON.stringify({ok: status === 200, code}), {status, headers});
        if (new URL(request.url).pathname !== '/contact') return reply(404,'not_found');
        if (!allowed) return reply(403,'origin');
        if (request.method === 'OPTIONS') {
            if (request.headers.get('Access-Control-Request-Method') !== 'POST' || (request.headers.get('Access-Control-Request-Headers') ?? '').toLowerCase().split(',').some(h => h.trim() && h.trim() !== 'content-type')) return reply(403,'preflight');
            headers.set('Access-Control-Allow-Methods','POST'); headers.set('Access-Control-Allow-Headers','Content-Type'); headers.set('Access-Control-Max-Age','600');
            return new Response(null,{status:204,headers});
        }
        if (request.method !== 'POST') { headers.set('Allow','POST, OPTIONS'); return reply(405,'method'); }
        if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return reply(415,'content_type');
        try {
            if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_FROM || !env.CONTACT_TO) return reply(503,'configuration');
            const ip = request.headers.get('CF-Connecting-IP');
            if (!ip) return reply(403,'client');
            if (!(await env.IP_LIMIT.limit({key:ip})).success) { headers.set('Retry-After','60'); return reply(429,'rate_limit'); }
            let body: unknown;
            try { body = await readBody(request); } catch(e) { return reply(e instanceof RangeError ? 413 : 400,'body'); }
            if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400,'body');
            const input = body as Record<string, unknown>;
            const result = validateContact(input);
            if (!result.valid || typeof input.token !== 'string' || !input.token || input.token.length > 2048 || typeof input.requestId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.requestId)) return reply(400,'validation');
            const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {method:'POST', body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:input.token,remoteip:ip}),signal:AbortSignal.timeout(8000)});
            if (!verification.ok) return reply(503,'verification_unavailable');
            const check = await verification.json() as {success?:boolean; hostname?:string; action?:string};
            const localTest = env.TURNSTILE_SECRET_KEY === '1x0000000000000000000000000000000AA' && ['localhost','127.0.0.1'].includes(new URL(origin).hostname);
            if (!check.success || (!localTest && (check.action !== 'contact' || !env.TURNSTILE_HOSTNAMES.split(',').map(v=>v.trim()).includes(check.hostname ?? '') || check.hostname !== new URL(origin).hostname))) return reply(403,'verification');
            if (!(await env.GLOBAL_LIMIT.limit({key:'contact'})).success) { headers.set('Retry-After','60'); return reply(429,'rate_limit'); }
            const {name,email,message} = result.data;
            const sent = await fetch('https://api.resend.com/emails', {method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`portfolio/${input.requestId}`},body:JSON.stringify({from:env.CONTACT_FROM,to:[env.CONTACT_TO],reply_to:email,subject:'Portfolio contact inquiry',text:`Name / Organization: ${name}\nEmail: ${email}\n\n${message}`}),signal:AbortSignal.timeout(10000)});
            if (!sent.ok) return reply(503,'delivery_unavailable');
            const receipt = await sent.json() as {id?:string};
            return receipt.id ? reply(200,'accepted') : reply(503,'delivery_unconfirmed');
        } catch { return reply(503,'unavailable'); }
    }
};
