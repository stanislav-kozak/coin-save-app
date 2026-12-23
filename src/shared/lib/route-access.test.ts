import { describe, expect, it } from 'vitest';
import { getLandingRewrite, getLoginRedirect, getSignedInRedirect } from './route-access';

describe('getLoginRedirect', () => {
  it('lets a request with a session through', () => {
    expect(getLoginRedirect('/uk', true)).toBeNull();
  });

  it('sends a protected page without a session to the login of the same locale', () => {
    expect(getLoginRedirect('/en/analytics', false)).toBe('/en/login');
    expect(getLoginRedirect('/uk', false)).toBe('/uk/login');
  });

  it('allows public pages and their sub-paths without a session', () => {
    expect(getLoginRedirect('/uk/login', false)).toBeNull();
    expect(getLoginRedirect('/en/reset-password/abc', false)).toBeNull();
    expect(getLoginRedirect('/uk/styleguide', false)).toBeNull();
    expect(getLoginRedirect('/uk/check-email', false)).toBeNull();
  });

  it('does not treat paths that merely start like a public one as public', () => {
    expect(getLoginRedirect('/uk/login-help', false)).toBe('/uk/login');
    expect(getLoginRedirect('/uk/styleguidex', false)).toBe('/uk/login');
  });

  it('falls back to the default locale when the path has none', () => {
    expect(getLoginRedirect('/analytics', false)).toBe('/en/login'); // English unless chosen
    expect(getLoginRedirect('/login', false)).toBeNull();
  });
});

describe('getSignedInRedirect', () => {
  it('sends a signed-in user from guest-only pages to the app home of the same locale', () => {
    expect(getSignedInRedirect('/en/login', true)).toBe('/en');
    expect(getSignedInRedirect('/uk/signup', true)).toBe('/uk');
    expect(getSignedInRedirect('/uk/check-email', true)).toBe('/uk');
  });

  it('keeps email-link pages reachable while signed in', () => {
    expect(getSignedInRedirect('/uk/reset-password', true)).toBeNull();
    expect(getSignedInRedirect('/uk/verify-email', true)).toBeNull();
  });

  it('does nothing without a session or on app pages', () => {
    expect(getSignedInRedirect('/uk/login', false)).toBeNull();
    expect(getSignedInRedirect('/uk/analytics', true)).toBeNull();
    expect(getSignedInRedirect('/uk/login-help', true)).toBeNull();
  });

  it('lets an invitation link through without a session, so it can keep the token', () => {
    expect(getLoginRedirect('/uk/invitations/accept', false)).toBeNull();
    expect(getLoginRedirect('/invitations/accept', false)).toBeNull();
  });
});

describe('the landing', () => {
  it('lets a guest stay on the English home and the marketing pages', () => {
    expect(getLoginRedirect('/', false)).toBeNull();
    expect(getLoginRedirect('/en', false)).toBeNull();
    expect(getLoginRedirect('/en/', false)).toBeNull();
    expect(getLoginRedirect('/en/features/spending-analytics', false)).toBeNull();
    expect(getLoginRedirect('/en/privacy', false)).toBeNull();
  });

  it("still sends a guest on another language's home to its login", () => {
    expect(getLoginRedirect('/uk', false)).toBe('/uk/login');
  });

  it("serves the landing for a guest's /en only", () => {
    expect(getLandingRewrite('/en', false)).toBe('/en/welcome');
    expect(getLandingRewrite('/en/', false)).toBe('/en/welcome');
    expect(getLandingRewrite('/en', true)).toBeNull();
    expect(getLandingRewrite('/uk', false)).toBeNull();
    expect(getLandingRewrite('/en/login', false)).toBeNull();
  });

  it('lets an app connection request through without a session, so it can keep the request', () => {
    expect(getLoginRedirect('/en/oauth/consent', false)).toBeNull();
    expect(getLoginRedirect('/oauth/consent', false)).toBeNull();
  });
});
