// Simple client-side auth using localStorage
// This is a mock authentication system for the portal demo
// In production, replace with your actual auth system

export interface User {
  email: string;
  name?: string;
}

const AUTH_KEY = "spatioagri_auth";

export function setAuth(email: string, password: string): boolean {
  // Mock authentication - in production, this would call your API
  // For demo purposes, accept any email/password combination
  if (email && password) {
    const user: User = { email };
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    return true;
  }
  return false;
}

export function getAuth(): User | null {
  if (typeof window === "undefined") return null;
  const auth = localStorage.getItem(AUTH_KEY);
  if (!auth) return null;
  try {
    return JSON.parse(auth);
  } catch {
    return null;
  }
}

export function clearAuth(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated(): boolean {
  return getAuth() !== null;
}
