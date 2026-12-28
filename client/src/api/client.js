export class ApiError extends Error {
  constructor(status, message, fields = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export async function api(path, { method = 'GET', body, signal } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      signal,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    if (err.name === 'AbortError') throw err;
    throw new ApiError(0, 'אין חיבור לשרת. כדאי לבדוק את החיבור ולנסות שוב.');
  }
  if (res.status === 204) return null;
  // The dev proxy answers without JSON when the server is down.
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    throw new ApiError(res.status, data?.message ?? 'השרת לא זמין כרגע. אפשר לנסות שוב בעוד רגע.', data?.fields);
  }
  return data;
}
