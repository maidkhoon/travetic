/**
 * Traveller Contact & Reference Normalization
 */

export function normalizePhone(rawPhone: string): string {
  if (!rawPhone) return '';
  // Remove all whitespace, hyphens, parentheses
  const cleaned = rawPhone.replace(/[\s\-\(\)]/g, '').trim();

  // If already in international format starting with +91
  if (cleaned.startsWith('+91')) {
    return cleaned;
  }

  // If starts with 91 and 12 digits total
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return `+${cleaned}`;
  }

  // If starts with 0 and 11 digits
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    return `+91${cleaned.slice(1)}`;
  }

  // If 10 digits standard Indian mobile
  if (cleaned.length === 10 && /^\d{10}$/.test(cleaned)) {
    return `+91${cleaned}`;
  }

  // Return cleaned or fallback
  return cleaned.startsWith('+') ? cleaned : `+91${cleaned}`;
}

export function isValidIndianMobile(phone: string): boolean {
  const normalized = normalizePhone(phone);
  // Must match +91 followed by 6, 7, 8, or 9 and 9 more digits
  const regex = /^\+91[6-9]\d{9}$/;
  if (!regex.test(normalized)) return false;

  // Reject dummy patterns like +919999999999, +919876543210, etc.
  const digits = normalized.slice(3);
  const allSame = digits.split('').every((d) => d === digits[0]);
  if (allSame) return false;

  return true;
}

export function normalizeEmail(email?: string | null): string | undefined {
  if (!email) return undefined;
  const trimmed = email.trim().toLowerCase();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function generateEnquiryReference(prefix: string = 'TRV-HP'): string {
  const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${timestamp}${randomSuffix}`;
}
