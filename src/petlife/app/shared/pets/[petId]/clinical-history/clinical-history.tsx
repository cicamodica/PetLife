import React, { useCallback, useState, useContext} from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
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
import {
  getClinicalHistoryByPet,
  getPetById,
} from '@/lib/clinicalHistoryApi';
import { UserContext } from '@/contexts/userContext';

type HistoryItem = {
  id: string;
  type: string;
  title: string;
  date: string;
  description?: string;
  originalType: 'event';
  perfilAutor: 'tutor' | 'veterinario' | 'desconhecido';
  usuarioId?: string;
};

export default function ClinicalHistoryScreen() {
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const { user } = useContext(UserContext);
  const router = useRouter();

  const [petName, setPetName] = useState('Pet');
  const [events, setEvents] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  

  useFocusEffect(
    useCallback(() => {
      async function loadData() {
        if (!petId) return;

        setLoading(true);

        try {
          const [petData, historyData] = await Promise.all([
            getPetById(String(petId)),
            getClinicalHistoryByPet(String(petId)),
          ]);

          setPetName(petData?.nome ?? 'Pet');

          const formatted = (historyData || [])
            .map((item: any) => {
              const tipoFormatado = formatType(item.tipo);
              const detalhe = extractField(item.descricao, 'Detalhe');

              return {
                id: String(item.id),
                type: tipoFormatado,
                title:
                  tipoFormatado === 'Exame'
                    ? detalhe || 'Exame'
                    : tipoFormatado === 'Cirurgia'
                      ? detalhe || 'Cirurgia'
                      : tipoFormatado,
                date: formatDate(item.data_evento),
                description: item.descricao || undefined,
                originalType: 'event' as const,
                perfilAutor: 
                  item.perfil_autor === 'tutor' || item.perfil_autor === 'veterinario'
                  ? item.perfil_autor
                  : 'desconhecido',
                usuarioId: item.usuario_id ? String(item.usuario_id) : undefined,
              };
            })
            .sort(
              (a: HistoryItem, b: HistoryItem) =>
                parseDateToTime(b.date) - parseDateToTime(a.date),
            );

          setEvents(formatted);
        } catch (error) {
        console.error('Erro ao carregar histórico clínico:', error);
        Alert.alert(
          'Erro',
          error instanceof Error ? error.message : 'Não foi possível carregar o histórico clínico.',
        );
      } finally {
        setLoading(false);
      }
    }

      loadData();
    }, [petId]),
  );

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

            <Text style={styles.subtitle}>{petName}</Text>
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color={Colors.greenMedium}
              style={{ marginTop: Spacing.xxl }}
            />
          ) : (
            <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
            >
              {events.length === 0 ? (
                <Text style={styles.emptyText}>
                  Nenhum evento clínico registrado ainda.
                </Text>
              ) : (
                events.map((event) => {
                  const meta = getEventMeta(event.type);

                  return (
                    <HistoryCard
                      key={`${event.originalType}-${event.id}`}
                      icon={meta.icon}
                      accentColor={meta.accentColor}
                      type={event.type}
                      date={event.date}
                      description={event.description}
                      authorLabel={getAuthorLabel(event.perfilAutor)}
                      canEditOrDelete={
                        !!user?.id &&
                        !!event.usuarioId &&
                        String(event.usuarioId) === String(user.id)
                      }
                      onRead={() => {
                        console.log('READ', event.id);
                      }}
                      onEdit={() => {
                        console.log('UPDATE', event.id);
                      }}
                      onDelete={() => {
                        console.log('DELETE', event.id);
                      }}
                    />
                  );
                })
              )}
            </ScrollView>
          )}
        </View>
      </SafeAreaView>
    </>
  );
}

function getAuthorLabel(perfilAutor: 'tutor' | 'veterinario' | 'desconhecido') {
  if (perfilAutor === 'tutor') return 'Tutor';
  if (perfilAutor === 'veterinario') return 'Veterinário';
  return 'Autor desconhecido';
  }

function formatType(tipo: string) {
  const value = String(tipo || '').trim().toLowerCase();

  if (value === 'consulta') return 'Consulta';
  if (value === 'exame') return 'Exame';
  if (value === 'retorno') return 'Retorno';
  if (value === 'internacao' || value === 'internação') return 'Internação';
  if (value === 'cirurgia') return 'Cirurgia';

  return tipo;
}

function extractField(text: string, label: string) {
  if (!text) return null;

  const regex = new RegExp(`^${label}:\\s*(.+)$`, 'mi');
  const match = text.match(regex);

  return match?.[1]?.trim() || null;
}

function formatDate(dateStr: string) {
  if (!dateStr) return '';

  const date = new Date(dateStr);

  if (Number.isNaN(date.getTime())) {
    return dateStr;
  }

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

function parseDateToTime(dateBr: string) {
  const parts = String(dateBr).split('/');

  if (parts.length !== 3) return 0;

  const [day, month, year] = parts;
  return new Date(`${year}-${month}-${day}T00:00:00`).getTime();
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

  emptyText: {
    fontFamily: FontFamily.secondary,
    color: Colors.textMuted,
    fontSize: Typography.sm,
  },

  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },

});