import { Colors } from "@/constants/theme";
import { UserContext } from "@/contexts/userContext";
import {
  birthIsoToApproximateIdadeField,
  parseIdadeToDataNascimento,
  parsePesoKg,
} from "@/lib/petFormParse";
import { fetchTutorPetRow, updateTutorPet } from "@/lib/tutorHomeData";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { Bell, ChevronLeft, Heart, Upload } from "@/lib/lucide";
import { useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NotificationsContext } from "@/contexts/notificationsContext";

export default function EditPetScreen() {
  const router = useRouter();
  const { user } = useContext(UserContext);
  const { setNotifications } = useContext(NotificationsContext);
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const resolvedPetId = Array.isArray(petId) ? petId[0] : petId;

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [originalDataNascimento, setOriginalDataNascimento] = useState<
    string | null
  >(null);
  const [remoteFotoUrl, setRemoteFotoUrl] = useState<string | null>(null);

  const [nome, setNome] = useState("");
  const [especie, setEspecie] = useState("");
  const [raca, setRaca] = useState("");
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [microchip, setMicrochip] = useState("");
  const [localPhoto, setLocalPhoto] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goBack = () => router.back();

  const load = useCallback(async () => {
    if (!resolvedPetId) {
      setLoadError(true);
      setLoading(false);
      return;
    }
    if (!user?.id) {
      return;
    }
    setLoading(true);
    setLoadError(false);
    try {
      const row = await fetchTutorPetRow(resolvedPetId, String(user.id));
      if (!row) {
        setLoadError(true);
        return;
      }
      setNome(String(row.nome ?? ""));
      setEspecie(String(row.especie ?? ""));
      setRaca(
        row.raca != null && String(row.raca).trim() !== ""
          ? String(row.raca)
          : "",
      );
      setMicrochip(
        row.microchip != null && String(row.microchip).trim() !== ""
          ? String(row.microchip).trim()
          : "",
      );
      const birth =
        row.data_nascimento != null ? String(row.data_nascimento).trim() : null;
      setOriginalDataNascimento(birth && birth.length > 0 ? birth : null);
      const { idadeDisplay } = birthIsoToApproximateIdadeField(birth);
      setIdade(idadeDisplay);
      if (row.peso_kg != null && !Number.isNaN(Number(row.peso_kg))) {
        setPeso(String(row.peso_kg));
      } else {
        setPeso("");
      }
      const url = row.foto_url?.trim();
      setRemoteFotoUrl(url && url.length > 0 ? url : null);
      setLocalPhoto(null);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [resolvedPetId, user?.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const isBusy = saving || uploading;
  const canSubmit =
    nome.trim().length > 0 && especie.trim().length > 0 && !isBusy;

  const pickFromLibrary = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      setError("Permita o acesso às fotos nas configurações do dispositivo.");
      return;
    }
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!r.canceled) {
      setLocalPhoto(r.assets[0].uri);
      setError(null);
    }
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      setError("Permita o acesso à câmera nas configurações do dispositivo.");
      return;
    }
    const r = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!r.canceled) {
      setLocalPhoto(r.assets[0].uri);
      setError(null);
    }
  };

  const openPhotoChooser = () => {
    Alert.alert("Foto do pet", undefined, [
      { text: "Tirar foto", onPress: takePhoto },
      { text: "Escolher da galeria", onPress: pickFromLibrary },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  const submit = async () => {
    setError(null);
    if (!resolvedPetId) {
      setError("Pet inválido.");
      return;
    }
    if (!nome.trim() || !especie.trim()) {
      setError("Preencha pelo menos o nome e a espécie.");
      return;
    }
    if (!user?.id) {
      setError("Sessão inválida. Entre novamente.");
      return;
    }

    const pesoKg = parsePesoKg(peso);
    const parsedBirth = parseIdadeToDataNascimento(idade);
    let dataNascimento: string | null;
    if (parsedBirth) {
      dataNascimento = parsedBirth;
    } else if (originalDataNascimento?.trim()) {
      dataNascimento = originalDataNascimento.trim();
    } else {
      dataNascimento = null;
    }

    const chip = microchip.trim();
    let fotoUrl: string | null = remoteFotoUrl;

    if (localPhoto) {
      setUploading(true);
      try {
        const { secureUrl } = await uploadImageToCloudinary(localPhoto, {
          folder: "petlife/pets",
        });
        fotoUrl = secureUrl;
      } catch {
        setError(
          "Não foi possível enviar a foto. Verifique as configurações do Cloudinary e tente novamente.",
        );
        setUploading(false);
        return;
      }
      setUploading(false);
    }

    setSaving(true);
    try {
      await updateTutorPet(resolvedPetId, String(user.id), {
        nome: nome.trim(),
        especie: especie.trim(),
        raca: raca.trim() ? raca.trim() : null,
        peso_kg: pesoKg,
        data_nascimento: dataNascimento,
        microchip: chip.length > 0 ? chip : null,
        foto_url: fotoUrl,
      }).then(() => {
        setNotifications((prev) => prev + 1);
      });
      router.back();
    } catch (e) {
      const message =
        e instanceof Error && e.message === "FORBIDDEN"
          ? "Você não tem permissão para editar este pet."
          : "Não foi possível salvar. Verifique se o json-server está rodando.";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const photoBorderStyle =
    Platform.OS === "ios"
      ? { borderStyle: "dashed" as const }
      : { borderStyle: "solid" as const };

  const photoUri = localPhoto ?? (remoteFotoUrl || null);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <SafeAreaView style={styles.safe} edges={["top"]}>
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color={Colors.orangeMedium} />
          </View>
        </SafeAreaView>
      </>
    );
  }

  if (loadError || !resolvedPetId) {
    return (
      <>
        <Stack.Screen options={{ headerShown: false }} />
        <SafeAreaView style={styles.safe} edges={["top"]}>
          <View style={styles.loadingWrap}>
            <Text style={styles.errorTitle}>
              Não foi possível carregar o pet
            </Text>
            <Pressable style={styles.retryBtn} onPress={goBack}>
              <Text style={styles.retryBtnText}>Voltar</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.topHeader}>
          <View style={styles.logoRow}>
            <View style={styles.logoCircle}>
              <Heart
                size={22}
                color={Colors.orangeMedium}
                fill={Colors.orangeMedium}
              />
            </View>
            <View style={styles.logoTextRow}>
              <Text style={styles.logoPet}>Pet </Text>
              <Text style={styles.logoLife}>Life</Text>
            </View>
          </View>
          <Pressable style={styles.bellWrap} hitSlop={12}>
            <Bell size={26} color="#374151" strokeWidth={2} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>4</Text>
            </View>
          </Pressable>
        </View>

        <Pressable
          style={styles.navRow}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <ChevronLeft size={28} color="#111" strokeWidth={2} />
          <Text style={styles.navTitle}>Editar pet</Text>
        </Pressable>

        <LinearGradient
          colors={["#f0f4f8", "#e8eef5", "#f5f0f8"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientFill}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Pressable
              style={[styles.photoBox, photoBorderStyle]}
              onPress={openPhotoChooser}
              accessibilityRole="button"
              accessibilityLabel="Foto do pet"
            >
              {photoUri ? (
                <>
                  <Image
                    source={{ uri: photoUri }}
                    style={styles.photoPreview}
                    contentFit="cover"
                  />
                  <View style={styles.photoOverlay}>
                    <Text style={styles.photoOverlayText}>Trocar foto</Text>
                  </View>
                </>
              ) : (
                <>
                  <Upload
                    size={32}
                    color={Colors.orangeMedium}
                    strokeWidth={2}
                  />
                  <Text style={styles.photoLabel}>Adicionar Foto</Text>
                </>
              )}
            </Pressable>

            <Text style={styles.fieldLabel}>Nome do Pet</Text>
            <TextInput
              style={styles.inputFull}
              placeholder="Ex: Luna"
              placeholderTextColor="#9ca3af"
              value={nome}
              onChangeText={setNome}
            />

            <View style={styles.row}>
              <View style={styles.halfCol}>
                <Text style={styles.fieldLabel}>Espécie</Text>
                <TextInput
                  style={styles.inputHalf}
                  placeholder="Ex: Cão"
                  placeholderTextColor="#9ca3af"
                  value={especie}
                  onChangeText={setEspecie}
                />
              </View>
              <View style={styles.halfCol}>
                <Text style={styles.fieldLabel}>Raça</Text>
                <TextInput
                  style={styles.inputHalf}
                  placeholder="Ex: Golden"
                  placeholderTextColor="#9ca3af"
                  value={raca}
                  onChangeText={setRaca}
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={styles.halfCol}>
                <Text style={styles.fieldLabel}>Idade</Text>
                <TextInput
                  style={styles.inputHalf}
                  placeholder="Ex: 3 anos"
                  placeholderTextColor="#9ca3af"
                  value={idade}
                  onChangeText={setIdade}
                />
              </View>
              <View style={styles.halfCol}>
                <Text style={styles.fieldLabel}>Peso</Text>
                <TextInput
                  style={styles.inputHalf}
                  placeholder="Ex: 28kg"
                  placeholderTextColor="#9ca3af"
                  value={peso}
                  onChangeText={setPeso}
                />
              </View>
            </View>

            <Text style={styles.fieldLabel}>
              Número do Microchip (opcional)
            </Text>
            <TextInput
              style={styles.inputFull}
              placeholder="Ex: 982000123456789"
              placeholderTextColor="#9ca3af"
              value={microchip}
              onChangeText={setMicrochip}
              keyboardType="numeric"
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.actionsRow}>
              <Pressable
                style={({ pressed }) => [
                  styles.cancelBtn,
                  pressed && styles.cancelBtnPressed,
                ]}
                onPress={goBack}
                accessibilityRole="button"
                accessibilityLabel="Cancelar"
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </Pressable>
              <LinearGradient
                colors={[Colors.orangeMedium, Colors.pinkMedium]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.addGradient,
                  !canSubmit && styles.addBtnDisabled,
                ]}
              >
                <Pressable
                  style={styles.addBtn}
                  onPress={submit}
                  disabled={!canSubmit}
                  accessibilityRole="button"
                  accessibilityLabel="Salvar alterações do pet"
                >
                  {isBusy ? (
                    <View style={styles.busyRow}>
                      <ActivityIndicator color="#fff" />
                      <Text style={styles.addBtnText}>
                        {uploading ? "Enviando foto…" : "Salvando…"}
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.addBtnText}>Salvar</Text>
                  )}
                </Pressable>
              </LinearGradient>
            </View>
          </ScrollView>
        </LinearGradient>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
    marginBottom: 16,
    textAlign: "center",
  },
  retryBtn: {
    backgroundColor: Colors.blueMedium,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  retryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 8,
    backgroundColor: "#fff",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  logoTextRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  logoPet: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.orangeMedium,
  },
  logoLife: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.pinkMedium,
  },
  bellWrap: {
    position: "relative",
    padding: 4,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.pinkMedium,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#fff",
  },
  navTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111",
  },
  gradientFill: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
  },
  photoBox: {
    alignSelf: "center",
    width: "100%",
    maxWidth: 200,
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.orangeMedium,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
    overflow: "hidden",
  },
  photoPreview: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  photoOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.45)",
    paddingVertical: 8,
    alignItems: "center",
  },
  photoOverlayText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
  photoLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.orangeMedium,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  inputFull: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 4,
  },
  halfCol: {
    flex: 1,
  },
  inputHalf: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#111",
    marginBottom: 16,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
  },
  cancelBtnPressed: {
    opacity: 0.85,
  },
  cancelBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },
  addGradient: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
  },
  addBtn: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
  },
  busyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
  addBtnDisabled: {
    opacity: 0.55,
  },
  errorText: {
    color: "#b91c1c",
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
});
