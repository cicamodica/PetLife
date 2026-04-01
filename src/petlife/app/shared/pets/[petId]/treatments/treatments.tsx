import React from 'react';
import { FlatList, StyleSheet, View, Text, TouchableOpacity, Pressable } from 'react-native'; 
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';//
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';

// Importações novas para a barra superior branca
import { Heart, Bell } from 'lucide-react-native';
import { Colors } from '@/constants/theme'; 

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
      id: '2', name: 'antibiotico', dosage: '25', 
      frequency: 'xngh', type: 'Tratamento', endDate: '2026-04-03' 
    },
  ];

  //interface Medication (visual)
  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      
      {/* === CABEÇALHO BRANCO (PET LIFE) === */}
      <View style={[styles.whiteHeader, { paddingTop: insets.top + 10 }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={22} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
          {/* Notificações*/}
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={26} color="#374151" strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>


      {/* === CABEÇALHO ROSA === */}
      <View style={styles.pinkHeader}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={24} color="#FFF" />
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
            <Feather name="plus" size={16} color="#E5006D" />
            <Text style={styles.newButtonText}>Novo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.headerTitleRow}>
          <MaterialCommunityIcons name="pill" size={24} color="#FFF" style={styles.pillIcon} />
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
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoCircle: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08, shadowRadius: 3, elevation: 2,
  },
  logoTextRow: { flexDirection: 'row', alignItems: 'baseline' },
  logoPet: { fontSize: 22, fontWeight: '700', color: Colors.orangeMedium },
  logoLife: { fontSize: 22, fontWeight: '700', color: Colors.pinkMedium },
  bellWrap: { position: 'relative', padding: 4 },
  badge: {
    position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20,
    borderRadius: 10, backgroundColor: Colors.pinkMedium,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },

  // Estilos da Barra Rosa
  pinkHeader: { 
    backgroundColor: '#E5006D', 
    paddingHorizontal: 20, 
    paddingTop: 20, 
    paddingBottom: 20 
  },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  newButton: { backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  newButtonText: { color: '#E5006D', fontWeight: 'bold', marginLeft: 6 },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  pillIcon: { marginRight: 8, transform: [{ rotate: '45deg' }] },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  headerSubtitle: { color: '#FFF', fontSize: 14, fontWeight: '600', marginTop: 4 },
  
  // Estilos da Lista
  listContainer: { padding: 20 },
});