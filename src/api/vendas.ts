import { apiFetch } from './client'

export interface VendasRecord {
  year: string
  month: string
  scenario: string
  filial: string
  canal: string
  categoria: string
  account: string
  value: number
}

export interface CurrentDataResponse {
  records: VendasRecord[]
  meta?: { ano: string; mes: string; dia: string }
}

export function fetchCurrentData(year?: string, scenario?: string): Promise<CurrentDataResponse> {
  const params = new URLSearchParams()
  if (year) params.set('year', year)
  if (scenario) params.set('scenario', scenario)
  return apiFetch<CurrentDataResponse>(`/api/current_data?${params}`)
}
