import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import {
  ArrowLeft,
  Plus,
  FileText,
  Activity,
  Stethoscope,
  Hospital,
  Scissors,
}  from '@/lib/lucide';
import { HomeHeader } from '@/components/home-header';
import { Button } from '@/components/ui/button';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HistoryCard } from '@/components/cards/HistoryCard';
import { FontFamily } from '@/constants/theme'

type Pet = {
  id: string;
  name: string;
};

type Exam = {
  id: string;
  petId: string;
  type: string;
  date: string;
  notes?: string;
};

type ClinicalEvent = {
  id: string;
  petId: string;
  type: string;
  date: string;
  description?: string;
};

type UnifiedEvent = {
  id: string;
  type: string;
  title: string;
  date: string;
  description?: string;
  originalType: 'exam' | 'event';
};

export default function ClinicalHistoryScreen() {
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const router = useRouter();

  const pets: Pet[] = [{ id: String(petId), name: 'Mel' }];

  const exams: Exam[] = [
    {
      id: '1',
      petId: String(petId),
      type: 'Hemograma',
      date: '20/03/2026',
      notes: 'Exame dentro da normalidade',
    },
  ];

  const clinicalEvents: ClinicalEvent[] = [
    {
      id: '2',
      petId: String(petId),
      type: 'Consulta',
      date: '18/03/2026',
      description: 'Consulta de rotina para avaliação geral',
    },
    {
      id: '3',
      petId: String(petId),
      type: 'Cirurgia',
      date: '10/02/2026',
      description: 'Procedimento realizado sem intercorrências',
    },
  ];

  const pet = pets.find((p) => p.id === String(petId));
  const petExams = exams.filter((e) => e.petId === String(petId));
  const petEvents = clinicalEvents.filter((event) => event.petId === String(petId));

  const allEvents: UnifiedEvent[] = [
    ...petExams.map((exam) => ({
      id: exam.id,
      type: 'Exame',
      title: exam.type,
      date: exam.date,
      description: exam.notes,
      originalType: 'exam' as const,
    })),
    ...petEvents.map((event) => ({
      id: event.id,
      type: event.type,
      title: event.type,
      date: event.date,
      description: event.description,
      originalType: 'event' as const,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getEventMeta = (type: string) => {
    const lowerType = type.toLowerCase();

    if (lowerType === 'exame') {
      return {
        icon: <FileText size={20} color={Colors.greenMedium} />,
        accentColor: Colors.greenMedium,
      };
    }

    if (lowerType === 'consulta') {
      return {
        icon: <Stethoscope size={20} color={Colors.info} />,
        accentColor: Colors.info,
      };
    }

    if (lowerType === 'retorno') {
      return {
        icon: <Activity size={20} color={Colors.purpleMedium} />,
        accentColor: Colors.purpleMedium,
      };
    }

    if (lowerType === 'internação' || lowerType === 'internacao') {
      return {
        icon: <Hospital size={20} color={Colors.orangeMedium} />,
        accentColor: Colors.orangeMedium,
      };
    }

    if (lowerType === 'cirurgia') {
      return {
        icon: <Scissors size={20} color={Colors.danger} />,
        accentColor: Colors.danger,
      };
    }

    return {
      icon: <Activity size={20} color={Colors.textMuted} />,
      accentColor: Colors.textMuted,
    };
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.homeHeaderWrapper}>
          <HomeHeader notificationCount={4} />
        </View>

        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerTopRow}>
              <Button
                title=""
                onPress={() => router.back()}
                variant="ghost"
                size="sm"
                leftIcon={<ArrowLeft size={18} color={Colors.white} />}
                fullWidth={false}
              />

              <Button
                title="Adicionar"
                onPress={() =>
                  router.push({
                    pathname: '/shared/pets/[petId]/clinical-history/add-history',
                    params: { petId: String(petId) },
                  })
                }
                variant="whiteOutline"
                size="sm"
                leftIcon={<Plus size={16} color={Colors.greenMedium} />}
                fullWidth={false}
              />
            </View>

            <View style={styles.titleRow}>
              <FileText size={22} color={Colors.white} />
              <Text style={styles.title}>Histórico Clínico</Text>
            </View>
            <Text style={styles.subtitle}>{pet?.name ?? 'Pet'}</Text>
          </View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {allEvents.map((event) => {
              const meta = getEventMeta(event.type);

              return (
                <HistoryCard
                  key={`${event.originalType}-${event.id}`}
                  icon={meta.icon}
                  accentColor={meta.accentColor}
                  type={event.type}
                  title={event.title}
                  date={event.date}
                  description={event.description}
                />
              );
            })}
          </ScrollView>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  homeHeaderWrapper: {
    marginHorizontal: Spacing.lg,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  header: {
    backgroundColor: Colors.greenMedium,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },

  headerTopRow: {
    fontFamily: FontFamily.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },

  titleRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: Spacing.lg,
},

  title: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xxl,
    color: Colors.white,
  },

  subtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs,
    fontSize: Typography.sm,
    color: Colors.white,
    opacity: 0.88,
  },

  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },

});