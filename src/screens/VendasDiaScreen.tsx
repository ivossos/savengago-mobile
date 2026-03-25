import React, { useMemo, useRef, useState } from 'react'
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'
import { useFilterStore } from '../store/filterStore'
import { useVendasDia } from '../hooks/useVendasDia'
import { FilterBar } from '../components/filters/FilterBar'
import { FilterSheet } from '../components/filters/FilterSheet'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { fmtM } from '../utils/formatters'
import { COLORS, CANAL_LABELS, CAT_LABELS } from '../constants/labels'
import { FLAT_TREE, DEFAULT_EXPANDED, FlatNode } from '../constants/filialTree'

type ViewMode = 'filial' | 'canal' | 'categoria'

interface ApiRow {
  scenario: string
  col: string
  account: string
  value: number
}

export default function VendasDiaScreen() {
  const { globalYear, globalMonth } = useFilterStore()
  const { data, loading, error } = useVendasDia(globalYear, globalMonth)
  const sheetRef = useRef<BottomSheet>(null)
  const [view, setView] = useState<ViewMode>('filial')
  const [expanded, setExpanded] = useState<Set<string>>(new Set(DEFAULT_EXPANDED))

  const raw = data as Record<string, unknown> | null

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const realMap = useMemo<Record<string, number>>(() => {
    const rows = (raw?.por_filial as ApiRow[]) ?? []
    const out: Record<string, number> = {}
    rows.filter(r => r.account === 'Total Venda' && r.scenario === 'Real/Trabalho')
        .forEach(r => { out[r.col] = r.value })
    return out
  }, [raw])

  const canalRows = useMemo<ApiRow[]>(() => {
    const rows = (raw?.por_canal as ApiRow[]) ?? []
    return rows.filter(r => r.account === 'Total Venda' && r.scenario === 'Real/Trabalho')
  }, [raw])

  const catRows = useMemo<ApiRow[]>(() => {
    const rows = (raw?.por_categoria as ApiRow[]) ?? []
    return rows.filter(r => r.account === 'Total Venda' && r.scenario === 'Real/Trabalho')
  }, [raw])

  const visibleNodes = useMemo<FlatNode[]>(() => {
    const isVisible = (n: FlatNode): boolean => {
      if (!n.parentId) return true
      const parent = FLAT_TREE.find((x) => x.id === n.parentId)
      return !!parent && expanded.has(parent.id) && isVisible(parent)
    }
    return FLAT_TREE.filter(isVisible)
  }, [expanded])

  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} />

  const ViewToggle = () => (
    <View style={styles.toggleRow}>
      {(['filial', 'canal', 'categoria'] as ViewMode[]).map((v) => (
        <TouchableOpacity key={v} style={[styles.toggleBtn, view === v && styles.toggleBtnActive]} onPress={() => setView(v)}>
          <Text style={[styles.toggleText, view === v && styles.toggleTextActive]}>
            {v === 'filial' ? 'Filial' : v === 'canal' ? 'Canal' : 'Categoria'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      <FilterBar onOpen={() => sheetRef.current?.expand()} />
      <FlatList<any>
        data={view === 'filial' ? visibleNodes : view === 'canal' ? canalRows : catRows}
        keyExtractor={(item) => view === 'filial' ? (item as FlatNode).id : (item as ApiRow).col}
        contentContainerStyle={styles.list}
        ListHeaderComponent={() => (
          <View>
            <Text style={styles.title}>Vendas Dia</Text>
            <Text style={styles.subtitle}>{globalYear} · {globalMonth}</Text>
            <ViewToggle />
            <View style={styles.tableHeader}>
              <Text style={[styles.colMain, styles.headerText]}>
                {view === 'filial' ? 'Filial' : view === 'canal' ? 'Canal' : 'Categoria'}
              </Text>
              <Text style={[styles.colVal, styles.headerText]}>Total Venda</Text>
            </View>
          </View>
        )}
        renderItem={({ item }) => {
          if (view === 'filial') {
            const n = item as FlatNode
            const val = realMap[n.id]
            return (
              <TouchableOpacity style={[styles.tableRow, { paddingLeft: 8 + n.level * 14 }]} onPress={() => n.hasChildren && toggle(n.id)}>
                <Text style={[styles.colMain, styles.cellText, n.level === 0 && styles.boldText]} numberOfLines={1}>
                  {n.hasChildren ? (expanded.has(n.id) ? '▾ ' : '▸ ') : '  '}{n.label}
                </Text>
                <Text style={[styles.colVal, styles.cellText]}>{val != null ? fmtM(val) : '—'}</Text>
              </TouchableOpacity>
            )
          }
          const r = item as ApiRow
          const label = view === 'canal' ? (CANAL_LABELS[r.col] ?? r.col) : (CAT_LABELS[r.col] ?? r.col)
          return (
            <View style={styles.tableRow}>
              <Text style={[styles.colMain, styles.cellText]} numberOfLines={1}>{label}</Text>
              <Text style={[styles.colVal, styles.cellText]}>{fmtM(r.value)}</Text>
            </View>
          )
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      <FilterSheet sheetRef={sheetRef} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  list: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  toggleBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border },
  toggleBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  toggleText: { fontSize: 13, color: COLORS.text },
  toggleTextActive: { color: '#fff', fontWeight: '600' },
  tableHeader: { flexDirection: 'row', paddingVertical: 8, backgroundColor: COLORS.primary, paddingHorizontal: 8, borderRadius: 8, marginBottom: 2 },
  tableRow: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 8, backgroundColor: COLORS.card, borderRadius: 6, alignItems: 'center' },
  separator: { height: 2 },
  headerText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  cellText: { color: COLORS.text, fontSize: 12 },
  boldText: { fontWeight: '700' },
  colMain: { flex: 4 },
  colVal: { flex: 2, textAlign: 'right' },
})
