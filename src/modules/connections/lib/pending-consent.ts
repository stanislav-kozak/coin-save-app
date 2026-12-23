const KEY = 'coinsave.pendingConsent';

/**
 * A connection request (`/oauth/consent?request=…`) opened while signed out, kept across login/signup
 * so the landing page can bring the user back to it. localStorage, guarded like pendingInvitation.
 */
export const pendingConsent = {
  get(): string | null {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  },
  set(requestId: string): void {
    try {
      localStorage.setItem(KEY, requestId);
    } catch {
      // storage blocked: the app can start the connection again
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(KEY);
    } catch {
      // nothing stored
    }
  },
};
