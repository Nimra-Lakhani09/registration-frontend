// This file is the only link between the frontend and the backend
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export async function registerUser(data) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(result.message || 'Something went wrong. Please try again.');
    error.fields = result.errors;
    throw error;
  }
  return result;
}
