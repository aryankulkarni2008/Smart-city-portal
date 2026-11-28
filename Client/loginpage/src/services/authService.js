/**
 * Auth service placeholder.
 * Nothing here talks to a server yet, so NO real authentication or account creation happens.
 * Later, replace the bodies with calls to your Express API, e.g.:
 *   const res = await fetch(`${API_BASE}/api/auth/login`, {
 *     method: 'POST', headers: { 'Content-Type': 'application/json' },
 *     credentials: 'include', body: JSON.stringify(payload) });
 *   if (!res.ok) throw new Error((await res.json()).message || 'Request failed');
 *   return res.json();
 */
// eslint-disable-next-line no-unused-vars
const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function loginUser(/* { email, password, remember } */) {
  await wait(1200);
  return { demo: true, message: 'Demo mode: your details passed validation. No backend is connected yet, so you have not been signed in.' };
}

export async function registerUser(/* { fullName, email, dob, gender, address, password } */) {
  await wait(1400);
  return { demo: true, message: 'Demo mode: your details passed validation. No backend is connected yet, so no account was created.' };
}
