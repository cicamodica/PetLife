import {
  ArrowLeftButton,
  InfoIcon,
} from '@/components/icons';
import { getPetById } from '@/data/pets';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VetCard } from '@/components/cards/VetCard';
import { ShareCard } from '@/components/cards/ShareCard'
import { HomeHeader } from '@/components/home-header';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { FontFamily } from '@/constants/theme'

export default function ShareProfileScreen() {
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId?: string }>();
  const petIdRaw = Array.isArray(petId) ? petId[0] : petId;
  const pet = petIdRaw ? getPetById(petIdRaw) : undefined;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.homeHeaderWrapper}>
          <HomeHeader notificationCount={4} />
        </View>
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

        <ShareCard
           petName={pet?.name}
           onGenerateQrCode={() => {}}
        />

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
          avatar={require('@/assets/images/profile-photo.jpg')}
        />
      </ScrollView>
    </SafeAreaView>
  );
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
    flexDirection: 'row',
    alignItems: 'center',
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
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#F5D0A9',
    borderRadius: Radius.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  warningText: {
    flex: 1,
    color: '#B45309',
    fontSize: Typography.sm,
    lineHeight: 20,
    fontFamily: FontFamily.secondary,
  },
  warningLink: {
    textDecorationLine: 'underline',
    fontFamily: FontFamily.primary,
  },
});
