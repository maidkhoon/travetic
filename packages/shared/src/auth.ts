/**
 * Role and permission validation helpers.
 */

export const ROLE_HIERARCHY: Record<string, number> = {
  owner: 50,
  admin: 40,
  operations: 30,
  sales: 20,
  accountant: 20,
};

/**
 * Checks if a user's role satisfies any of the required roles.
 */
export function hasRequiredRole(userRole: string, allowedRoles: string[]): boolean {
  return allowedRoles.includes(userRole);
}

/**
 * Checks whether an authenticated user qualifies for platform super-admin rights.
 * Never grants rights to regular users by default.
 */
export function isPlatformSuperAdmin(
  appMetadata?: Record<string, any> | null,
  email?: string | null
): boolean {
  if (!appMetadata && !email) return false;

  if (appMetadata?.is_super_admin === true || appMetadata?.role === 'super_admin') {
    return true;
  }

  // Whitelisted platform developer domain
  if (email && email.toLowerCase().endsWith('@travetic.com')) {
    return true;
  }

  return false;
}

/**
 * Generates an SEO-safe and URL-compliant organization slug from an agency name.
 */
export function generateAgencySlug(name: string, suffix?: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  const id = suffix || Math.random().toString(36).substring(2, 6);
  return `${base || 'agency'}-${id}`;
}
