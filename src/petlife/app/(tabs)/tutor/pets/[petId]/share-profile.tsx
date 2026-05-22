import React, { useCallback, useContext, useState } from "react";
import { ArrowLeftButton, InfoIcon } from "@/components/icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { VetCard } from "@/components/cards/VetCard";
import { ShareCard } from "@/components/cards/ShareCard";
import { HomeHeader } from "@/components/home-header";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { FontFamily } from "@/constants/theme";
import { UserContext } from "@/contexts/userContext";
import { useFocusEffect } from "@react-navigation/native";
import { getPetById } from "@/lib/clinicalHistoryApi";
import {
  createSharing,
  deleteSharing,
  getAddresses,
  getSharingsByPet,
  getVeterinarians,
} from "@/lib/sharingApi";
import { NotificationsContext } from "@/contexts/notificationsContext";

type ShareVetItem = {
  id: string;
  name: string;
  clinic: string;
  distance: string;
  distanceKm: number;
  hasAccess: boolean;
  sharingId?: string;
};

export default function ShareProfileScreen() {
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId?: string }>();
  const { user } = useContext(UserContext);
  const { setNotifications } = useContext(NotificationsContext);

  const petIdRaw = Array.isArray(petId) ? petId[0] : petId;

  const [petName, setPetName] = useState("Pet");
  const [vets, setVets] = useState<ShareVetItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!petId) return;

    try {
      setLoading(true);

      const [petData, vetsData, sharingsData, addressesData] =
        await Promise.all([
          getPetById(String(petId)),
          getVeterinarians(),
          getSharingsByPet(String(petId)),
          getAddresses(),
        ]);

      setPetName(petData?.nome ?? "Pet");

      const tutorAddress = (
        Array.isArray(addressesData) ? addressesData : []
      ).find((address) => String(address.usuario_id) === String(user?.id));

      const mapped = (Array.isArray(vetsData) ? vetsData : [])
        .map((vet) => {
          const matchingSharing = (
            Array.isArray(sharingsData) ? sharingsData : []
          ).find(
            (sharing) => String(sharing.veterinario_id) === String(vet.id),
          );

          const vetAddress = (
            Array.isArray(addressesData) ? addressesData : []
          ).find((address) => String(address.usuario_id) === String(vet.id));

          const tutorLat = tutorAddress?.latitude;
          const tutorLng = tutorAddress?.longitude;
          const vetLat = vetAddress?.latitude;
          const vetLng = vetAddress?.longitude;

          const hasCoords =
            typeof tutorLat === "number" &&
            typeof tutorLng === "number" &&
            typeof vetLat === "number" &&
            typeof vetLng === "number";

          const distanceKm = hasCoords
            ? calculateDistanceKm(tutorLat, tutorLng, vetLat, vetLng)
            : Number.POSITIVE_INFINITY;

          return {
            id: String(vet.id),
            name: String(vet.nome ?? vet.name ?? "Veterinário"),
            clinic:
              vetAddress?.clinica_nome ||
              (vet.crmv ? `CRMV: ${vet.crmv}` : "Clínica não informada"),
            distance: hasCoords
              ? formatDistance(distanceKm)
              : "Localização indisponível",
            distanceKm,
            hasAccess: !!matchingSharing,
            sharingId: matchingSharing ? String(matchingSharing.id) : undefined,
          };
        })
        .sort((a, b) => a.distanceKm - b.distanceKm);

      setVets(mapped);
    } catch (error) {
      console.error("Erro ao carregar compartilhamentos:", error);
      Alert.alert("Erro", "Não foi possível carregar os compartilhamentos.");
    } finally {
      setLoading(false);
    }
  }, [petId, user?.id]);

  useFocusEffect(
    useCallback(() => {
      void loadData();
    }, [loadData]),
  );

  const handleToggleSharing = async (vet: ShareVetItem) => {
    if (!petId || !user?.id) {
      Alert.alert("Erro", "Usuário ou pet não identificado.");
      return;
    }

    try {
      if (vet.hasAccess && vet.sharingId) {
        await deleteSharing(
          vet.sharingId,
          vet.name,
          vet.id,
          petName,
          user.id,
        ).then(() => setNotifications((prev) => prev + 1));

        setVets((current) =>
          current.map((item) =>
            item.id === vet.id
              ? { ...item, hasAccess: false, sharingId: undefined }
              : item,
          ),
        );

        Alert.alert("Sucesso", "Compartilhamento revogado com sucesso.");
        return;
      }

      const created = await createSharing({
        vet_name: vet.name,
        pet_name: petName,
        pet_id: String(petId),
        tutor_id: String(user.id),
        veterinario_id: String(vet.id),
        origin: "direct",
      }).then((data) => {
        setNotifications((prev) => prev + 1);
        return data;
      });
      setVets((current) =>
        current.map((item) =>
          item.id === vet.id
            ? {
                ...item,
                hasAccess: true,
                sharingId: String(created.id),
              }
            : item,
        ),
      );

      Alert.alert("Sucesso", "Perfil compartilhado com sucesso.");
    } catch (error) {
      console.error("Erro ao alterar compartilhamento:", error);
      Alert.alert("Erro", "Não foi possível alterar o compartilhamento.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.homeHeaderWrapper}>
          <HomeHeader />
        </View>
        <View style={styles.header}>
          <View style={styles.backButtonWrap}>
            <ArrowLeftButton onPress={() => router.back()} />
          </View>
          <View style={styles.headerTitles}>
            <Text style={styles.headerTitle}>Compartilhamento</Text>
            {petIdRaw ? (
              <Text style={styles.headerSubtitle}>{petName}</Text>
            ) : null}
          </View>
        </View>

        {petIdRaw && user?.id ? (
          <ShareCard
            petId={String(petIdRaw)}
            tutorId={String(user.id)}
            petName={petName}
          />
        ) : null}

        <Text style={styles.sectionTitle}>Veterinários Próximos</Text>

        <View style={styles.warningBox}>
          <InfoIcon />
          <Text style={styles.warningText}>
            Para ver veterinários próximos, adicione seu endereço no
            <Text style={styles.warningLink}> seu perfil</Text>.
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={Colors.info}
            style={{ marginTop: Spacing.xl }}
          />
        ) : vets.length > 0 ? (
          vets.map((vet) => (
            <VetCard
              key={vet.id}
              name={vet.name}
              clinic={vet.clinic}
              distance={vet.distance}
              avatar={require("@/assets/images/profile-photo.jpg")}
              hasAccess={vet.hasAccess}
              onActionPress={() => handleToggleSharing(vet)}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>Nenhum veterinário encontrado.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  const earthRadiusKm = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

function formatDistance(distanceKm: number) {
  if (!Number.isFinite(distanceKm)) {
    return "Localização indisponível";
  }

  return `${distanceKm.toFixed(1).replace(".", ",")} km`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  homeHeaderWrapper: {
    marginHorizontal: Spacing.lg,
  },
  header: {
    backgroundColor: Colors.info,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 28,
    flexDirection: "row",
    alignItems: "center",
  },
  backButtonWrap: {
    marginRight: Spacing.md,
  },
  headerTitles: {
    flex: 1,
  },
  headerTitle: {
    fontFamily: FontFamily.primary,
    color: Colors.white,
    fontSize: Typography.xl + 2,
  },
  headerSubtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs,
    color: Colors.white,
    fontSize: Typography.sm + 1,
    opacity: 0.88,
  },
  sectionTitle: {
    fontFamily: FontFamily.primary,
    marginTop: 26,
    marginHorizontal: Spacing.lg,
    fontSize: Typography.md,
    color: Colors.light.text,
  },
  warningBox: {
    marginTop: Spacing.md,
    marginHorizontal: Spacing.lg,
    backgroundColor: "#FFF7ED",
    borderWidth: 1,
    borderColor: "#F5D0A9",
    borderRadius: Radius.lg,
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.sm,
  },
  warningText: {
    flex: 1,
    color: "#B45309",
    fontSize: Typography.sm,
    lineHeight: 20,
    fontFamily: FontFamily.secondary,
  },
  warningLink: {
    textDecorationLine: "underline",
    fontFamily: FontFamily.primary,
  },
  emptyText: {
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.lg,
    fontFamily: FontFamily.secondary,
    color: Colors.textMuted,
    fontSize: Typography.sm,
  },
});
