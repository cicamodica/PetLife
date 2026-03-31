import { useRouter } from "expo-router";
import { Plus, Heart } from "lucide-react-native";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme';
import { PatientCard } from '@/components/patient-card';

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
            <PatientCard
              key={pet.id}
              name={pet.name}
              species={pet.species}
              breed={pet.breed}
              age={pet.age}
              weight={pet.weight}
              tutor="Maria Silva"
              image={pet.photo}
              onPress={() => router.push(`/tutor/pet-diary?id=${pet.id}`)}
            />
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
});
