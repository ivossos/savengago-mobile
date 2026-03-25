export const MONTH_ORDER = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export const KPI_ORDER = [
  'Total Venda','Qtd Venda','Lucratividade Total','Custo Bruto Produto',
  'Custo Liquido Produto','Promocao de Venda','Impostos Venda','Comissao','Verba PDV','Despesa',
]

export const KPI_COLORS = [
  '#c41e3a','#0ea5e9','#22c55e','#f59e0b','#8b5cf6',
  '#ec4899','#06b6d4','#eab308','#10b981','#64748b',
]

export const CANAL_LABELS: Record<string, string> = {
  C01: 'C01 · Lojas',
  C02: 'C02 · E-Commerce',
  C03: 'C03 · Televendas',
  C04: 'C04 · Vendas Externas',
  C06: 'C06 · Logístico',
  C08: 'C08 · Rappi',
  C09: 'C09 · iFood',
  C10: 'C10 · Mercado Livre',
}

export const CAT_LABELS: Record<string, string> = {
  'Total Categoria': 'Total',
  'All Categoria': 'Total',
  'N01_7384': 'Perecíveis',
  'N01_7756': 'Mercearia',
  'N01_4315': 'Posto Combustível',
}

export const SCENARIO_LABELS: Record<string, string> = {
  'Real/Trabalho': 'Real',
  'Orc/Oficial': 'Orçamento',
  'Orc/Trabalho': 'Orçamento (Trabalho)',
  'Orc Original/Oficial': 'Orçamento Original',
  'Orc Original/Trabalho': 'Orçamento Original (Trabalho)',
  'Orcamento/Oficial': 'Orçamento',
}

export const ORC_SCENARIOS = [
  'Orc/Oficial','Orc/Trabalho','Orc Original/Oficial','Orc Original/Trabalho','Orcamento/Oficial',
]

export const SETOR_NAMES: Record<string, string> = {
  FLV: 'FLV',
  ATC: 'Açougue/Peixaria',
  PAD: 'Padaria',
  FRT: 'Frios',
  LAT: 'Laticínios',
  BEV: 'Bebidas',
  LIM: 'Limpeza',
  HIG: 'Higiene',
  PET: 'Pet',
  BAZ: 'Bazar',
  TEX: 'Têxtil',
}

export const COLORS = {
  primary: '#1e3a5f',
  accent: '#0ea5e9',
  success: '#16a34a',
  warning: '#d97706',
  danger: '#dc2626',
  muted: '#64748b',
  bg: '#f8fafc',
  card: '#ffffff',
  border: '#e2e8f0',
  text: '#0f172a',
  textSecondary: '#475569',
}
