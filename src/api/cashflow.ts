import { apiFetch } from './client'

export interface CashFlowResponse {
  [key: string]: unknown
}

export function fetchCashFlow(): Promise<CashFlowResponse> {
  return apiFetch<CashFlowResponse>('/api/cash-flow')
}
