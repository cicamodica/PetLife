import { HomeHeader } from '@/components/home-header';
import { PetInfoCard } from '@/components/pet-profile/pet-info-card';
import {
  PetQuickActions,
  type PetQuickActionItem,
} from '@/components/pet-profile/pet-quick-actions';
import { PetProfileHero } from '@/components/pet-profile/pet-profile-hero';
import { PetSegmentTabs } from '@/components/pet-profile/pet-segment-tabs';
import { Colors } from '@/constants/theme';
import { getPetById } from '@/data/pets';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { BookOpen, FileText, Pill, Syringe } from 'lucide-react-native';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type VetSegment = 'overview' | 'history';

const QUICK_TEAL = '#14b8a6';
const QUICK_ORANGE = '#f97316';

export default function VetPetProfileScreen() {
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const resolvedPetId = Array.isArray(petId) ? petId[0] : petId;
  const pet = resolvedPetId ? getPetById(resolvedPetId) : undefined;
  const [segment, setSegment] = useState<VetSegment>('overview');

  if (!pet) {
    return (
        <View style={styles.missingWrap}>
          <Text style={styles.missingTitle}>Pet não encontrado</Text>
          <Pressable style={styles.missingButton} onPress={() => router.back()}>
            <Text style={styles.missingButtonText}>Voltar</Text>
          </Pressable>
        </View>
    );
  }

  const quickActions: PetQuickActionItem[] = [
    {
      id: 'vaccines',
      label: 'Vacinas',
      icon: <Syringe size={22} color={Colors.blueMedium} strokeWidth={2} />,
      badgeCount: pet.vaccineCount,
      badgeColor: 'blue',
      onPress: () => router.push('../../../shared/pets/[petId]/vaccines/vaccines'),
    },
    {
      id: 'medicines',
      label: 'Remédios',
      icon: <Pill size={22} color={Colors.pinkMedium} strokeWidth={2} />,
      onPress: () => Alert.alert('Remédios', 'Lista de medicamentos em breve.'),
    },
    {
      id: 'exams',
      label: 'Exames',
      icon: <FileText size={22} color={QUICK_TEAL} strokeWidth={2} />,
      onPress: () => Alert.alert('Exames', 'Lista de exames em breve.'),
    },
    {
      id: 'diary',
      label: 'Diário',
      icon: <BookOpen size={22} color={QUICK_ORANGE} strokeWidth={2} />,
      badgeCount: 1,
      badgeColor: 'orange',
      onPress: () => router.push({ pathname: '/vet/patients/[petId]/diary/patient-diary', params: { petId: pet.id } })
    },
  ];
  const vaccineRows =
    pet.id === '1'
      ? [
          { name: 'V10', date: '2025-01-15' },
          { name: 'Antirrábica', date: '2025-02-10' },
        ]
      : [{ name: 'V4', date: '2025-03-01' }];

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader notificationCount={4} />

        <PetProfileHero
          petImage={pet.image}
          petName={pet.name}
          petBreedAge={pet.breedAge}
          petWeight={pet.weightLabel}
          microchip={pet.microchip}
          onBack={() => router.back()}
        />

        <PetQuickActions items={quickActions} />

        <PetSegmentTabs<VetSegment>
          activeKey={segment}
          onChange={setSegment}
          items={[
            { key: 'overview', label: 'Visão Geral' },
            { key: 'history', label: 'Histórico' },
          ]}
        />

        {segment === 'overview' ? (
          <>
            <PetInfoCard
              title="Informações do Paciente"
              rows={[
                { label: 'Espécie:', value: pet.species },
                { label: 'Raça:', value: pet.breed },
                { label: 'Idade:', value: pet.ageLabel },
                { label: 'Peso:', value: pet.weightLabel.replace(/^Peso:\s*/i, '') },
                { label: 'Microchip:', value: pet.microchip, mono: true },
              ]}
            />
            <PetInfoCard title="Vacinas">
              <View style={styles.counterBadge}>
                <Text style={styles.counterBadgeText}>{pet.vaccineCount}</Text>
              </View>
              {vaccineRows.map((vaccine) => (
                <View key={vaccine.name} style={styles.vaccineRow}>
                  <View>
                    <Text style={styles.vaccineName}>{vaccine.name}</Text>
                    <Text style={styles.vaccineDate}>{vaccine.date}</Text>
                  </View>
                  <View style={styles.nextDoseTag}>
                    <Text style={styles.nextDoseTagText}>Próxima dose</Text>
                  </View>
                </View>
              ))}
            </PetInfoCard>
            <PetInfoCard title="Medicamentos Ativos">
              <View style={[styles.counterBadge, styles.counterBadgePink]}>
                <Text style={[styles.counterBadgeText, styles.counterBadgeTextPink]}>
                  {pet.medicineCount}
                </Text>
              </View>
              <Text style={styles.placeholderText}>
                {pet.medicineCount > 0 ? pet.medicationLine : 'Nenhum medicamento ativo'}
              </Text>
            </PetInfoCard>
          </>
        ) : (
          <PetInfoCard title="Histórico Clínico">
            <Text style={styles.placeholderText}>{pet.healthNote}</Text>
          </PetInfoCard>
        )}
      </ScrollView>
    </SafeAreaView>
  </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#eef2f7' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 32 },
  missingWrap: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  missingTitle: { fontSize: 18, fontWeight: '700', color: '#111', marginBottom: 16 },
  missingButton: {
    backgroundColor: Colors.blueMedium,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  missingButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  placeholderText: { fontSize: 14, color: '#374151', lineHeight: 22 },
  counterBadge: {
    position: 'absolute',
    right: 14,
    top: 14,
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(81, 162, 255, 0.18)',
  },
  counterBadgePink: {
    backgroundColor: 'rgba(236, 72, 153, 0.16)',
  },
  counterBadgeText: {
    color: Colors.blueMedium,
    fontSize: 16,
    fontWeight: '700',
  },
  counterBadgeTextPink: {
    color: Colors.pinkMedium,
  },
  vaccineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  vaccineName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  vaccineDate: {
    fontSize: 11,
    color: '#6b7280',
  },
  nextDoseTag: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#fafafa',
  },
  nextDoseTagText: {
    fontSize: 12,
    color: '#111827',
    fontWeight: '500',
  },
});
