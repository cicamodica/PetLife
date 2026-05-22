import { HomeHeader } from "@/components/home-header";
import { PetInfoCard } from "@/components/pet-profile/pet-info-card";
import {
  PetQuickActions,
  type PetQuickActionItem,
} from '@/components/pet-profile/pet-quick-actions';
import { PetProfileHero } from '@/components/pet-profile/pet-profile-hero';
import { PetSegmentTabs } from '@/components/pet-profile/pet-segment-tabs';
import { Colors } from '@/constants/theme';
import { UserContext } from '@/contexts/userContext';
import { type PetProfile } from '@/data/pets';
import {
  fetchPetProfileDetailForVet,
} from '@/lib/tutorHomeData';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { BookOpen, FileText, Pill, Syringe } from '@/lib/lucide';
import { useCallback, useContext, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type VetSegment = "overview" | "history";

type VaccineRow = {
  name: string;
  date: string;
  nextDose?: string;
};

export default function VetPetProfileScreen() {
  const router = useRouter();
  const goToVetHome = () => router.replace("/vet");
  const { user } = useContext(UserContext);
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const resolvedPetId = Array.isArray(petId) ? petId[0] : petId;

  const [pet, setPet] = useState<PetProfile | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [segment, setSegment] = useState<VetSegment>("overview");

  const load = useCallback(async () => {
    if (!resolvedPetId) {
      setPet(undefined);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      if (user?.id) {
        const remote = await fetchPetProfileDetailForVet(
          resolvedPetId,
          user.id,
        );
        setPet(remote ?? undefined);
        return;
      }
      setPet(undefined);
    } finally {
      setLoading(false);
    }
  }, [resolvedPetId, user?.id]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.blueMedium} />
        </View>
      </SafeAreaView>
    );
  }

  if (!pet) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.missingWrap}>
          <Text style={styles.missingTitle}>Pet não encontrado</Text>
          <Pressable style={styles.missingButton} onPress={goToVetHome}>
            <Text style={styles.missingButtonText}>Voltar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const petIdParam = String(pet.id);
  const headerAlerts =
    pet.vaccineReminderCount != null && pet.vaccineReminderCount > 0
      ? pet.vaccineReminderCount
      : 0;

  const staticVaccineRows: VaccineRow[] =
    pet.id === "1"
      ? [
          { name: "V10", date: "2025-01-15" },
          { name: "Antirrábica", date: "2025-02-10" },
        ]
      : [{ name: "V4", date: "2025-03-01" }];

  const vaccineRows: VaccineRow[] =
    pet.vaccineList != null ? [...pet.vaccineList] : staticVaccineRows;

  const quickActions: PetQuickActionItem[] = [
    {
      id: "vaccines",
      label: "Vacinas",
      icon: (
        <View style={styles.vaccinesIconBadge}>
          <Syringe size={20} color={Colors.white} strokeWidth={2} />
        </View>
      ),
      badgeColor: "blue",
      onPress: () =>
        router.push({
          pathname: "/shared/pets/[petId]/vaccines/vaccines",
          params: { petId: petIdParam },
        }),
    },
    {
      id: "medicines",
      label: "Remédios",
      icon: (
        <View style={styles.medicinesIconBadge}>
          <Pill size={20} color={Colors.white} strokeWidth={2} />
        </View>
      ),
      badgeColor: "pink",
      onPress: () =>
        router.push({
          pathname: "/shared/pets/[petId]/treatments/treatments",
          params: { petId: petIdParam },
        }),
    },
    {
      id: "history",
      label: "Histórico",
      icon: (
        <View style={styles.historyIconBadge}>
          <FileText size={20} color={Colors.white} strokeWidth={2} />
        </View>
      ),
      onPress: () =>
        router.push({
          pathname: "/shared/pets/[petId]/clinical-history/clinical-history",
          params: { petId: petIdParam },
        }),
    },
    {
      id: "diary",
      label: "Diário",
      icon: (
        <View style={styles.diaryIconBadge}>
          <BookOpen size={20} color={Colors.white} strokeWidth={2} />
        </View>
      ),
      badgeColor: "orange",
      onPress: () =>
        router.push({
          pathname: "/vet/patients/[petId]/diary/patient-diary",
          params: { petId: petIdParam },
        }),
    },
  ];

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <HomeHeader />

          <PetProfileHero
            petImage={pet.image}
            petName={pet.name}
            petBreedAge={pet.breedAge}
            petWeight={pet.weightLabel}
            microchip={pet.microchip}
            onBack={goToVetHome}
          />

          <PetQuickActions items={quickActions} />

          <PetSegmentTabs<VetSegment>
            activeKey={segment}
            onChange={setSegment}
            items={[
              { key: "overview", label: "Visão Geral" },
              { key: "history", label: "Histórico" },
            ]}
          />

          {segment === "overview" ? (
            <>
              <PetInfoCard
                title="Informações do Paciente"
                rows={[
                  { label: "Espécie:", value: pet.species },
                  { label: "Raça:", value: pet.breed },
                  { label: "Idade:", value: pet.ageLabel },
                  {
                    label: "Peso:",
                    value: pet.weightLabel.replace(/^Peso:\s*/i, ""),
                  },
                  { label: "Microchip:", value: pet.microchip, mono: true },
                ]}
              />
              <PetInfoCard title="Vacinas">
                <View style={styles.counterBadge}>
                  <Text style={styles.counterBadgeText}>
                    {pet.vaccineCount}
                  </Text>
                </View>
                {vaccineRows.map((vaccine, idx) => (
                  <View
                    key={`${vaccine.name}-${vaccine.date}-${idx}`}
                    style={styles.vaccineRow}
                  >
                    <View>
                      <Text style={styles.vaccineName}>{vaccine.name}</Text>
                      <Text style={styles.vaccineDate}>
                        {vaccine.nextDose != null
                          ? `Aplicação: ${vaccine.date}`
                          : vaccine.date}
                      </Text>
                      {vaccine.nextDose != null ? (
                        <Text style={styles.vaccineNext}>
                          Próxima dose: {vaccine.nextDose}
                        </Text>
                      ) : null}
                    </View>
                    {vaccine.nextDose != null ? (
                      <View style={styles.nextDoseTag}>
                        <Text style={styles.nextDoseTagText}>Próxima dose</Text>
                      </View>
                    ) : null}
                  </View>
                ))}
              </PetInfoCard>
              <PetInfoCard title="Medicamentos Ativos">
                <View style={[styles.counterBadge, styles.counterBadgePink]}>
                  <Text
                    style={[
                      styles.counterBadgeText,
                      styles.counterBadgeTextPink,
                    ]}
                  >
                    {pet.medicineCount}
                  </Text>
                </View>
                <Text style={styles.placeholderText}>
                  {pet.medicineCount > 0
                    ? pet.medicationLine
                    : "Nenhum medicamento ativo"}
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
  safe: { flex: 1, backgroundColor: "#eef2f7" },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 32 },
  loadingWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  missingWrap: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    marginBottom: 16,
  },
  missingButton: {
    backgroundColor: Colors.blueMedium,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  missingButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  placeholderText: { fontSize: 14, color: "#374151", lineHeight: 22 },
  counterBadge: {
    position: "absolute",
    right: 14,
    top: 14,
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(81, 162, 255, 0.18)",
  },
  counterBadgePink: {
    backgroundColor: "rgba(236, 72, 153, 0.16)",
  },
  counterBadgeText: {
    color: Colors.blueMedium,
    fontSize: 16,
    fontWeight: "700",
  },
  counterBadgeTextPink: {
    color: Colors.pinkMedium,
  },
  vaccineRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  vaccineName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  vaccineDate: {
    fontSize: 11,
    color: "#6b7280",
  },
  vaccineNext: {
    fontSize: 11,
    color: "#374151",
    marginTop: 2,
    fontWeight: "600",
  },
  nextDoseTag: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "#fafafa",
  },
  nextDoseTagText: {
    fontSize: 12,
    color: "#111827",
    fontWeight: "500",
  },
  historyIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.orangeMedium,
    alignItems: "center",
    justifyContent: "center",
  },
  vaccinesIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.blueMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medicinesIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.pinkMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.orangeMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diaryIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.purpleMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
