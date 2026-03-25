import { apiFetch } from './client'

export function fetchDashboard<T>(name: string, year: string, month: string): Promise<T> {
  return apiFetch<T>(`/api/dashboard/${name}?year=${year}&month=${month}`)
}
