export function sanitizeText(value) {
  if (typeof value !== 'string') return '';

  return value
    .replace(/<[^>]*>/g, '') // drop tags entirely, not just angle brackets
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '') // strip inline event handler attempts
    .trim();
}

const PHONE_PATTERN = /^\+?[0-9]{7,15}$/;

export function isValidPhone(value) {
  if (typeof value !== 'string') return false;
  return PHONE_PATTERN.test(value.replace(/[\s()-]/g, ''));
}

export function normalizePhone(value) {
  return value.replace(/[\s()-]/g, '');
}
