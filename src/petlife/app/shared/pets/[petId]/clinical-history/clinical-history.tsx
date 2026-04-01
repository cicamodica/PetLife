import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import {
  ArrowLeft,
  Plus,
  FileText,
  Activity,
  Stethoscope,
  Hospital,
  Scissors,
} from 'lucide-react-native';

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

  const pets: Pet[] = [
    { id: String(petId), name: 'Mel' },
  ];

  const exams: Exam[] = [
    {
      id: '1',
      petId: String(petId),
      type: 'Hemograma',
      date: '2026-03-20',
      notes: 'Exame dentro da normalidade',
    },
  ];

  const clinicalEvents: ClinicalEvent[] = [
    {
      id: '2',
      petId: String(petId),
      type: 'consulta',
      date: '2026-03-18',
      description: 'Consulta de rotina para avaliação geral',
    },
    {
      id: '3',
      petId: String(petId),
      type: 'cirurgia',
      date: '2026-02-10',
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

  const getEventIcon = (type: string) => {
    const lowerType = type.toLowerCase();

    if (lowerType === 'exame') return <FileText size={20} color="#0f766e" />;
    if (lowerType === 'consulta') return <Stethoscope size={20} color="#2563eb" />;
    if (lowerType === 'retorno') return <Activity size={20} color="#7c3aed" />;
    if (lowerType === 'internação' || lowerType === 'internacao') return <Hospital size={20} color="#ea580c" />;
    if (lowerType === 'cirurgia') return <Scissors size={20} color="#dc2626" />;

    return <Activity size={20} color="#4b5563" />;
  };

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#fff" />
        </Pressable>

        <Text style={styles.title}>Histórico Clínico</Text>
        <Text style={styles.subtitle}>{pet?.name ?? 'Pet'}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={styles.addButton}
          onPress={() =>
          router.push({
            pathname: '/shared/pets/[petId]/clinical-history/add-history',
            params: { petId: String(petId) },
          })
  }
        >
          <Plus size={18} color="#fff" />
          <Text style={styles.addButtonText}>Adicionar</Text>
        </Pressable>

        {allEvents.map((event) => (
          <View key={`${event.originalType}-${event.id}`} style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.iconBox}>{getEventIcon(event.type)}</View>
              <View style={{ flex: 1 }}>
                <Text style={styles.eventType}>{event.type}</Text>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDate}>{event.date}</Text>
                {!!event.description && (
                  <Text style={styles.eventDescription}>{event.description}</Text>
                )}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { paddingTop: 56, paddingHorizontal: 16, paddingBottom: 20, backgroundColor: '#0d9488' },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: 12,
  },
  title: { fontSize: 24, fontWeight: '700', color: '#fff' },
  subtitle: { fontSize: 14, color: '#ccfbf1', marginTop: 4 },
  content: { padding: 16 },
  addButton: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#0d9488',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  addButtonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  cardRow: { flexDirection: 'row', gap: 12 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventType: { fontSize: 12, fontWeight: '600', color: '#0f766e', marginBottom: 4 },
  eventTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  eventDate: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  eventDescription: { fontSize: 14, color: '#374151', marginTop: 8, lineHeight: 20 },
});