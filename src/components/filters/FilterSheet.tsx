import React, { useCallback, useMemo, useRef } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet'
import { COLORS, MONTH_ORDER, SCENARIO_LABELS } from '../../constants/labels'
import { useFilterStore } from '../../store/filterStore'

interface Props {
  sheetRef: React.RefObject<BottomSheet | null>
}

const YEARS = ['FY24', 'FY25', 'FY26']
const SCENARIOS = ['all', 'Real/Trabalho', 'Orc/Oficial', 'Orc Original/Oficial']

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  )
}

export function FilterSheet({ sheetRef }: Props) {
  const snapPoints = useMemo(() => ['55%'], [])
  const { globalYear, globalMonth, scenario, setGlobalYear, setGlobalMonth, setScenario } = useFilterStore()

  return (
    <BottomSheet
      ref={sheetRef as React.RefObject<BottomSheet>}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={styles.sheetBg}
      handleIndicatorStyle={styles.handle}
    >
      <BottomSheetView style={styles.content}>
        <Text style={styles.title}>Filtros globais</Text>

        <Text style={styles.sectionLabel}>Ano fiscal</Text>
        <View style={styles.row}>
          {YEARS.map((y) => (
            <Chip key={y} label={y} active={globalYear === y} onPress={() => setGlobalYear(y)} />
          ))}
        </View>

        <Text style={styles.sectionLabel}>Mês</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.row}>
            {MONTH_ORDER.map((m) => (
              <Chip key={m} label={m} active={globalMonth === m} onPress={() => setGlobalMonth(m)} />
            ))}
          </View>
        </ScrollView>

        <Text style={styles.sectionLabel}>Cenário</Text>
        <View style={styles.col}>
          {SCENARIOS.map((s) => (
            <Chip
              key={s}
              label={s === 'all' ? 'Todos' : (SCENARIO_LABELS[s] ?? s)}
              active={scenario === s}
              onPress={() => setScenario(s)}
            />
          ))}
        </View>
      </BottomSheetView>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  sheetBg: { backgroundColor: COLORS.card },
  handle: { backgroundColor: COLORS.border },
  content: { flex: 1, padding: 20 },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginBottom: 16 },
  sectionLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, textTransform: 'uppercase', marginTop: 12, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  col: { flexDirection: 'column', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.bg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, color: COLORS.text },
  chipTextActive: { color: '#fff', fontWeight: '600' },
})
