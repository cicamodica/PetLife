import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { Chip } from 'react-native-paper';
import { Calendar } from 'lucide-react-native';
import CalendarioCard from '@/components/CalendarioCard';
import BotaoNovoEvento from '@/components/BotaoNovoEvento';

const CalendarioScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* HEADER: Título e Botão Estilo Pílula */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Calendário</Text>
            <Chip
              icon={({ size, color }) => <Calendar size={size} color={color} />}
              mode="outlined"
              style={styles.calendarChip}
              textStyle={styles.calendarText}
            >
              Calendário
            </Chip>
          </View>

          {/* AÇÃO PRINCIPAL */}
          <View style={styles.actionRow}>
             <BotaoNovoEvento />
          </View>

          <Text style={styles.sectionTitle}>Próximos Eventos</Text>

          {/* LISTAGEM DE CARDS */}
          <CalendarioCard
            titulo="Banho e Tosa"
            pet="Luna"
            data="2026-02-22"
            hora="14:00"
            tipo="mensal"
          />
          <CalendarioCard
            titulo="Escovação"
            pet="Mingau"
            data="2026-02-20"
            hora="19:00"
            tipo="semanal"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  actionRow: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  calendarChip: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderColor: '#E0E0E0',
  },
  calendarText: {
    color: '#333',
    fontWeight: '500',
  },
});

export default CalendarioScreen;