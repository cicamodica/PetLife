import { HomeHeader } from "@/components/home-header";
import { PetInfoCard } from "@/components/pet-profile/pet-info-card";
import {
  PetQuickActions,
  type PetQuickActionItem,
} from '@/components/pet-profile/pet-quick-actions';
import { PetProfileHero } from '@/components/pet-profile/pet-profile-hero';
import { PetSegmentTabs } from '@/components/pet-profile/pet-segment-tabs';
import { Colors, FontFamily } from '@/constants/theme';
import { UserContext } from '@/contexts/userContext';
import { type PetProfile } from "@/data/pets";
import { deleteTutorPetCascade, fetchPetProfileDetail } from '@/lib/tutorHomeData';
import { useFocusEffect } from '@react-navigation/native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import {
  BookOpen,
  FileText,
  Pill,
  Share2,
  SquarePen,
  Syringe,
  Trash2,
} from "@/lib/lucide";
import { useCallback, useContext, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type TutorSegment = "overview" | "health" | "routine";

export default function TutorPetProfileScreen() {
  const router = useRouter();
  const { user } = useContext(UserContext);
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const resolvedPetId = Array.isArray(petId) ? petId[0] : petId;

  const [pet, setPet] = useState<PetProfile | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [segment, setSegment] = useState<TutorSegment>("overview");

  const goBack = () => router.back();

  const load = useCallback(async () => {
    if (!resolvedPetId) {
      setPet(undefined);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      if (user?.id) {
        const remote = await fetchPetProfileDetail(resolvedPetId, user.id);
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

  const handleDeletePet = useCallback(() => {
    if (deleting) return;
    Alert.alert(
      "Excluir pet",
      "Tem certeza? Esta ação não pode ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            if (!resolvedPetId || !user?.id) {
              Alert.alert(
                "Erro",
                "Não foi possível identificar o pet para exclusão.",
              );
              return;
            }
            setDeleting(true);
            try {
              await deleteTutorPetCascade(resolvedPetId, String(user.id));
              Alert.alert(
                "Pet excluído",
                "O pet e os registros relacionados foram removidos.",
                [{ text: "OK", onPress: () => router.back() }],
              );
            } catch (error) {
              const message =
                error instanceof Error && error.message === "FORBIDDEN"
                  ? "Você não tem permissão para excluir este pet."
                  : "Não foi possível excluir o pet agora. Verifique se o json-server está rodando e tente novamente.";
              Alert.alert("Erro ao excluir", message);
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  }, [deleting, resolvedPetId, router, user?.id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={Colors.orangeMedium} />
        </View>
      </SafeAreaView>
    );
  }

  if (!pet) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.missingWrap}>
          <Text style={styles.missingTitle}>Pet não encontrado</Text>
          <Pressable style={styles.missingButton} onPress={goBack}>
            <Text style={styles.missingButtonText}>Voltar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const petIdParam = String(pet.id);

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
      onPress: () =>
        router.push({
          pathname: "/shared/pets/[petId]/pet-diary/pet-diary",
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
            onBack={goBack}
            rightActions={[
              {
                id: "edit",
                icon: <SquarePen size={22} color="#fff" strokeWidth={2} />,
                onPress: () =>
                  router.push({
                    pathname: "/tutor/pets/[petId]/edit",
                    params: { petId: petIdParam },
                  }),
                accessibilityLabel: "Editar pet",
              },
              {
                id: "delete",
                icon: <Trash2 size={22} color="#fff" strokeWidth={2} />,
                onPress: handleDeletePet,
                accessibilityLabel: "Excluir pet",
              },
            ]}
          />

          <PetQuickActions items={quickActions} />

          <PetSegmentTabs<TutorSegment>
            activeKey={segment}
            onChange={setSegment}
            items={[
              { key: "overview", label: "Visão Geral" },
              { key: "health", label: "Saúde" },
              { key: "routine", label: "Rotina" },
            ]}
          />

          {segment === "overview" ? (
            <>
              <PetInfoCard
                title="Informações Gerais"
                rows={[
                  { label: "Espécie", value: pet.species },
                  { label: "Raça", value: pet.breed },
                  { label: "Idade", value: pet.ageLabel },
                  {
                    label: "Peso Atual",
                    value: pet.weightLabel.replace(/^Peso:\s*/i, ""),
                  },
                  { label: "Microchip", value: pet.microchip, mono: true },
                ]}
              />
              <PetInfoCard title="Veterinário Responsável">
                <Text style={styles.vetName}>{pet.vetName}</Text>
              </PetInfoCard>
              <Pressable
                style={styles.shareProfileButton}
                onPress={() =>
                  router.push({
                    pathname: "/tutor/pets/[petId]/share-profile",
                    params: { petId: petIdParam },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel="Compartilhar perfil do pet"
              >
                <Share2 size={22} color="#fff" strokeWidth={2} />
                <Text style={styles.shareProfileButtonText}>
                  Compartilhar Perfil
                </Text>
              </Pressable>
            </>
          ) : null}

          {segment === "health" ? (
            <PetInfoCard title="Saúde">
              <Text style={styles.placeholderText}>{pet.healthNote}</Text>
            </PetInfoCard>
          ) : null}

          {segment === "routine" ? (
            <PetInfoCard title="Rotina">
              <Text style={styles.placeholderText}>{pet.routineNote}</Text>
            </PetInfoCard>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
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
    fontFamily: FontFamily.secondary,
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
    marginBottom: 16,
  },
  missingButton: {
    backgroundColor: Colors.blueMedium,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  missingButtonText: {
    fontFamily: FontFamily.secondary,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  vetName: {
    fontFamily: FontFamily.secondary,
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  shareProfileButton: {
    marginTop: 6,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: Colors.blueMedium,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  shareProfileButtonText: {
    fontFamily: FontFamily.secondary,
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  placeholderText: {
    fontFamily: FontFamily.body,
    fontSize: 14,
    color: "#374151",
    lineHeight: 22,
  },
  vaccinesIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.blueMedium,
    alignItems: "center",
    justifyContent: "center",
  },
  medicinesIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.pinkMedium,
    alignItems: "center",
    justifyContent: "center",
  },
  historyIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.orangeMedium,
    alignItems: "center",
    justifyContent: "center",
  },
  diaryIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: Colors.purpleMedium,
    alignItems: "center",
    justifyContent: "center",
  },
});
