import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ImageSourcePropType,
} from 'react-native';
import { Search } from '@/lib/lucide';
import { HomeHeader } from '@/components/home-header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VetCard } from '@/components/cards/VetCard';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { FontFamily } from '@/constants/theme'

type Veterinarian = {
  id: string;
  name: string;
  clinic: string;
  distance: string;
  photo?: ImageSourcePropType;
  hasAccess: boolean;
};

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [veterinarians, setVeterinarians] = useState<Veterinarian[]>([
    {
      id: '1',
      name: 'Dra. Ana Souza',
      clinic: 'Clínica Vida Pet',
      distance: '1,2 km',
      photo:
        require('../../assets/images/profile-photo-1.jpg'),
      hasAccess: false,
    },
    {
      id: '2',
      name: 'Dr. Carlos Mendes',
      clinic: 'Hospital Veterinário',
      distance: '2,8 km',
      photo:
        require('../../assets/images/profile-photo.jpg'),
      hasAccess: false,
    },
    {
      id: '3',
      name: 'Dra. Juliana Lima',
      clinic: 'Pet Care Clinic',
      distance: '4,1 km',
      photo:
        require('../../assets/images/profile-photo-2.jpg'),
      hasAccess: false,
    },
    {
      id: '4',
      name: 'Dr. Ricardo Alves',
      clinic: 'Centro Médico Animal',
      distance: '5,3 km',
      photo:
        require('../../assets/images/profile-photo-3.jpg'),
      hasAccess: false,
    },
  ]);

  const filteredVets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return veterinarians;

    return veterinarians.filter(
      (vet) =>
        vet.name.toLowerCase().includes(query) ||
        vet.clinic.toLowerCase().includes(query)
    );
  }, [searchQuery, veterinarians]);

  const handleToggleAccess = (vetId: string) => {
    setVeterinarians((current) =>
      current.map((vet) =>
        vet.id === vetId ? { ...vet, hasAccess: !vet.hasAccess } : vet
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader notificationCount={4} />

        
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Buscar Veterinários</Text>
            <Text style={styles.subtitle}>
              Encontre veterinários próximos e compartilhe o perfil dos seus pets
            </Text>
          </View>
            
          <View style={styles.searchWrapper}>
            <Search size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Buscar por nome ou clínica..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
          </View>

          <View>
            <Text style={styles.resultsTitle}>
              {filteredVets.length} veterinários encontrados
            </Text>

            {filteredVets.length > 0 ? (
              <View>
                {filteredVets.map((vet) => (
                  <VetCard
                    key={vet.id}
                    name={vet.name}
                    clinic={vet.clinic}
                    distance={vet.distance}
                    avatar={vet.photo ?? require('../../assets/images/profile-photo.jpg')}
                    hasAccess={vet.hasAccess}
                    onActionPress={() => handleToggleAccess(vet.id)}
                  />
                ))}
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Search size={56} color="#D1D5DB" />
                <Text style={styles.emptyTitle}>Nenhum veterinário encontrado</Text>
                <Text style={styles.emptySubtitle}>
                  Tente buscar com outros termos
                </Text>
              </View>
            )}
          </View>
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  container: {
    paddingTop: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xxl,
    marginHorizontal: Spacing.xl,
  },
  title: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xxl,
    color: Colors.light.text,
  },
  subtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs + 2,
    fontSize: Typography.sm,
    lineHeight: 20,
    color: Colors.textMuted,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 14,
  },
  searchWrapper: {
     position: 'relative',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
    marginHorizontal: Spacing.xl,
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    zIndex: 1,
  },
  searchInput: {
    fontFamily: FontFamily.secondary,
    height: 52,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.xl,
    paddingLeft: 44,
    paddingRight: 14,
    fontSize: 15,
    color: Colors.light.text,
  },
  resultsTitle: {
    fontFamily: FontFamily.primary,
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.xl,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    marginHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.md,
    fontSize: 15,
    color: Colors.textMuted,
  },
  emptySubtitle: {
    marginTop: Spacing.xs,
    fontSize: 13,
    color: Colors.textLight,
  },
});