
// Define data types and constraints
export const CONTACT_LIMITS = {
    name: {
        min: 2,
        max: 80
    },
    email: {
        min: 3,
        max: 240
    },
    message: {
        min: 1,
        max: 2000
    }
} as const;

export interface ContactData {
    name: string;
    email: string;
    message: string;
}

export type ContactField = keyof ContactData;

export type ContactErrors = Partial<
    Record<ContactField, string>
>;

export interface ContactValidationResult {
    valid: boolean;
    data: ContactData;
    errors: ContactErrors;
}


// RegEx patterns
const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

const SINGLE_LINE_CONTROL_PATTERN = /[\u0000-\u001F\u007F-\u009F]/;

const MULTI_LINE_CONTROL_PATTERN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/;


// Validate name
export function validateName(value: unknown): string | undefined {
    if (typeof value !== 'string') {
        return 'Please enter a valid name or organization.';
    }

    if (SINGLE_LINE_CONTROL_PATTERN.test(value)) {
        return 'Your name contains invalid characters.';
    }

    const name = value.trim();
    const { min, max } = CONTACT_LIMITS.name;

    if (name.length === 0) {
        return 'Please enter your name or organization.';
    }

    if (name.length < min) {
        return `Your name must contain at least ${min} characters.`;
    }

    if (name.length > max) {
        return `Your name must not exceed ${max} characters.`;
    }

    return undefined;
}


// Validate email
export function validateEmail(value: unknown): string | undefined {
    if (typeof value !== 'string') {
        return 'Please enter a valid email address.';
    }

    if (SINGLE_LINE_CONTROL_PATTERN.test(value)) {
        return 'Your email contains invalid characters.';
    }

    const email = value.trim();
    const { min, max } = CONTACT_LIMITS.email;

    if (email.length === 0) {
        return 'Please enter your email address.';
    }

    if (email.length > max) {
        return `Your email must not exceed ${max} characters.`;
    }

    if (email.length < min || !EMAIL_PATTERN.test(email)) {
        return 'Please enter a valid email address.';
    }

    return undefined;
}


// Validate message
export function validateMessage(value: unknown): string | undefined {
    if (typeof value !== 'string') {
        return 'Please enter a valid message.';
    }

    if (MULTI_LINE_CONTROL_PATTERN.test(value)) {
        return 'Your message contains invalid characters.';
    }

    const message = value.trim();
    const { min, max } = CONTACT_LIMITS.message;

    if (message.length < min) {
        return 'Please enter a message.';
    }

    if (message.length > max) {
        return `Your message must not exceed ${max} characters.`;
    }

    return undefined;
}


// Run checks and return status and data
export function validateContact(
    input: unknown
): ContactValidationResult {

    const source: Record<string, unknown> =
        typeof input === 'object' &&
        input !== null &&
        !Array.isArray(input)
            ? input as Record<string, unknown>
            : {};

    const errors: ContactErrors = {};

    const nameError = validateName(source.name);
    const emailError = validateEmail(source.email);
    const messageError = validateMessage(source.message);

    if (nameError !== undefined) {
        errors.name = nameError;
    }

    if (emailError !== undefined) {
        errors.email = emailError;
    }

    if (messageError !== undefined) {
        errors.message = messageError;
    }

    const data: ContactData = {
        name: typeof source.name === 'string'
            ? source.name.trim()
            : '',

        email: typeof source.email === 'string'
            ? source.email.trim()
            : '',

        message: typeof source.message === 'string'
            ? source.message.trim()
            : ''
    };

    return {
        valid: Object.keys(errors).length === 0,
        data,
        errors
    };
}