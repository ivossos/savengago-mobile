import React, { useMemo, useRef } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'
import { useCashFlow } from '../hooks/useCashFlow'
import { FilterBar } from '../components/filters/FilterBar'
import { FilterSheet } from '../components/filters/FilterSheet'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { KpiCard } from '../components/common/KpiCard'
import { fmtR } from '../utils/formatters'
import { COLORS } from '../constants/labels'
import { useFilterStore } from '../store/filterStore'

interface CashPoint {
  date: string
  value: number
  lower?: number
  upper?: number
}

interface Narrative {
  title: string
  body: string
  type?: string
}

export default function CashFlowScreen() {
  const sheetRef = useRef<BottomSheet>(null)
  const { data, loading, error } = useCashFlow()
  const { globalYear } = useFilterStore()

  const raw = data as Record<string, unknown> | null

  const series = useMemo<CashPoint[]>(() => {
    return (raw?.series as CashPoint[]) ?? []
  }, [raw])

  const narratives = useMemo<Narrative[]>(() => {
    return (raw?.narratives as Narrative[]) ?? []
  }, [raw])

  const latest = series.length > 0 ? series[series.length - 1] : null
  const peak = series.length > 0 ? series.reduce((a, b) => (b.value > a.value ? b : a)) : null
  const trough = series.length > 0 ? series.reduce((a, b) => (b.value < a.value ? b : a)) : null

  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} />

  return (
    <SafeAreaView style={styles.container}>
      <FilterBar onOpen={() => sheetRef.current?.expand()} />
      <FlatList
        data={narratives}
        keyExtractor={(_, idx) => String(idx)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={() => (
          <View>
            <Text style={styles.title}>Fluxo de Caixa</Text>
            <Text style={styles.subtitle}>Previsão rolling 90 dias · {globalYear}</Text>
            <View style={styles.kpiRow}>
              {latest && <KpiCard label="Posição atual" value={fmtR(latest.value)} color={COLORS.accent} />}
              {peak && <KpiCard label="Pico" value={fmtR(peak.value)} color={COLORS.success} sub={peak.date} />}
              {trough && <KpiCard label="Vale" value={fmtR(trough.value)} color={COLORS.danger} sub={trough.date} />}
            </View>

            {series.length > 0 && (
              <View style={styles.miniChart}>
                <Text style={styles.miniChartLabel}>Próximos 90 dias</Text>
                {series.slice(-12).map((pt, i) => {
                  const max = Math.max(...series.map((s) => s.value))
                  const min = Math.min(...series.map((s) => s.value))
                  const range = max - min || 1
                  const pct = ((pt.value - min) / range) * 100
                  return (
                    <View key={i} style={styles.barRow}>
                      <Text style={styles.barLabel}>{pt.date.slice(5)}</Text>
                      <View style={styles.barBg}>
                        <View style={[styles.barFill, { width: `${pct}%` as any, backgroundColor: pt.value >= 0 ? COLORS.success : COLORS.danger }]} />
                      </View>
                      <Text style={styles.barValue}>{fmtR(pt.value)}</Text>
                    </View>
                  )
                })}
              </View>
            )}

            {narratives.length > 0 && <Text style={styles.sectionHeader}>Análise</Text>}
          </View>
        )}
        renderItem={({ item }) => (
          <View style={[styles.narrativeCard, item.type === 'alert' && styles.narrativeAlert]}>
            <Text style={styles.narrativeTitle}>{item.title}</Text>
            <Text style={styles.narrativeBody}>{item.body}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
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
  sectionHeader: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 8, marginTop: 8 },
  miniChart: { backgroundColor: COLORS.card, borderRadius: 12, padding: 14, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border },
  miniChartLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 10 },
  barRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  barLabel: { width: 40, fontSize: 10, color: COLORS.textSecondary },
  barBg: { flex: 1, height: 12, backgroundColor: COLORS.bg, borderRadius: 6, overflow: 'hidden', marginHorizontal: 8 },
  barFill: { height: '100%', borderRadius: 6 },
  barValue: { width: 60, fontSize: 10, color: COLORS.text, textAlign: 'right' },
  narrativeCard: { backgroundColor: COLORS.card, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: COLORS.border },
  narrativeAlert: { borderColor: COLORS.warning, backgroundColor: '#fffbeb' },
  narrativeTitle: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  narrativeBody: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
})
