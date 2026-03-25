import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { COLORS } from '../../constants/labels'

interface Props {
  label: string
  value: string
  sub?: string
  color?: string
  trend?: number
}

export function KpiCard({ label, value, sub, color = COLORS.primary, trend }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
      {sub && <Text style={styles.sub}>{sub}</Text>}
      {trend != null && (
        <Text style={[styles.trend, { color: trend >= 0 ? COLORS.success : COLORS.danger }]}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend).toFixed(1)}%
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 },
  value: { fontSize: 22, fontWeight: '700' },
  sub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  trend: { fontSize: 12, fontWeight: '600', marginTop: 4 },
})
