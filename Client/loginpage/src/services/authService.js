// Temporary frontend-only demo authentication. Replace with backend auth before production.
export const DEMO_AUTH = Object.freeze({
  email: 'kulkarniaryan852@gmail.com',
  password: 'Aryan@2008',
});

export const AUTH_SESSION_KEY = 'ahilyanagar_auth_session_v1';
export const PROFILE_STORAGE_KEY = 'ahilyanagar_registered_profile_v1';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function getAuthenticatedSession() {
  const stored = sessionStorage.getItem(AUTH_SESSION_KEY) || localStorage.getItem(AUTH_SESSION_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export async function loginUser({ email, password, remember }) {
  await wait(350);
  if (email.trim().toLowerCase() !== DEMO_AUTH.email.toLowerCase()) {
    throw new Error('Incorrect email address.');
  }
  if (password !== DEMO_AUTH.password) {
    throw new Error('Incorrect password.');
  }

  const session = { email: DEMO_AUTH.email, authenticatedAt: new Date().toISOString() };
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  if (remember) sessionStorage.removeItem(AUTH_SESSION_KEY);
  else localStorage.removeItem(AUTH_SESSION_KEY);
  return { demo: true, message: 'Signed in successfully.' };
}
