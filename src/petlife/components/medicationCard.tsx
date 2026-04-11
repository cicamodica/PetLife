import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Spacing, IconSize } from '@/constants/theme'; 
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  type: string;
  endDate: string;
}

export function MedicationCard({ data }: { data: Medication }) {
  return (
    <Card style={styles.cardContainer}>
      
      {/* Cabeçalho do Card: Agrupa o Título, o Badge e a Descrição (dosagem) */}
      <CardHeader>
        <View style={styles.headerRow}>
          <CardTitle style={styles.title}>{data.name}</CardTitle>
          
          {/* Variante 'info' que  herda a cor azul padrão do tema */}
          <Badge label={data.type} variant="info" />
        </View>
        
        {/* CardDescription já vem com a cor textMuted e o tamanho correto */}
        <CardDescription>
          {data.dosage} • {data.frequency}
        </CardDescription>
      </CardHeader>

      {/* Rodapé do Card: Já vem com flexDirection='row' e gap configurados no Design System */}
      <CardFooter>
        <Feather name="clock" size={14} color={Colors.textMuted} />
        <CardDescription>Até {data.endDate}</CardDescription>
      </CardFooter>

    </Card>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
     marginBottom: Spacing.lg,
    },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    marginRight: Spacing.md, 
  },
});