import React from 'react'
import { Text, StyleSheet } from 'react-native'

interface Props {
  ratio: number | null | undefined
}

export function PctBadge({ ratio }: Props) {
  if (ratio == null || isNaN(ratio)) {
    return <Text style={[styles.badge, styles.neutral]}>—</Text>
  }
  const style = ratio >= 1 ? styles.green : ratio >= 0.9 ? styles.yellow : styles.red
  return (
    <Text style={[styles.badge, style]}>
      {(ratio * 100).toFixed(1).replace('.', ',')}%
    </Text>
  )
}

const styles = StyleSheet.create({
  badge: {
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  green: { backgroundColor: '#dcfce7', color: '#166534' },
  yellow: { backgroundColor: '#fef9c3', color: '#854d0e' },
  red: { backgroundColor: '#fee2e2', color: '#991b1b' },
  neutral: { backgroundColor: '#f1f5f9', color: '#64748b' },
})
