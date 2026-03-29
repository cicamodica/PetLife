import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  type: string;
  endDate: string;
}

export function MedicationCard({ data }: { data: Medication }) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{data.name}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{data.type}</Text>
        </View>
      </View>
      <Text style={styles.cardSubtitle}>{data.dosage} • {data.frequency}</Text>
      <View style={styles.cardFooter}>
        <Feather name="clock" size={14} color="#888" />
        <Text style={styles.footerText}>Até {data.endDate}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: { backgroundColor: '#FFF', borderRadius: 16, padding: 20, marginBottom: 16, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A202C', flex: 1 },
  badge: { backgroundColor: '#E6F0FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginLeft: 10 },
  badgeText: { color: '#3B82F6', fontSize: 12, fontWeight: 'bold' },
  cardSubtitle: { fontSize: 14, color: '#718096', marginTop: 8, marginBottom: 16 },
  cardFooter: { flexDirection: 'row', alignItems: 'center' },
  footerText: { fontSize: 14, color: '#718096', marginLeft: 6 },
});