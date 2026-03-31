import { MyPetsSection } from '@/components/my-pets-section';
import { Colors } from '@/constants/theme';
import { getPetById } from '@/data/pets';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from "expo-router";
import {
  AlertCircle,
  Bell,
  ChevronRight,
  FileText,
  Heart,
} from 'lucide-react-native';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  //TouchableOpacity add para tela de tratamentos 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ALERTS = [
  {
    id: '1',
    pet: 'Luna',
    message: 'Reforço da V10 em 15 dias',
    accent: 'blue' as const,
  },
  {
    id: '2',
    pet: 'Luna',
    message: 'Antibiótico (Amoxicilina) - próxima dose às 20:00',
    accent: 'pink' as const,
  },
  {
    id: '3',
    pet: 'Luna',
    message: 'Banho e tosa agendado para amanhã às 14:00',
    accent: 'blue' as const,
  },
];

const VET_UPDATES = [
  {
    id: '1',
    pet: 'Luna',
    description: 'Dr. Carlos adicionou nova vacina V10',
    date: '2026-02-15',
  },
  {
    id: '2',
    pet: 'Mingau',
    description: 'Dra. Maria atualizou o peso e histórico de consulta',
    date: '2026-02-14',
  },
];

export default function TutorHomeScreen() {
  const router = useRouter();
  const featuredPet = getPetById('1');

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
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

        {featuredPet ? (
          <Pressable
            onPress={() => router.push(`/tutor/pet/${featuredPet.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Abrir perfil de ${featuredPet.name}`}
          >
            <LinearGradient
              colors={[
                Colors.orangeMedium,
                Colors.pinkMedium,
                Colors.blueMedium,
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.petCard}
            >
              <Image
                source={featuredPet.image}
                style={styles.petPhoto}
                contentFit="cover"
              />
              <View style={styles.petInfo}>
                <View style={styles.petNameRow}>
                  <Text style={styles.petName}>{featuredPet.name}</Text>
                  <View style={styles.petChip}>
                    <Text style={styles.petChipText}>Pet do Dia</Text>
                  </View>
                </View>
                <Text style={styles.petLine}>{featuredPet.breedAge}</Text>
                <Text style={styles.petLine}>{featuredPet.weightLabel}</Text>
                <Text style={styles.petLine}>
                  {featuredPet.nextVaccineLine}
                </Text>
                <Text style={styles.petLine}>{featuredPet.medicationLine}</Text>
              </View>
            </LinearGradient>
          </Pressable>
        ) : null}

        <View style={styles.sectionHeader}>
          <AlertCircle
            size={22}
            color={Colors.orangeMedium}
            strokeWidth={2.5}
          />
          <Text style={styles.sectionTitle}>Alertas e Lembretes</Text>
        </View>

        {ALERTS.map((item) => (
          <Pressable
            key={item.id}
            style={[
              styles.alertCard,
              item.accent === "blue"
                ? styles.alertBorderBlue
                : styles.alertBorderPink,
            ]}
          >
            <View style={styles.alertTextCol}>
              <Text style={styles.alertPet}>{item.pet}</Text>
              <Text style={styles.alertMessage}>{item.message}</Text>
            </View>
            <ChevronRight size={22} color="#9ca3af" />
          </Pressable>
        ))}

        <Text style={styles.vetSectionTitle}>Atualizações do Veterinário</Text>

        {VET_UPDATES.map((item) => (
          <Pressable key={item.id} style={styles.vetCard}>
            <View style={styles.vetIconCircle}>
              <FileText size={22} color={Colors.blueMedium} strokeWidth={2} />
            </View>
            <View style={styles.vetTextCol}>
              <Text style={styles.vetPet}>{item.pet}</Text>
              <Text style={styles.vetDescription}>{item.description}</Text>
              <Text style={styles.vetDate}>{item.date}</Text>
            </View>
            <ChevronRight size={22} color="#9ca3af" />
          </Pressable>
        ))}

        <MyPetsSection
          onNewPet={() => router.push("/tutor/add-pet")}
          onPressPet={(pet) => router.push(`/tutor/pet/${pet.id}`)}
        />
        {/*}
        <Link href="/treatments" asChild>
          <TouchableOpacity style={styles.testButton}>
            <Text style={styles.testButtonText}>Ir para Tela de Tratamentos</Text>
          </TouchableOpacity>
        </Link>
        add para tela de tratamentos*/}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingTop: 4,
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
  petCard: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 16,
    gap: 14,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  petPhoto: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  petInfo: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  petNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  petName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
  },
  petChip: {
    backgroundColor: 'rgba(251, 100, 183, 0.45)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  petChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  petLine: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 13,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8eef5',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
  },
  alertBorderBlue: {
    borderLeftColor: Colors.blueMedium,
  },
  alertBorderPink: {
    borderLeftColor: Colors.pinkMedium,
  },
  alertTextCol: {
    flex: 1,
    marginRight: 8,
  },
  alertPet: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 4,
  },
  alertMessage: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
    lineHeight: 20,
  },
  vetSectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
    marginTop: 20,
    marginBottom: 14,
  },
  vetCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(81, 162, 255, 0.45)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  vetIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(81, 162, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  vetTextCol: {
    flex: 1,
    marginRight: 8,
  },
  vetPet: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  vetDescription: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 4,
  },
  vetDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  /*
  testButton: {
    backgroundColor: Colors.pinkMedium, 
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 20, 
  },
  testButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  }, add para tela de tratamentos*/
});
