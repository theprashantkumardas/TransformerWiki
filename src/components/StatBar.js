import React from 'react';
import { View, Text, StyleSheet } from 'react-native'; // Ensure View is imported
import { COLORS } from '../theme/colors';

const StatBar = ({ label, value }) => (
  <View style={styles.container}>
    <View style={styles.labelRow}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}/10</Text>
    </View>
    {/* CHANGE THIS: From <div> to <View> */}
    <View style={styles.barBackground}>
      <View style={[styles.barFill, { width: `${value * 10}%` }]} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  label: { color: COLORS.textDim, fontWeight: 'bold' },
  value: { color: COLORS.primary },
  barBackground: { 
    height: 8, 
    backgroundColor: '#334155', 
    borderRadius: 4,
    overflow: 'hidden' // Important for the fill to stay inside
  },
  barFill: { 
    height: 8, 
    backgroundColor: COLORS.primary, 
    borderRadius: 4 
  },
});

export default StatBar;