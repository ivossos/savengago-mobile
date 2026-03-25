import { useState, useEffect } from 'react'
import { fetchDashboard } from '../api/dashboards'

export function useVendasDia(year: string, month: string) {
  const [data, setData] = useState<unknown>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!year || !month || year === 'all' || month === 'all') {
      setData(null)
      setError('Selecione um Ano e Mês específicos.')
      return
    }
    setLoading(true)
    setError(null)
    fetchDashboard('vendasdia', year, month)
      .then((d) => { setData(d); setLoading(false) })
      .catch(() => { setError('Erro de conexão com API'); setLoading(false) })
  }, [year, month])

  return { data, loading, error }
}
