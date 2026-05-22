import React, { useMemo, useState, useCallback, useContext } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ImageSourcePropType,
  Alert,
  Modal,
} from "react-native";
import { Search } from "@/lib/lucide";
import { HomeHeader } from "@/components/home-header";
import { SafeAreaView } from "react-native-safe-area-context";
import { VetCard } from "@/components/cards/VetCard";
import { Button } from "@/components/ui/button";
import { Colors, Radius, Spacing, Typography } from "@/constants/theme";
import { FontFamily } from "@/constants/theme";
import { useFocusEffect } from "@react-navigation/native";
import { UserContext } from "@/contexts/userContext";
import {
  createSharing,
  deleteSharing,
  getAddresses,
  getPetsByTutor,
  getSharingByPetAndVet,
  getSharingsByTutor,
  getVeterinarians,
  type PetRecord,
  type SharingRecord,
} from "@/lib/sharingApi";
import { NotificationsContext } from "@/contexts/notificationsContext";

type Veterinarian = {
  id: string;
  name: string;
  clinic: string;
  distance: string;
  distanceKm: number;
  photo?: ImageSourcePropType;
  hasAccess: boolean;
  sharedPetsCount: number;
};

export default function SearchScreen() {
  const { user } = useContext(UserContext);
  const { setNotifications } = useContext(NotificationsContext);

  const [searchQuery, setSearchQuery] = useState("");
  const [veterinarians, setVeterinarians] = useState<Veterinarian[]>([]);
  const [pets, setPets] = useState<PetRecord[]>([]);
  const [sharings, setSharings] = useState<SharingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedVet, setSelectedVet] = useState<Veterinarian | null>(null);
  const [petModalVisible, setPetModalVisible] = useState(false);
  const [busyPetId, setBusyPetId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    if (!user?.id) return;

    try {
      const [vetsData, addressesData, petsData, sharingsData] =
        await Promise.all([
          getVeterinarians(),
          getAddresses(),
          getPetsByTutor(String(user.id)),
          getSharingsByTutor(String(user.id)),
        ]);

      setPets(petsData);
      setSharings(sharingsData);

      const tutorAddress = (
        Array.isArray(addressesData) ? addressesData : []
      ).find((address) => String(address.usuario_id) === String(user.id));

      const mapped = (Array.isArray(vetsData) ? vetsData : [])
        .map((vet) => {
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

          const sharingsWithVet = (
            Array.isArray(sharingsData) ? sharingsData : []
          ).filter(
            (sharing) => String(sharing.veterinario_id) === String(vet.id),
          );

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
            hasAccess: sharingsWithVet.length > 0,
            sharedPetsCount: sharingsWithVet.length,
          };
        })
        .sort((a, b) => a.distanceKm - b.distanceKm);

      setVeterinarians(mapped);
    } catch (error) {
      console.error("Erro ao carregar veterinários:", error);
      Alert.alert("Erro", "Não foi possível carregar os veterinários.");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useFocusEffect(
    useCallback(() => {
      void loadData();
    }, [loadData]),
  );

  const filteredVets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return veterinarians;

    return veterinarians.filter(
      (vet) =>
        vet.name.toLowerCase().includes(query) ||
        vet.clinic.toLowerCase().includes(query),
    );
  }, [searchQuery, veterinarians]);

  const openPetSelectionModal = (vet: Veterinarian) => {
    setSelectedVet(vet);
    setPetModalVisible(true);
  };

  const closePetSelectionModal = () => {
    setSelectedVet(null);
    setPetModalVisible(false);
    setBusyPetId(null);
  };

  const handleSelectPetForSharing = async (pet: PetRecord) => {
    if (!selectedVet || !user?.id) return;

    try {
      setBusyPetId(String(pet.id));

      const existingSharing = await getSharingByPetAndVet(
        String(pet.id),
        String(selectedVet.id),
      );

      if (existingSharing) {
        await deleteSharing(
          String(existingSharing.id),
          selectedVet.name,
          selectedVet.id,
          pet.nome,
          user.id,
        ).then(() => {
          setNotifications((prev) => prev + 1);
        });

        Alert.alert(
          "Sucesso",
          `Compartilhamento de ${pet.nome} com ${selectedVet.name} foi revogado.`,
        );
      } else {
        await createSharing({
          vet_name: selectedVet.name,
          pet_name: pet.nome,
          pet_id: String(pet.id),
          tutor_id: String(user.id),
          veterinario_id: String(selectedVet.id),
        }).then(() => {
          setNotifications((prev) => prev + 1);
        });

        Alert.alert(
          "Sucesso",
          `Perfil de ${pet.nome} compartilhado com ${selectedVet.name}.`,
        );
      }

      await loadData();
      closePetSelectionModal();
    } catch (error) {
      console.error("Erro ao alterar compartilhamento do pet:", error);
      Alert.alert("Erro", "Não foi possível alterar o compartilhamento.");
    } finally {
      setBusyPetId(null);
    }
  };

  const getPetSharingState = (petId: string, vetId: string) => {
    return sharings.find(
      (sharing) =>
        String(sharing.pet_id) === String(petId) &&
        String(sharing.veterinario_id) === String(vetId),
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.homeHeaderWrapper}>
          <HomeHeader />
        </View>

        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Buscar Veterinários</Text>
            <Text style={styles.subtitle}>
              Encontre veterinários próximos e compartilhe o perfil dos seus
              pets
            </Text>
          </View>

          <View style={styles.searchWrapper}>
            <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Buscar por nome ou clínica..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
          </View>

          <View>
            <Text style={styles.resultsTitle}>
              {filteredVets.length} veterinários encontrados
            </Text>
            {loading && <Text>...</Text>}
            {filteredVets.length > 0 ? (
              <View>
                {filteredVets.map((vet) => (
                  <VetCard
                    key={vet.id}
                    name={vet.name}
                    clinic={vet.clinic}
                    distance={vet.distance}
                    avatar={
                      vet.photo ??
                      require("../../assets/images/profile-photo.jpg")
                    }
                    hasAccess={vet.hasAccess}
                    statusText={vet.hasAccess ? "Gerenciar" : "Selecionar pet"}
                    permissionText={`${vet.sharedPetsCount} pet${vet.sharedPetsCount === 1 ? "" : "s"} compartilhado${vet.sharedPetsCount === 1 ? "" : "s"}`}
                    actionText="Gerenciar pets"
                    onActionPress={() => openPetSelectionModal(vet)}
                  />
                ))}
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Search size={56} color="#D1D5DB" />
                <Text style={styles.emptyTitle}>
                  Nenhum veterinário encontrado
                </Text>
                <Text style={styles.emptySubtitle}>
                  Tente buscar com outros termos
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={petModalVisible}
        transparent
        animationType="fade"
        onRequestClose={closePetSelectionModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {selectedVet
                ? `Selecionar pet para ${selectedVet.name}`
                : "Selecionar pet"}
            </Text>

            {pets.length > 0 ? (
              pets.map((pet) => {
                const existingSharing =
                  selectedVet &&
                  getPetSharingState(String(pet.id), String(selectedVet.id));

                const isBusy = busyPetId === String(pet.id);

                return (
                  <View key={String(pet.id)} style={styles.petOption}>
                    <View style={styles.petOptionInfo}>
                      <Text style={styles.petOptionName}>{pet.nome}</Text>
                      <Text style={styles.petOptionStatus}>
                        {existingSharing
                          ? "Já compartilhado"
                          : "Disponível para compartilhar"}
                      </Text>
                    </View>

                    <Button
                      title={
                        isBusy
                          ? "Aguarde..."
                          : existingSharing
                            ? "Revogar"
                            : "Compartilhar"
                      }
                      onPress={() => handleSelectPetForSharing(pet)}
                      variant={existingSharing ? "outline" : "info"}
                      size="sm"
                      fullWidth={false}
                    />
                  </View>
                );
              })
            ) : (
              <Text style={styles.emptyModalText}>
                Você ainda não possui pets cadastrados.
              </Text>
            )}

            <View style={styles.modalFooter}>
              <Button
                title="Fechar"
                onPress={closePetSelectionModal}
                variant="outline"
                size="sm"
              />
            </View>
          </View>
        </View>
      </Modal>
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
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  homeHeaderWrapper: {
    marginHorizontal: Spacing.lg,
  },
  container: {
    paddingTop: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xxl,
    marginHorizontal: Spacing.xl,
  },
  title: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xxl,
    color: Colors.light.text,
  },
  subtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs + 2,
    fontSize: Typography.sm,
    lineHeight: 20,
    color: Colors.textMuted,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: 14,
  },
  searchWrapper: {
    position: "relative",
    justifyContent: "center",
    marginBottom: Spacing.xxl,
    marginHorizontal: Spacing.xl,
  },
  searchIcon: {
    position: "absolute",
    left: 14,
    zIndex: 1,
  },
  searchInput: {
    fontFamily: FontFamily.secondary,
    height: 52,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.xl,
    paddingLeft: 44,
    paddingRight: 14,
    fontSize: 15,
    color: Colors.light.text,
  },
  resultsTitle: {
    fontFamily: FontFamily.primary,
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.xl,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    marginHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.md,
    fontSize: 15,
    color: Colors.textMuted,
  },
  emptySubtitle: {
    marginTop: Spacing.xs,
    fontSize: 13,
    color: Colors.textLight,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  modalCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
  },
  modalTitle: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.lg,
    color: Colors.light.text,
    marginBottom: Spacing.lg,
  },
  petOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  petOptionInfo: {
    flex: 1,
  },
  petOptionName: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.sm,
    color: Colors.light.text,
  },
  petOptionStatus: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.xs + 1,
    color: Colors.textMuted,
    marginTop: 2,
  },
  emptyModalText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  modalFooter: {
    marginTop: Spacing.xl,
  },
});
