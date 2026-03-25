export function fmtR(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '—'
  const a = Math.abs(v)
  const s = v < 0 ? '-' : ''
  if (a >= 1e9) return `${s}R$ ${(a / 1e9).toFixed(1).replace('.', ',')}B`
  if (a >= 1e6) return `${s}R$ ${(a / 1e6).toFixed(1).replace('.', ',')}M`
  if (a >= 1e3) return `${s}R$ ${(a / 1e3).toFixed(0).replace('.', ',')}K`
  return `${s}R$ ${a.toFixed(0)}`
}

export function fmtM(v: number | null | undefined): string {
  if (v == null || v === 0) return '—'
  const a = Math.abs(v)
  if (a >= 1e9) return `R$\u00a0${(v / 1e9).toFixed(1).replace('.', ',')}B`
  if (a >= 1e6) return `R$\u00a0${(v / 1e6).toFixed(1).replace('.', ',')}M`
  if (a >= 1e3) return `R$\u00a0${(v / 1e3).toFixed(0)}k`
  return `R$\u00a0${v.toFixed(0)}`
}

export function fmtPct(v: number | null | undefined): string {
  if (v == null || isNaN(v)) return '—'
  return (v * 100).toFixed(1).replace('.', ',') + '%'
}

export function fmtQ(v: number | null | undefined): string {
  if (!v) return '—'
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(v)
}

export function fmtP(v: number | null | undefined, sign = false): string {
  if (v == null) return '—'
  return `${sign && v >= 0 ? '+' : ''}${v.toFixed(1)}%`
}

export function formatCurrencyMillions(v: number): string {
  if (v >= 1e9) return 'R$ ' + (v / 1e9).toFixed(1).replace('.', ',') + ' B'
  if (v >= 1e6) return 'R$ ' + (v / 1e6).toFixed(1).replace('.', ',') + ' M'
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v)
}
