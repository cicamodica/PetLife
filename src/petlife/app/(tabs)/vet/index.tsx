import { HomeHeader } from '@/components/home-header';
import { PatientCard } from '@/components/patient-card';
import { Colors, FontFamily } from '@/constants/theme';
import { UserContext } from '@/contexts/userContext';
import { fetchVetHomeData, type VetPatientRow } from '@/lib/vetHomeData';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { Search } from '@/lib/lucide';
import {
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VetHomeScreen() {
  const router = useRouter();
  const { user } = useContext(UserContext);

  const [patients, setPatients] = useState<VetPatientRow[]>([]);
  const [vaccineReminderCount, setVaccineReminderCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const lastUserIdRef = useRef<string | undefined>(undefined);
  const skipSpinnerNextRef = useRef(false);

  const load = useCallback(
    async (options?: { showSpinner?: boolean }) => {
      if (!user?.id) {
        setPatients([]);
        setVaccineReminderCount(0);
        setLoading(false);
        setError(null);
        return;
      }
      const showSpinner = options?.showSpinner ?? true;
      if (showSpinner) setLoading(true);
      setError(null);
      try {
        const data = await fetchVetHomeData(user.id);
        setPatients(data.patients);
        setVaccineReminderCount(data.vaccineReminderCount);
      } catch {
        setPatients([]);
        setVaccineReminderCount(0);
        setError(
          'Não foi possível carregar os pacientes. Verifique o json-server.',
        );
      } finally {
        if (showSpinner) setLoading(false);
      }
    },
    [user?.id],
  );

  useFocusEffect(
    useCallback(() => {
      if (lastUserIdRef.current !== user?.id) {
        lastUserIdRef.current = user?.id;
        skipSpinnerNextRef.current = false;
      }
      const showSpinner = !skipSpinnerNextRef.current;
      skipSpinnerNextRef.current = true;
      void load({ showSpinner });
    }, [load]),
  );

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.species.toLowerCase().includes(q) ||
        p.breed.toLowerCase().includes(q) ||
        p.tutor.toLowerCase().includes(q),
    );
  }, [patients, search]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.blueMedium} />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            onPress={() => load({ showSpinner: true })}
            style={styles.retryBtn}
          >
            <Text style={styles.retryText}>Tentar novamente</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <HomeHeader notificationCount={vaccineReminderCount} />

        <LinearGradient
          colors={['#18c4ad', '#1b7df5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statsCard}
        >
          <Text style={styles.statsValue}>{patients.length}</Text>
          <Text style={styles.statsLabel}>Pacientes sob meus cuidados</Text>
        </LinearGradient>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Alertas e Lembretes</Text>
        </View>

        <View style={styles.searchWrap}>
          <Search size={20} color="#9ca3af" />
          <TextInput
            placeholder="Buscar pacientes..."
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={styles.patientsTitle}>Meus Pacientes</Text>

        {patients.length === 0 && (
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyTitle}>
              Nenhum prontuário compartilhado
            </Text>
            <Text style={styles.emptySubtitle}>
              Quando tutores compartilharem pets com você, eles aparecerão aqui.
            </Text>
          </View>
        )}

        {patients.length > 0 && filteredPatients.length === 0 && (
          <Text style={styles.noMatch}>
            Nenhum paciente encontrado na busca.
          </Text>
        )}

        {patients.length > 0 &&
          filteredPatients.length > 0 &&
          filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              name={patient.name}
              species={patient.species}
              breed={patient.breed}
              age={patient.age}
              weight={patient.weight}
              tutor={patient.tutor}
              image={patient.photo}
              onPress={() =>
                router.push({
                  pathname: '/vet/patients/[petId]',
                  params: { petId: String(patient.id) },
                })
              }
            />
          ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 28,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  errorText: {
    fontFamily: FontFamily.body,
    fontSize: 15,
    color: '#b91c1c',
    textAlign: 'center',
  },
  retryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.blueMedium,
    borderRadius: 12,
  },
  retryText: {
    fontFamily: FontFamily.secondary,
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  statsCard: {
    borderRadius: 26,
    paddingVertical: 28,
    alignItems: 'center',
    marginBottom: 24,
  },
  statsValue: {
    fontFamily: FontFamily.primary,
    fontSize: 50,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 56,
  },
  statsLabel: {
    fontFamily: FontFamily.secondary,
    marginTop: 8,
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: FontFamily.secondary,
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
  },
  searchWrap: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  searchInput: {
    fontFamily: FontFamily.body,
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  patientsTitle: {
    fontFamily: FontFamily.primary,
    fontSize: 36,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },
  emptyWrap: {
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  emptyTitle: {
    fontFamily: FontFamily.secondary,
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: FontFamily.body,
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 22,
  },
  noMatch: {
    fontFamily: FontFamily.body,
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 12,
  },
});
