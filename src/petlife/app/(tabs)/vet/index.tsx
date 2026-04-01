import { HomeHeader } from '@/components/home-header';
import { PatientCard } from '@/components/patient-card';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PATIENTS = [
  {
    id: '1',
    name: 'Luna',
    species: 'Cão',
    breed: 'Golden Retriever',
    age: '3 anos',
    weight: '28kg',
    tutor: 'Maria Silva',
    photo: require('../../../assets/images/pet-of-day.png'),
  },
  {
    id: '2',
    name: 'Mingau',
    species: 'Gato',
    breed: 'Persa',
    age: '2 anos',
    weight: '4.5kg',
    tutor: 'Maria Silva',
    photo: require('../../../assets/images/pet-mingau.png'),
  },
];

export default function VetHomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <HomeHeader notificationCount={4} />

        <LinearGradient
          colors={["#18c4ad", "#1b7df5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statsCard}
        >
          <Text style={styles.statsValue}>{PATIENTS.length}</Text>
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
          />
        </View>

        <Text style={styles.patientsTitle}>Meus Pacientes</Text>

        {PATIENTS.map((patient) => (
          <PatientCard
            key={patient.id}
            name={patient.name}
            species={patient.species}
            breed={patient.breed}
            age={patient.age}
            weight={patient.weight}
            tutor={patient.tutor}
            image={patient.photo}
            onPress={() => router.push({ pathname: '/vet/patients/[petId]', params: { petId: String(patient.id) },})}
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
  statsCard: {
    borderRadius: 26,
    paddingVertical: 28,
    alignItems: 'center',
    marginBottom: 24,
  },
  statsValue: {
    fontSize: 50,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 56,
  },
  statsLabel: {
    marginTop: 8,
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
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
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  patientsTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
});
