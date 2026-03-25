import Constants from 'expo-constants'

const extra = Constants.expoConfig?.extra ?? {}
export const BASE_URL: string = (extra.apiBaseUrl as string) ?? 'http://127.0.0.1:8000'

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, options)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json() as Promise<T>
}
