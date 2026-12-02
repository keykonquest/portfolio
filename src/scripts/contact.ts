import {
    validateName,
    validateEmail,
    validateMessage,
    validateContact
} from '../utils/contactValidation';

import type {
    ContactField,
    ContactErrors,
    ContactData
} from '../utils/contactValidation';


type FormState =
    | 'idle'
    | 'submitting'
    | 'success'
    | 'error';

let formState: FormState = 'idle';


const form = document.querySelector<HTMLFormElement>('#contact-form');
const nameInput = form?.querySelector<HTMLInputElement>('#name');
const emailInput = form?.querySelector<HTMLInputElement>('#email');
const messageInput = form?.querySelector<HTMLTextAreaElement>('#message');
const submitButton = form?.querySelector<HTMLButtonElement>('#submit');
const formStatus = form?.querySelector<HTMLParagraphElement>('#formStatus');


const fields = {
    name: nameInput,
    email: emailInput,
    message: messageInput
};

const errorElements = {
    name: form?.querySelector<HTMLSpanElement>('#msgName'),
    email: form?.querySelector<HTMLSpanElement>('#msgEmail'),
    message: form?.querySelector<HTMLSpanElement>('#msgMessage')
};


function setFieldError(
    field: ContactField,
    error?: string
): void {
    const input = fields[field];
    const errorElement = errorElements[field];

    if (!input || !errorElement) return;

    errorElement.textContent = error ?? '';

    if (error) {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.removeAttribute('aria-invalid');
    }
}


function renderErrors(errors: ContactErrors): void {
    setFieldError('name', errors.name);
    setFieldError('email', errors.email);
    setFieldError('message', errors.message);
}


const validators = {
    name: validateName,
    email: validateEmail,
    message: validateMessage
};

const touchedFields = new Set<ContactField>();

function validateField(field: ContactField): void {
    const input = fields[field];

    if (!input) return;

    const error = validators[field](input.value);

    setFieldError(field, error);
}


const fieldNames: ContactField[] = [
    'name',
    'email',
    'message'
];

for (const field of fieldNames) {
    const input = fields[field];

    if (!input) continue;

    input.addEventListener('blur', () => {
        touchedFields.add(field);
        validateField(field);
    });

    input.addEventListener('input', () => {
        if (formState === 'success' || formState === 'error') setFormState('idle');
        if (touchedFields.has(field)) {
            validateField(field);
        }
    });
}


function setFormState(
    state: FormState,
    message: string = ''
): void {
    formState = state;

    const isSubmitting = state === 'submitting';

    if (form) {
        form.dataset.state = state;

        if (isSubmitting) {
            form.setAttribute('aria-busy', 'true');
        } else {
            form.removeAttribute('aria-busy');
        }
    }

    if (submitButton) {
        submitButton.disabled = isSubmitting || !ready || !token;

        submitButton.textContent = isSubmitting
            ? 'Sending...'
            : 'Send Message';
    }

    for (const field of fieldNames) {
        const input = fields[field];

        if (input) {
            input.readOnly = isSubmitting;
        }
    }

    if (formStatus) {
        formStatus.textContent = message;
    }
}


interface TurnstileAPI {
    render(element: HTMLElement, options: Record<string, unknown>): string;
    reset(id: string): void;
}
const browser = window as Window & { turnstile?: TurnstileAPI };
let token = '';
let ready = false;
let widget: string | undefined;
let endpoint: URL | undefined;
const challenge = form?.querySelector<HTMLElement>('#contact-challenge');
let requestId = crypto.randomUUID();

function refreshButton(): void {
    if (submitButton) submitButton.disabled = !ready || !token || formState === 'submitting';
}

function initialize(): void {
    if (!form || !challenge || !submitButton || !nameInput || !emailInput || !messageInput || !formStatus) return;
    try {
        endpoint = new URL(form.dataset.endpoint ?? '');
        const local = ['localhost', '127.0.0.1'].includes(location.hostname);
        if (endpoint.protocol !== 'https:' && !(local && endpoint.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(endpoint.hostname))) throw new Error();
        if (!form.dataset.sitekey) throw new Error();
    } catch {
        setFormState('error', 'Contact form unavailable. Please use the email address.');
        return;
    }
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onerror = () => setFormState('error', 'Verification could not load. Please reload or use email.');
    script.onload = () => {
        try {
            widget = browser.turnstile!.render(challenge, {
                sitekey: form.dataset.sitekey,
                action: 'contact',
                size: 'flexible',
                appearance: 'interaction-only',
                callback: (value: string) => {
                    token = value;
                    ready = true;
                    challenge.hidden = true;
                    refreshButton();
                },
                'expired-callback': () => {
                    token = '';
                    challenge.hidden = false;
                    refreshButton();
                },
                'error-callback': () => {
                    token = '';
                    challenge.hidden = false;
                    refreshButton();

                    if (formState !== 'submitting')
                        setFormState('error', 'Verification failed. Please retry or use email.');
                }
            });
        } catch { setFormState('error', 'Verification unavailable. Please use email.'); }
    };
    document.head.append(script);
}

for (const field of fieldNames) fields[field]?.addEventListener('input', () => { requestId = crypto.randomUUID(); });

class SubmissionError extends Error {}

async function submitContact(data: ContactData, verification: string): Promise<void> {
    const response = await fetch(endpoint!, {
        method: 'POST', credentials: 'omit', redirect: 'error',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, token: verification, requestId }),
        signal: AbortSignal.timeout(25000)
    });
    if (response.status === 429) throw new SubmissionError('Too many attempts. Please wait a minute before retrying.');
    if (response.status === 403) throw new SubmissionError('Verification failed. Please retry.');
    if (!response.ok) throw new SubmissionError('Unable to send your message. Please retry or use email.');
    const result = await response.json();
    if (result?.ok !== true) throw new SubmissionError('Unable to confirm submission. Please retry.');
}

form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (formState === 'submitting' || !ready || !token || !endpoint || !nameInput || !emailInput || !messageInput) return;
    const result = validateContact({ name: nameInput.value, email: emailInput.value, message: messageInput.value });
    fieldNames.forEach(field => touchedFields.add(field));
    renderErrors(result.errors);
    if (!result.valid) {
        const first = fieldNames.find(field => result.errors[field]);
        if (first) fields[first]?.focus();
        return;
    }
    const verification = token;
    token = '';
    setFormState('submitting', 'Sending your message...');
    try {
        await submitContact(result.data, verification);
        form.reset(); touchedFields.clear(); renderErrors({});
        requestId = crypto.randomUUID();
        setFormState('success', 'Your message has been accepted for delivery. Thank you!');
    } catch (error) {
        setFormState('error', error instanceof SubmissionError ? error.message : 'Delivery could not be confirmed. Please retry or use email.');
    } finally {
        if (challenge) challenge.hidden = false;
        if (widget !== undefined) browser.turnstile?.reset(widget);
        refreshButton();
    }
});
initialize();
