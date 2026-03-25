import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native'
import { COLORS, SCENARIO_LABELS } from '../../constants/labels'
import { useFilterStore } from '../../store/filterStore'

interface Props {
  onOpen: () => void
}

export function FilterBar({ onOpen }: Props) {
  const { globalYear, globalMonth, scenario } = useFilterStore()
  const scnLabel = SCENARIO_LABELS[scenario] ?? scenario

  return (
    <View style={styles.bar}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        <TouchableOpacity style={styles.pill} onPress={onOpen}>
          <Text style={styles.pillText}>📅 {globalYear}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.pill} onPress={onOpen}>
          <Text style={styles.pillText}>🗓 {globalMonth}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.pill, styles.pillSecondary]} onPress={onOpen}>
          <Text style={styles.pillTextSecondary}>{scenario === 'all' ? 'Todos cenários' : scnLabel}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={onOpen}>
          <Text style={styles.filterBtnText}>⚙️ Filtros</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 8,
  },
  row: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  pill: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pillText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  pillSecondary: { backgroundColor: COLORS.bg, borderWidth: 1, borderColor: COLORS.border },
  pillTextSecondary: { color: COLORS.text, fontSize: 13 },
  filterBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  filterBtnText: { color: '#fff', fontSize: 13, fontWeight: '600' },
})
