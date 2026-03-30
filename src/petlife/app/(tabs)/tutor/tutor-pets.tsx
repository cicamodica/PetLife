import { useRouter } from "expo-router";
import { Plus, Heart } from "lucide-react-native";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { Colors } from '@/constants/theme';

export default function TutorPets() {
  const router = useRouter();

  // Temporary hardcoded data
  const pets = [
    {
      id: '1',
      name: 'Luna',
      species: 'Cachorro',
      breed: 'Golden Retriever',
      age: '3 anos',
      weight: '28kg',
      microchip: '123456789',
      photo: require('../../../assets/images/pet-of-day.png'),
    },
    {
      id: '2',
      name: 'Mingau',
      species: 'Gato',
      breed: 'Persa',
      age: '2 anos',
      weight: '4.5kg',
      microchip: '987654321',
      photo: require('../../../assets/images/pet-mingau.png'),
    },
  ];

  if (pets.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <LinearGradient
            colors={['#fed7aa', '#fecaca']}
            style={styles.iconContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Heart size={48} color="#ea580c" />
          </LinearGradient>
          <View style={styles.emptyTextContainer}>
            <Text style={styles.emptyTitle}>Nenhum pet cadastrado</Text>
            <Text style={styles.emptySubtitle}>Adicione seu primeiro pet para começar</Text>
          </View>
          <Pressable onPress={() => router.push('/tutor/add-pet')} style={styles.addButton}>
            <LinearGradient
              colors={[Colors.orangeMedium, Colors.pinkMedium]}
              style={styles.addButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Plus size={20} color="white" />
              <Text style={styles.addButtonText}>Adicionar Pet</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Meus Pets</Text>
          <Pressable onPress={() => router.push('/tutor/add-pet')} style={styles.newButton}>
            <LinearGradient
              colors={[Colors.orangeMedium, Colors.pinkMedium]}
              style={styles.newButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Plus size={16} color="white" />
              <Text style={styles.newButtonText}>Novo</Text>
            </LinearGradient>
          </Pressable>
        </View>

        <View style={styles.petsContainer}>
          {pets.map((pet) => (
            <Pressable key={pet.id} onPress={() => router.push(`/tutor/pet-diary?id=${pet.id}`)} style={styles.petCard}>
              <Image source={pet.photo} style={styles.petImage} contentFit="cover" />
              <View style={styles.petInfo}>
                <View style={styles.petHeader}>
                  <Text style={styles.petName}>{pet.name}</Text>
                  <View style={styles.speciesBadge}>
                    <Text style={styles.speciesText}>{pet.species}</Text>
                  </View>
                </View>
                <View style={styles.petDetails}>
                  <Text style={styles.petDetail}>{pet.breed} • {pet.age}</Text>
                  <Text style={styles.petDetail}>Peso: {pet.weight}</Text>
                  <Text style={styles.petMicrochip}>Microchip: {pet.microchip}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTextContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111',
  },
  newButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  newButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  newButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  petsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  petCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  petImage: {
    width: 80,
    height: 80,
    borderRadius: 16,
    marginRight: 16,
  },
  petInfo: {
    flex: 1,
  },
  petHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111',
    marginRight: 8,
  },
  speciesBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  speciesText: {
    color: '#1d4ed8',
    fontSize: 12,
    fontWeight: '600',
  },
  petDetails: {
    gap: 4,
  },
  petDetail: {
    fontSize: 14,
    color: '#6b7280',
  },
  petMicrochip: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
