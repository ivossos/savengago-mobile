import React, { useMemo, useRef } from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'
import { useFilterStore } from '../store/filterStore'
import { useProdutos } from '../hooks/useProdutos'
import { FilterBar } from '../components/filters/FilterBar'
import { FilterSheet } from '../components/filters/FilterSheet'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { fmtR } from '../utils/formatters'
import { COLORS } from '../constants/labels'

interface ProdRec {
  col: string      // product code
  account: string
  value: number
  setor: string
}

export default function ProdutosScreen() {
  const { globalYear, globalMonth } = useFilterStore()
  const { data, loading, error } = useProdutos(globalYear, globalMonth)
  const sheetRef = useRef<BottomSheet>(null)

  const raw = data as Record<string, unknown> | null

  const rows = useMemo<ProdRec[]>(() => {
    if (!raw?.prod_recs) return []
    const recs = raw.prod_recs as ProdRec[]
    return recs
      .filter(r => r.account === 'Total Venda')
      .sort((a, b) => b.value - a.value)
      .slice(0, 50)
  }, [raw])

  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} />

  return (
    <SafeAreaView style={styles.container}>
      <FilterBar onOpen={() => sheetRef.current?.expand()} />
      <FlatList
        data={rows}
        keyExtractor={(item, idx) => item.col ?? String(idx)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={() => (
          <View>
            <Text style={styles.title}>Produtos</Text>
            <Text style={styles.subtitle}>{globalYear} · {globalMonth} · Top 50</Text>
            <View style={styles.tableHeader}>
              <Text style={[styles.colRank, styles.headerText]}>#</Text>
              <Text style={[styles.colName, styles.headerText]}>Produto</Text>
              <Text style={[styles.colSetor, styles.headerText]}>Setor</Text>
              <Text style={[styles.colVal, styles.headerText]}>Venda</Text>
            </View>
          </View>
        )}
        renderItem={({ item, index }) => (
          <View style={[styles.tableRow, index % 2 === 1 && styles.tableRowAlt]}>
            <Text style={[styles.colRank, styles.cellText]}>{index + 1}</Text>
            <Text style={[styles.colName, styles.cellText]} numberOfLines={1}>{item.col}</Text>
            <Text style={[styles.colSetor, styles.cellMuted]} numberOfLines={1}>{item.setor ?? '—'}</Text>
            <Text style={[styles.colVal, styles.cellText]}>{fmtR(item.value)}</Text>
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
  subtitle: { fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 },
  tableHeader: { flexDirection: 'row', paddingVertical: 8, backgroundColor: COLORS.primary, paddingHorizontal: 8, borderRadius: 8, marginBottom: 2 },
  tableRow: { flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 8, backgroundColor: COLORS.card, borderRadius: 6, alignItems: 'flex-start' },
  tableRowAlt: { backgroundColor: '#f8fafc' },
  separator: { height: 2 },
  headerText: { color: '#fff', fontWeight: '700', fontSize: 11 },
  cellText: { color: COLORS.text, fontSize: 12 },
  cellMuted: { color: COLORS.textSecondary, fontSize: 11 },
  colRank: { width: 28, textAlign: 'center' },
  colName: { flex: 3, paddingRight: 4 },
  colSetor: { flex: 2 },
  colVal: { flex: 2, textAlign: 'right' },
})
