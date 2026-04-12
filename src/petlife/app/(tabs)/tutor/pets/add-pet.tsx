import { Colors } from '@/constants/theme';
import { UserContext } from '@/contexts/userContext';
import { getJsonServerBaseUrl } from '@/lib/jsonServerBaseUrl';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, Stack } from 'expo-router';
import {
  Bell,
  ChevronLeft,
  Heart,
  Upload,
} from '@/lib/lucide';
import { useContext, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function parsePesoKg(raw: string): number | null {
  const s = raw.replaceAll(/\s/g, '').replace(',', '.').replaceAll(/kg/gi, '');
  if (!s) return null;
  const n = Number.parseFloat(s);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
}

/** Converte "3 anos", "3" em data aproximada de nascimento (YYYY-MM-DD). */
function parseIdadeToDataNascimento(idadeStr: string): string | null {
  const t = idadeStr.trim().toLowerCase();
  const re = /^(\d+)\s*(ano|anos)?$/;
  const mYears = re.exec(t);
  if (!mYears) return null;
  const years = Number.parseInt(mYears[1], 10);
  if (!Number.isFinite(years) || years < 0 || years > 40) return null;
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toISOString().slice(0, 10);
}

export default function AddPetScreen() {
  const router = useRouter();
  const { user } = useContext(UserContext);
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState('');
  const [peso, setPeso] = useState('');
  const [microchip, setMicrochip] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goBack = () => router.back();

  const canSubmit =
    nome.trim().length > 0 && especie.trim().length > 0 && !saving;

  const submit = async () => {
    setError(null);
    if (!nome.trim() || !especie.trim()) {
      setError('Preencha pelo menos o nome e a espécie.');
      return;
    }
    if (!user?.id) {
      setError('Sessão inválida. Entre novamente.');
      return;
    }

    // const tutorId = Number.parseInt(String(user.id), 10);
    // if (Number.isNaN(tutorId)) {
    //   console.log(tutorId)
    //   setError('Não foi possível identificar o tutor.');
    //   return;
    // }

    const pesoKg = parsePesoKg(peso);
    const dataNascimento = parseIdadeToDataNascimento(idade);
    const chip = microchip.trim();

    const body: Record<string, unknown> = {
      nome: nome.trim(),
      tutor_id: user?.id, //tutorId
      especie: especie.trim(),
      raca: raca.trim() || null,
      foto_url: null,
      criado_at: new Date().toISOString(),
    };
    if (pesoKg != null) body.peso_kg = pesoKg;
    if (dataNascimento) body.data_nascimento = dataNascimento;
    if (chip.length > 0) body.microchip = chip;

    setSaving(true);
    try {
      const base = getJsonServerBaseUrl();
      const res = await fetch(`${base}/pets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const msg = await res.text().catch(() => '');
        throw new Error(msg || `HTTP ${res.status}`);
      }
      router.back();
    } catch {
      setError(
        'Não foi possível salvar. Verifique se o json-server está rodando.',
      );
    } finally {
      setSaving(false);
    }
  };

  const photoBorderStyle =
    Platform.OS === 'ios'
      ? { borderStyle: 'dashed' as const }
      : { borderStyle: 'solid' as const };

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safe} edges={['top']}>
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
        <Text style={styles.navTitle}>Adicionar Pet</Text>
      </Pressable>

      <LinearGradient
        colors={['#f0f4f8', '#e8eef5', '#f5f0f8']}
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
            accessibilityRole="button"
            accessibilityLabel="Adicionar foto do pet"
          >
            <Upload size={32} color={Colors.orangeMedium} strokeWidth={2} />
            <Text style={styles.photoLabel}>Adicionar Foto</Text>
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
              style={[styles.addGradient, !canSubmit && styles.addBtnDisabled]}
            >
              <Pressable
                style={styles.addBtn}
                onPress={submit}
                disabled={!canSubmit}
                accessibilityRole="button"
                accessibilityLabel="Adicionar pet"
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.addBtnText}>Adicionar</Text>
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
    backgroundColor: '#fff',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 8,
    backgroundColor: '#fff',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoPet: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.orangeMedium,
  },
  logoLife: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.pinkMedium,
  },
  bellWrap: {
    position: 'relative',
    padding: 4,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.pinkMedium,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  navTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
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
    alignSelf: 'center',
    width: '100%',
    maxWidth: 200,
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.orangeMedium,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
  },
  photoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.orangeMedium,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputFull: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 4,
  },
  halfCol: {
    flex: 1,
  },
  inputHalf: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111',
    marginBottom: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
  },
  cancelBtnPressed: {
    opacity: 0.85,
  },
  cancelBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  addGradient: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  addBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  addBtnDisabled: {
    opacity: 0.55,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
});
