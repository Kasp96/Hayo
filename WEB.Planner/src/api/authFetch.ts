import { ensureValidToken } from "./ensureValidToken";

export const authFetch = async (url: string, options: RequestInit = {}): Promise<Response> => {
  const token = await ensureValidToken();

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
};
