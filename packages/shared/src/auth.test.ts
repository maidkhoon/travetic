import { describe, it, expect } from 'vitest';
import {
  hasRequiredRole,
  isPlatformSuperAdmin,
  generateAgencySlug,
} from './auth.js';

describe('Authentication & Authorization Helpers', () => {
  describe('hasRequiredRole', () => {
    it('allows owner when owner or admin is required', () => {
      expect(hasRequiredRole('owner', ['owner', 'admin'])).toBe(true);
    });

    it('allows admin when admin is required', () => {
      expect(hasRequiredRole('admin', ['owner', 'admin'])).toBe(true);
    });

    it('rejects sales role when admin or owner is required', () => {
      expect(hasRequiredRole('sales', ['owner', 'admin'])).toBe(false);
    });

    it('rejects unknown or malformed role', () => {
      expect(hasRequiredRole('guest', ['owner', 'admin', 'sales'])).toBe(false);
    });
  });

  describe('isPlatformSuperAdmin', () => {
    it('rejects standard agency owner by default', () => {
      const regularOwnerMeta = { provider: 'email' };
      expect(isPlatformSuperAdmin(regularOwnerMeta, 'anil@pinvalley.com')).toBe(false);
    });

    it('rejects missing or null metadata', () => {
      expect(isPlatformSuperAdmin(null, null)).toBe(false);
      expect(isPlatformSuperAdmin({}, 'random@gmail.com')).toBe(false);
    });

    it('grants admin when app_metadata.is_super_admin is true', () => {
      const superAdminMeta = { is_super_admin: true };
      expect(isPlatformSuperAdmin(superAdminMeta, 'dev@example.com')).toBe(true);
    });

    it('grants admin when app_metadata.role is super_admin', () => {
      const superAdminMeta = { role: 'super_admin' };
      expect(isPlatformSuperAdmin(superAdminMeta, 'lead@example.com')).toBe(true);
    });

    it('grants admin for official platform domain email', () => {
      expect(isPlatformSuperAdmin({}, 'admin@travetic.com')).toBe(true);
    });
  });

  describe('generateAgencySlug', () => {
    it('generates a clean url-friendly slug from agency name', () => {
      const slug = generateAgencySlug('Himalayan Crest Adventures', 'test');
      expect(slug).toBe('himalayan-crest-adventures-test');
    });

    it('strips special symbols and consecutive dashes', () => {
      const slug = generateAgencySlug('Spiti & Pin Valley 4x4!! Tours', '1234');
      expect(slug).toBe('spiti-pin-valley-4x4-tours-1234');
    });
  });
});
