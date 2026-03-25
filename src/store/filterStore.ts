import { create } from 'zustand'

interface FilterState {
  globalYear: string
  globalMonth: string
  scenario: string
  filial: string
  categoria: string
  kpi: string
  setGlobalYear: (v: string) => void
  setGlobalMonth: (v: string) => void
  setScenario: (v: string) => void
  setFilial: (v: string) => void
  setCategoria: (v: string) => void
  setKpi: (v: string) => void
}

export const useFilterStore = create<FilterState>((set) => ({
  globalYear: 'FY26',
  globalMonth: 'Mar',
  scenario: 'all',
  filial: 'all',
  categoria: 'all',
  kpi: 'Total Venda',
  setGlobalYear: (v) => set({ globalYear: v }),
  setGlobalMonth: (v) => set({ globalMonth: v }),
  setScenario: (v) => set({ scenario: v }),
  setFilial: (v) => set({ filial: v }),
  setCategoria: (v) => set({ categoria: v }),
  setKpi: (v) => set({ kpi: v }),
}))
