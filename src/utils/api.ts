export async function loginUser(email: string, password: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    credentials: "include", // Important for httpOnly cookies
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  return res.json();
}

export async function refreshToken() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Refresh failed");
  }

  return res.json();
}

export async function fetchWithAuth(url: string, options?: RequestInit) {
  let res = await fetch(url, { ...options, credentials: "include" });

  if (res.status === 401) {
    try {
      await refreshToken(); // will throw if refresh fails
      res = await fetch(url, { ...options, credentials: "include" });
    } catch (err) {
      throw new Error("Session expired. Please log in again.");
    }
  }

  return res;
}

export async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  retries = 3,
  backoff = 500 // ms
): Promise<Response> {
  try {
    const res = await fetch(url, { ...options, credentials: "include" });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status} - ${res.statusText}`);
    }

    return res;
  } catch (err: any) {
    if (retries > 0) {
      console.warn(
        `[API RETRY] ${url} failed (${err.message}). Retrying in ${backoff}ms...`
      );
      await new Promise((resolve) => setTimeout(resolve, backoff));
      return fetchWithRetry(url, options, retries - 1, backoff * 2);
    } else {
      console.error(`[API ERROR] ${url} failed after retries:`, err);
      throw err;
    }
  }
}
