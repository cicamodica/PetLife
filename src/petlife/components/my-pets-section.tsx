import { Colors } from '@/constants/theme';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus } from 'lucide-react-native';
import type { ImageSourcePropType } from 'react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export type MyPetItem = {
  id: string;
  name: string;
  breedAge: string;
  weightLabel: string;
  image: ImageSourcePropType;
};

const DEFAULT_PETS: MyPetItem[] = [
  {
    id: '1',
    name: 'Luna',
    breedAge: 'Golden Retriever • 3 anos',
    weightLabel: 'Peso: 28kg',
    image: require('../assets/images/pet-of-day.png'),
  },
  {
    id: '2',
    name: 'Mingau',
    breedAge: 'Persa • 2 anos',
    weightLabel: 'Peso: 4.5kg',
    image: require('../assets/images/pet-mingau.png'),
  },
];

type MyPetsSectionProps = Readonly<{
  pets?: MyPetItem[];
  onNewPet?: () => void;
  onPetPress?: (id: string) => void;
}>;

export function MyPetsSection({
  pets = DEFAULT_PETS,
  onNewPet,
  onPetPress,
}: MyPetsSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Meus Pets</Text>
        <LinearGradient
          colors={[Colors.orangeMedium, Colors.pinkMedium]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1.5, y: 2 }}
          locations={[0.01, 0.5]}
          style={styles.novoGradient}
        >
          <Pressable
            style={styles.novoButton}
            onPress={onNewPet ?? (() => {})}
            accessibilityRole="button"
            accessibilityLabel="Adicionar novo pet"
          >
            <Plus size={18} color="#fff" strokeWidth={2.5} />
            <Text style={styles.novoText}>Novo</Text>
          </Pressable>
        </LinearGradient>
      </View>

      {pets.map((pet) => (
        <View key={pet.id} style={styles.petRowCard} >
          <Pressable onPress={() => onPetPress?.(pet.id)}>
            <Image
              source={pet.image}
              style={styles.petThumb}
              contentFit="cover"
            />
            <View style={styles.petMeta}>            
              <Text style={styles.petRowName}>{pet.name}</Text>            
              <Text style={styles.petRowSub}>{pet.breedAge}</Text>
              <Text style={styles.petRowWeight}>{pet.weightLabel}</Text>            
            </View>
          </Pressable>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  novoGradient: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  novoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  novoText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  petRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  petThumb: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: '#f3f4f6',
    marginRight: 14,
  },
  petMeta: {
    flex: 1,
    justifyContent: 'center',
  },
  petRowName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  petRowSub: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 2,
  },
  petRowWeight: {
    fontSize: 13,
    color: '#9ca3af',
  },
});
