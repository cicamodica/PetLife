import { Colors } from '@/constants/theme';
import { getPetById } from '@/data/pets';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Bell,
  BookOpen,
  ChevronLeft,
  FileText,
  Heart,
  Pill,
  Share2,
  SquarePen,
  Syringe,
  Trash2,
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ProfileSegment = 'overview' | 'health' | 'routine';

const QUICK_TEAL = '#0d9488';
const QUICK_PURPLE = '#9333ea';

export default function PetProfileScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const petId = Array.isArray(id) ? id[0] : id;
  const pet = petId ? getPetById(petId) : undefined;
  const [segment, setSegment] = useState<ProfileSegment>('overview');

  const goBack = () => router.back();

  const onEdit = () => {
    Alert.alert('Editar', 'Funcionalidade em breve.');
  };

  const onDelete = () => {
    Alert.alert(
      'Excluir pet',
      'Tem certeza? Esta ação não pode ser desfeita.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => Alert.alert('Em breve', 'Exclusão ainda não está disponível.'),
        },
      ],
    );
  };

  if (!pet) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.missingWrap}>
          <Text style={styles.missingTitle}>Pet não encontrado</Text>
          <Pressable
            style={styles.missingButton}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <Text style={styles.missingButtonText}>Voltar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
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
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>4</Text>
            </View>
          </Pressable>
        </View>

        <LinearGradient
          colors={[Colors.orangeMedium, Colors.pinkMedium, Colors.blueMedium]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.heroToolbar}>
            <Pressable
              style={styles.heroIconBtn}
              onPress={goBack}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
            >
              <ChevronLeft size={28} color="#fff" strokeWidth={2.5} />
            </Pressable>
            <View style={styles.heroToolbarRight}>
              <Pressable
                style={styles.heroIconBtn}
                onPress={onEdit}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Editar pet"
              >
                <SquarePen size={22} color="#fff" strokeWidth={2} />
              </Pressable>
              <Pressable
                style={styles.heroIconBtn}
                onPress={onDelete}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel="Excluir pet"
              >
                <Trash2 size={22} color="#fff" strokeWidth={2} />
              </Pressable>
            </View>
          </View>

          <View style={styles.heroBody}>
            <Image
              source={pet.image}
              style={styles.heroPhoto}
              contentFit="cover"
            />
            <View style={styles.heroInfo}>
              <Text style={styles.heroName}>{pet.name}</Text>
              <Text style={styles.heroSub}>{pet.breedAge}</Text>
              <Text style={styles.heroDetail}>{pet.weightLabel}</Text>
              <Text style={styles.heroDetail}>
                Microchip: {pet.microchip}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView
          horizontal
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickRow}
        >
          <Pressable
            style={styles.quickCard}
            onPress={() => router.push('/vaccines')}
          >
            <View style={styles.quickIconWrap}>
              <Syringe size={22} color={Colors.blueMedium} strokeWidth={2} />
            </View>
            <Text style={styles.quickLabel}>Vacinas</Text>
            <View style={[styles.quickBadge, styles.quickBadgeBlue]}>
              <Text style={styles.quickBadgeText}>{pet.vaccineCount}</Text>
            </View>
          </Pressable>
          <Pressable
            style={styles.quickCard}
            onPress={() =>
              Alert.alert('Remédios', 'Lista de medicamentos em breve.')
            }
          >
            <View style={styles.quickIconWrap}>
              <Pill size={22} color={Colors.pinkMedium} strokeWidth={2} />
            </View>
            <Text style={styles.quickLabel}>Remédios</Text>
            {pet.medicineCount > 0 ? (
              <View style={[styles.quickBadge, styles.quickBadgePink]}>
                <Text style={styles.quickBadgeText}>{pet.medicineCount}</Text>
              </View>
            ) : null}
          </Pressable>
          <Pressable
            style={styles.quickCard}
            onPress={() =>
              Alert.alert('Histórico', 'Histórico clínico em breve.')
            }
          >
            <View style={styles.quickIconWrap}>
              <FileText size={22} color={QUICK_TEAL} strokeWidth={2} />
            </View>
            <Text style={styles.quickLabel}>Histórico</Text>
          </Pressable>
          <Pressable
            style={styles.quickCard}
            onPress={() =>
              router.push({
                pathname: '/tutor/pet-diary',
                params: { id: pet.id },
              })
            }
          >
            <View style={styles.quickIconWrap}>
              <BookOpen size={22} color={QUICK_PURPLE} strokeWidth={2} />
            </View>
            <Text style={styles.quickLabel}>Diário</Text>
          </Pressable>
        </ScrollView>

        <View style={styles.segmentBar}>
          {(
            [
              { key: 'overview' as const, label: 'Visão Geral' },
              { key: 'health' as const, label: 'Saúde' },
              { key: 'routine' as const, label: 'Rotina' },
            ] as const
          ).map(({ key, label }) => (
            <Pressable
              key={key}
              style={[
                styles.segmentBtn,
                segment === key && styles.segmentBtnActive,
              ]}
              onPress={() => setSegment(key)}
            >
              <Text
                style={[
                  styles.segmentText,
                  segment === key && styles.segmentTextActive,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          ))}
        </View>

        {segment === 'overview' ? (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>Informações Gerais</Text>
              <View style={styles.kvRow}>
                <Text style={styles.kvLabel}>Espécie</Text>
                <Text style={styles.kvValue}>{pet.species}</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kvLabel}>Raça</Text>
                <Text style={styles.kvValue}>{pet.breed}</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kvLabel}>Idade</Text>
                <Text style={styles.kvValue}>{pet.ageLabel}</Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kvLabel}>Peso Atual</Text>
                <Text style={styles.kvValue}>
                  {pet.weightLabel.replace(/^Peso:\s*/i, '')}
                </Text>
              </View>
              <View style={styles.kvRow}>
                <Text style={styles.kvLabel}>Microchip</Text>
                <Text style={[styles.kvValue, styles.kvMono]}>
                  {pet.microchip}
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.cardTitle}>Veterinário Responsável</Text>
              <Text style={styles.vetName}>{pet.vetName}</Text>
            </View>

            <Pressable
              style={styles.shareProfileButton}
              onPress={() =>
                router.push({
                  pathname: '/share-profile',
                  params: { petId: pet.id },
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

        {segment === 'health' ? (
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Saúde</Text>
            <Text style={styles.placeholderText}>{pet.healthNote}</Text>
          </View>
        ) : null}

        {segment === 'routine' ? (
          <View style={styles.infoCard}>
            <Text style={styles.cardTitle}>Rotina</Text>
            <Text style={styles.placeholderText}>{pet.routineNote}</Text>
          </View>
        ) : null}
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
    paddingBottom: 32,
  },
  missingWrap: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 16,
  },
  missingButton: {
    backgroundColor: Colors.blueMedium,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  missingButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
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
  headerBadge: {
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
  headerBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  hero: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  heroToolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  heroToolbarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroIconBtn: {
    padding: 6,
  },
  heroBody: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  heroPhoto: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  heroInfo: {
    flex: 1,
    gap: 4,
  },
  heroName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
  },
  heroSub: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 14,
    fontWeight: '600',
  },
  heroDetail: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
    lineHeight: 18,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 4,
    marginBottom: 20,
  },
  quickCard: {
    width: 86,
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  quickIconWrap: {
    marginBottom: 6,
  },
  quickLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
    textAlign: 'center',
  },
  quickBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  quickBadgeBlue: {
    backgroundColor: Colors.blueMedium,
  },
  quickBadgePink: {
    backgroundColor: Colors.pinkMedium,
  },
  quickBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  segmentBar: {
    flexDirection: 'row',
    backgroundColor: '#e5e7eb',
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
  },
  segmentBtnActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 2,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  segmentTextActive: {
    color: '#111',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 14,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12,
  },
  kvLabel: {
    fontSize: 14,
    color: '#6b7280',
    flexShrink: 0,
  },
  kvValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
    textAlign: 'right',
    flex: 1,
  },
  kvMono: {
    fontWeight: '500',
  },
  vetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  shareProfileButton: {
    marginTop: 6,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#2563EB',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  shareProfileButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  placeholderText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 22,
  },
});
