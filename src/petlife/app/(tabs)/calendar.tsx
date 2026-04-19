import React, { useState, useCallback, useContext } from 'react';
import { View, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip } from 'react-native-paper';
import { Calendar } from 'lucide-react-native';
import { useFocusEffect } from 'expo-router';
import CalendarioCard from '@/components/CalendarioCard';
import BotaoNovoEvento from '@/components/BotaoNovoEvento';
import { HomeHeader } from '@/components/home-header';
import { UserContext } from '@/contexts/userContext';
import { Colors, Spacing, Typography, Radius } from '@/constants/theme';
import { FontFamily } from '@/constants/theme';

const BASE_URL = 'http://10.0.2.2:3000';

type Pet = { id: string; nome: string; especie: string };

type Evento = {
  id: string;
  pet_id: string | null;
  servico: string;
  data_hora: string;
  recorrente: boolean;
  intervalo_dias: number | null;
};

const CalendarioScreen = () => {
  const { user } = useContext(UserContext);
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const buscarEventos = async () => {
        if (!user?.id) return;
        try {
          setLoading(true);

          // 1. busca os pets do usuário logado
          const petsRes = await fetch(`${BASE_URL}/pets?tutor_id=${user.id}`);
          const petsData: Pet[] = await petsRes.json();
          const petIds = petsData.map((p) => p.id);
          setPets(petsData);

          // 2. busca todos os eventos
          const eventosRes = await fetch(`${BASE_URL}/eventos_rotina`);
          const todosEventos: Evento[] = await eventosRes.json();

          // 3. filtra só os eventos dos pets do usuário
          const eventosFiltrados = todosEventos.filter(
            (e) => e.pet_id === null || petIds.includes(e.pet_id)
          );

          setEventos(eventosFiltrados);
        } catch {
          console.log('Erro ao buscar eventos');
        } finally {
          setLoading(false);
        }
      };
      buscarEventos();
    }, [user?.id])
  );

  // retorna o nome do pet pelo id
  const getNomePet = (petId: string | null) => {
    if (!petId) return '';
    const pet = pets.find((p) => p.id === petId);
    return pet ? pet.nome : '';
  };

  const formatarData = (dataHora: string) =>
    new Date(dataHora).toLocaleDateString('pt-BR');

  const formatarHora = (dataHora: string) =>
    new Date(dataHora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

const formatarRecorrencia = (evento: Evento) => {
  if (!evento.recorrente) return 'sem recorrência';
  if (evento.intervalo_dias === 1) return 'Diário';
  if (evento.intervalo_dias === 7) return 'Semanal';
  if (evento.intervalo_dias === 15) return 'Quinzenal';
  if (evento.intervalo_dias === 30) return 'Mensal';
  return `A cada ${evento.intervalo_dias} dias`;
};
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ paddingHorizontal: 20, paddingTop: 4 }}>
        <HomeHeader />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          <View style={styles.headerRow}>
            <Text style={styles.title}>Rotina</Text>
            <Chip
              icon={({ size, color }) => <Calendar size={size} color={color} />}
              mode="outlined"
              style={styles.calendarChip}
              textStyle={styles.calendarText}
            >
              Calendário
            </Chip>
          </View>

          <View style={styles.actionRow}>
            <BotaoNovoEvento />
          </View>

          <Text style={styles.sectionTitle}>Próximos Eventos</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 40 }} />
          ) : eventos.length === 0 ? (
            <Text style={styles.empty}>Nenhum evento cadastrado.</Text>
          ) : (
            eventos.map((evento) => (
              <CalendarioCard
                key={evento.id}
                titulo={evento.servico}
                pet={getNomePet(evento.pet_id)}
                data={formatarData(evento.data_hora)}
                hora={formatarHora(evento.data_hora)}
                tipo={formatarRecorrencia(evento)}              />
            ))
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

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
  headerRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 20, marginTop: 10,
  },
  actionRow: { marginBottom: 20 },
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
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#333', marginBottom: 15 },
  calendarChip: { backgroundColor: '#FFF', borderRadius: 12, borderColor: '#E0E0E0' },
  calendarText: { color: '#333', fontWeight: '500' },

});

export default CalendarioScreen;