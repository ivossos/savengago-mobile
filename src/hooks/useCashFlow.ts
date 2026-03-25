import { useState, useEffect } from 'react'
import { fetchCashFlow, CashFlowResponse } from '../api/cashflow'

export function useCashFlow() {
  const [data, setData] = useState<CashFlowResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchCashFlow()
      .then((d) => { setData(d); setLoading(false) })
      .catch(() => { setError('Erro de conexão com API'); setLoading(false) })
  }, [])

  return { data, loading, error }
}
