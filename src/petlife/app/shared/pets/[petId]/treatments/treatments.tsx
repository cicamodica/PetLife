import React, { useState, useCallback } from 'react';
import { FlatList, StyleSheet, View, Text, TouchableOpacity, Pressable, ActivityIndicator, Alert } from 'react-native'; 
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';//
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Heart, Bell } from '@/lib/lucide';
import { Colors, Spacing, Radius, Typography, Shadows, IconSize} from '@/constants/theme';
import { useFocusEffect } from '@react-navigation/native'; // ou de 'expo-router'
import { getTreatmentsByPet } from '@/lib/treatmentsApi'; 

import { MedicationCard, Medication } from '../../../../../components/medicationCard';

export default function TreatmentsScreen() { //ferramenta para descobrir o tamanho do topo da tela em dispositivos com notch (iPhone, etc) e ajustar o padding para não ficar embaixo da barra de status
  const insets = useSafeAreaInsets(); 
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();

  const [treatments, setTreatments] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);

  
  // Busca os dados toda vez que a tela é focada (aberta)
  useFocusEffect(
    useCallback(() => {
      async function loadData() {
        if (!petId) return;
        setLoading(true);
        try {
          const data = await getTreatmentsByPet(String(petId));
          
          const hoje = new Date();
          hoje.setHours(0, 0, 0, 0);

          const formatted = data.map((item: any) => {
            
            // === O CÉREBRO BLINDADO DE DATAS ===
            const safeParseDate = (dateStr: any) => {
              if (!dateStr) return { dObj: null, strBr: '' };

              let cleanStr = String(dateStr).substring(0, 10);
              cleanStr = cleanStr.replace(/,/g, '-').replace(/\//g, '-');

              const p = cleanStr.split('-');
              if (p.length !== 3) return { dObj: null, strBr: '' };

              let year: string, month: string, day: string;

              // Formato: YYYY-MM-DD
              if (p[0].length === 4) {
                 [year, month, day] = p;
              }
             // Formato: DD-MM-YYYY
             else if (p[2].length === 4) {
               [day, month, year] = p;
            } else {
              return { dObj: null, strBr: '' };
            }

            return {
              dObj: new Date(`${year}-${month}-${day}T00:00:00`),
              strBr: `${day}/${month}/${year}`,
            };
           };

            const inicio = safeParseDate(item.data_inicio);
            const fim = safeParseDate(item.data_fim);

            // === A LÓGICA DAS 3 FASES ===
            let tagStatus = 'Em andamento';
            let textoData = 'Sem data informada';

            if (inicio.dObj && hoje < inicio.dObj) {
              tagStatus = 'A iniciar';
              textoData = `Começar em ${inicio.strBr}`;
            } else if (fim.dObj && hoje > fim.dObj) {
              tagStatus = 'Encerrado';
              textoData = `Encerrado em ${fim.strBr}`;
            } else if (fim.dObj) {
              tagStatus = 'Em andamento';
              textoData = `Até ${fim.strBr}`;
            } else if (inicio.dObj) {
              tagStatus = 'Em andamento';
              textoData = 'Uso contínuo';
            }

            return {
              id: String(item.id),
              name: item.medicamento,
              dosage: item.dose,
              frequency: String(item.frequencia_horas),
              type: tagStatus, 
              endDate: textoData, 
            };
          });

          setTreatments(formatted);
        } catch (error) {
          // 👇 COLOQUE O LOG AQUI 👇
          console.log("🔥 ERRO AO CARREGAR LISTA:", error);
          
          Alert.alert('Erro', 'Não foi possível carregar os medicamentos.');
        } finally {
          setLoading(false);
        }
      }
      loadData();
    }, [petId])
  );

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
      {loading ? (
        <ActivityIndicator size="large" color={Colors.pinkMedium} style={{ marginTop: Spacing.xxl }} />
      ) : (
      <FlatList
        data={treatments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MedicationCard 
      data={item} 
      onEdit={() => {
        router.push({
          pathname: '/shared/pets/[petId]/treatments/add-treatment',
          params: { 
            petId: String(petId),
            treatmentId: item.id, // Passa o ID para a tela saber que é edição
            initialData: JSON.stringify(item) // Passa os dados atuais
          },
        });
      }}
    />}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      ListEmptyComponent={
            <Text style={{ textAlign: 'center', color: Colors.textMuted, marginTop: 40 }}>
              Nenhum medicamento registrado ainda.
            </Text>
          }
        />
      )}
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