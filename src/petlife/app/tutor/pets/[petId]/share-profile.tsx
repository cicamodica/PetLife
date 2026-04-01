import {
  ArrowLeftButton,
  InfoIcon,
  QrCodeIcon,
} from '@/components/icons';
import { getPetById } from '@/data/pets';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VetCard } from '@/components/cards/VetCard';

export default function ShareProfileScreen() {
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId?: string }>();
  const petIdRaw = Array.isArray(petId) ? petId[0] : petId;
  const pet = petIdRaw ? getPetById(petIdRaw) : undefined;

  return ( <><Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.backButtonWrap}>
            <ArrowLeftButton onPress={() => router.back()} />
          </View>
          <View style={styles.headerTitles}>
            <Text style={styles.headerTitle}>Compartilhamento</Text>
            {pet ? (
              <Text style={styles.headerSubtitle}>{pet.name}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.card}>
          <QrCodeIcon />
          <Text style={styles.cardTitle}>QR Code</Text>
          <Text style={styles.cardDescription}>
            Mostre este código para seu veterinário ter acesso ao perfil
            {pet ? ' de ' : ' do seu pet'}
            {pet ? (
              <Text style={styles.cardDescriptionEmphasis}>{pet.name}</Text>
            ) : null}
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={() => {}}>
            <Text style={styles.primaryButtonText}>Gerar QR Code</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Veterinários Próximos</Text>

        <View style={styles.warningBox}>
          <InfoIcon />
          <Text style={styles.warningText}>
            Para ver veterinários próximos, adicione seu endereço no
            <Text style={styles.warningLink}> seu perfil</Text>.
          </Text>
        </View>
        
        <VetCard
          name="Dr. Carlos"
          clinic="Clínica Animal Saúde"
          distance="5km"
          avatar={require('../../../../assets/images/profile-photo.jpg')}
        />

      </ScrollView>
    </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonWrap: {
    marginRight: 12,
  },
  headerTitles: {
    flex: 1,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  headerSubtitle: {
    marginTop: 4,
    color: 'rgba(255,255,255,0.88)',
    fontSize: 15,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: -8,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  cardDescription: {
    marginTop: 14,
    fontSize: 15,
    color: '#4B5563',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 6,
  },
  cardDescriptionEmphasis: {
    fontWeight: '700',
    color: '#111827',
  },
  primaryButton: {
    marginTop: 22,
    width: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  sectionTitle: {
    marginTop: 26,
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  warningBox: {
    marginTop: 12,
    marginHorizontal: 16,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#F5D0A9',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  warningText: {
    flex: 1,
    color: '#B45309',
    fontSize: 14,
    lineHeight: 20,
  },
  warningLink: {
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});
