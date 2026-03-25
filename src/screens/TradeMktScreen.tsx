import React, { useMemo, useRef } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'
import { useFilterStore } from '../store/filterStore'
import { useTradeMkt } from '../hooks/useTradeMkt'
import { FilterBar } from '../components/filters/FilterBar'
import { FilterSheet } from '../components/filters/FilterSheet'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { KpiCard } from '../components/common/KpiCard'
import { PctBadge } from '../components/common/PctBadge'
import { fmtR } from '../utils/formatters'
import { COLORS } from '../constants/labels'

interface FilialRow {
  filial: string
  venda_realizado: number
  venda_orcado: number
  pct_ating_venda_orc: number
  lucratividade_realizado: number
  lucratividade_orcado: number
  margem_real: number
}

export default function TradeMktScreen() {
  const { globalYear, globalMonth } = useFilterStore()
  const { data, loading, error } = useTradeMkt(globalYear, globalMonth)
  const sheetRef = useRef<BottomSheet>(null)

  const raw = data as Record<string, unknown> | null

  const totalBU = useMemo(() => {
    if (!raw?.base) return null
    const base = raw.base as FilialRow[]
    return base.find((r) => r.filial?.startsWith('-') || r.filial?.toLowerCase().includes('total bu'))
  }, [raw])

  const filialRows = useMemo<FilialRow[]>(() => {
    if (!raw?.base) return []
    const base = raw.base as FilialRow[]
    return base.filter((r) => !r.filial?.startsWith('-') && !r.filial?.toLowerCase().includes('total bu'))
  }, [raw])

  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} />

  const attainment = totalBU?.pct_ating_venda_orc ?? null

  return (
    <SafeAreaView style={styles.container}>
      <FilterBar onOpen={() => sheetRef.current?.expand()} />

      <FlatList
        data={filialRows}
        keyExtractor={(item) => item.filial}
        contentContainerStyle={styles.list}
        ListHeaderComponent={() => (
          <View>
            <Text style={styles.title}>Trade Marketing</Text>
            <Text style={styles.subtitle}>{globalYear} · {globalMonth}</Text>
            {totalBU && (
              <View style={styles.kpiRow}>
                <KpiCard label="Venda Real" value={fmtR(totalBU.venda_realizado)} color={COLORS.accent} />
                <KpiCard label="Orçado" value={fmtR(totalBU.venda_orcado)} color={COLORS.primary} />
                <KpiCard
                  label="Atingimento"
                  value={attainment != null ? (attainment * 100).toFixed(1) + '%' : '—'}
                  color={attainment != null && attainment >= 1 ? COLORS.success : COLORS.danger}
                />
              </View>
            )}
            <Text style={styles.sectionHeader}>Por Filial</Text>
            <View style={styles.tableHeader}>
              <Text style={[styles.col1, styles.headerText]}>Filial</Text>
              <Text style={[styles.col2, styles.headerText]}>Real</Text>
              <Text style={[styles.col2, styles.headerText]}>Orçado</Text>
              <Text style={[styles.col3, styles.headerText]}>%</Text>
            </View>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.tableRow}>
            <Text style={[styles.col1, styles.cellText]} numberOfLines={1}>{item.filial}</Text>
            <Text style={[styles.col2, styles.cellText]}>{fmtR(item.venda_realizado)}</Text>
            <Text style={[styles.col2, styles.cellText]}>{fmtR(item.venda_orcado)}</Text>
            <View style={styles.col3}>
              <PctBadge ratio={item.pct_ating_venda_orc} />
            </View>
          </View>
        )}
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
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 16 },
  kpiRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  sectionHeader: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 8 },
  tableHeader: { flexDirection: 'row', paddingVertical: 8, backgroundColor: COLORS.primary, paddingHorizontal: 8, borderRadius: 8, marginBottom: 2 },
  tableRow: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 8, backgroundColor: COLORS.card, borderRadius: 6, alignItems: 'center' },
  separator: { height: 2 },
  headerText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  cellText: { color: COLORS.text, fontSize: 12 },
  col1: { flex: 3 },
  col2: { flex: 2, textAlign: 'right' },
  col3: { flex: 1.5, alignItems: 'flex-end' },
})
