import React from 'react';
import { FlatList, StyleSheet, View, Text, TouchableOpacity, Pressable } from 'react-native'; 
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';//
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Heart, Bell } from 'lucide-react-native';
import { Colors, Spacing, Radius, Typography, Shadows, IconSize} from '@/constants/theme'; 

import { MedicationCard, Medication } from '../../../../../components/medicationCard';

export default function TreatmentsScreen() { //ferramenta para descobrir o tamanho do topo da tela em dispositivos com notch (iPhone, etc) e ajustar o padding para não ficar embaixo da barra de status
  const insets = useSafeAreaInsets(); 
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();

  const mockData: Medication[] = [  //simulação de dados para a lista de medicamentos, depois isso virá da API
    { 
      id: '1', name: 'Antibiótico (Amoxicilina)', dosage: '500mg', 
      frequency: '12/12h', type: 'Tratamento', endDate: '2026-02-25' 
    },
    { 
      id: '2', name: 'Cefalexina', dosage: '25mg', 
      frequency: '8/8h', type: 'Tratamento', endDate: '2026-04-03' 
    },
  ];

  //interface Medication (visual)
  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      
      {/* === CABEÇALHO BRANCO (PET LIFE) === */}
      <View style={[styles.whiteHeader, { paddingTop: insets.top + Spacing.md }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={IconSize.lg} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
          {/* Notificações*/}
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={IconSize.lg + 2} color={Colors.textMuted} strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>


      {/* === CABEÇALHO ROSA === */}
      <View style={styles.pinkHeader}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={IconSize.lg} color={Colors.white}/>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.newButton} 
            onPress={() =>
    router.push({
      pathname: '/shared/pets/[petId]/treatments/add-treatment',
      params: { petId: String(petId) },
    })
  }
          >
            <Feather name="plus" size={IconSize.sm} color={Colors.pinkMedium} />
            <Text style={styles.newButtonText}>Novo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons name="pill" size={IconSize.lg} color={Colors.white} style={styles.pillIcon} />
          <Text style={styles.headerTitle}>Medicamentos</Text>
        </View>
        <Text style={styles.headerSubtitle}>Luna</Text>
      </View>


      {/* === LISTA MEDICAMENTOS === */}
      <FlatList
        data={mockData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MedicationCard data={item} />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F5F7FA' 
  },
  
  // Estilos da Barra Branca 
  whiteHeader: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  logoCircle: {
    width: 44, height: 44, borderRadius: Radius.pill, backgroundColor: Colors.white,
    alignItems: 'center', justifyContent: 'center',
  },
  logoTextRow: { flexDirection: 'row', alignItems: 'baseline' },
  logoPet: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.orangeMedium },
  logoLife: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.pinkMedium },
  bellWrap: { position: 'relative', padding: Spacing.xs },
  badge: {
    position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20,
    borderRadius: Radius.pill, backgroundColor: Colors.pinkMedium,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs,
  },
  badgeText: { color: Colors.white, fontSize: 11, fontWeight: '700' },

  // Estilos da Barra Rosa
  pinkHeader: { 
    backgroundColor: Colors.pinkMedium, 
    paddingHorizontal: Spacing.xl, 
    paddingTop: Spacing.xl, 
    paddingBottom: Spacing.xl 
  },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.xl },
  newButton: { backgroundColor: Colors.white, flexDirection: 'row', alignItems: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, borderRadius: Radius.pill },
  newButtonText: { color: Colors.pinkMedium, fontWeight: 'bold', marginLeft: 6 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  pillIcon: { marginRight: Spacing.sm, transform: [{ rotate: '45deg' }] },
  headerTitle: { color: Colors.white, fontSize: Typography.xxl, fontWeight: 'bold' },
  headerSubtitle: { color: Colors.white, fontSize: Typography.sm, fontWeight: '600', marginTop: Spacing.xs },
  
  // Estilos da Lista
  listContainer: { padding: Spacing.xl },
});