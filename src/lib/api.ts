export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://driftech.co/public/api";

export async function fetchFromAPI<T>(
  endpoint: string,
  options?: {
    headers?: Record<string, string>;
    revalidate?: number;
  }
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      Accept: "application/json",
      ...(options?.headers || {}),
    },
    next: { revalidate: options?.revalidate ?? 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${res.statusText}`);
  }

  return res.json();
}
