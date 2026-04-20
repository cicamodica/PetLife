import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Shadows, IconSize } from '@/constants/theme'; 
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

interface Props {
  data: Medication;
}

export function MedicationCard({ data }: Props) {

  // Escolhe as cores dependendo da tag
  const getTagColors = (status: string) => {
    switch (status) {
      case 'A iniciar':
        return { bg: '#E8F5E9', text: '#2E7D32' }; 
      case 'Encerrado':
        return { bg: '#FFEBEE', text: '#C62828' }; 
      default:
        return { bg: '#E3F2FD', text: '#1565C0' }; 
    }
  };

  const colors = getTagColors(data.type);
  return (
    <Card style={styles.cardContainer}>
      
      {/* Cabeçalho do Card: Agrupa o Título, o Badge e a Descrição (dosagem) */}
      <CardHeader>
        <View style={styles.headerRow}>
          <CardTitle style={styles.title}>{data.name}</CardTitle>
          
          {/* Variante 'info' que  herda a cor azul padrão do tema */}
          <View style={{ backgroundColor: colors.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16 }}>
           <Text style={{ color: colors.text, fontSize: 12, fontWeight: 'bold' }}>
                 {data.type}
           </Text>
         </View>
        </View>
        
        {/* CardDescription já vem com a cor textMuted e o tamanho correto */}
        <CardDescription>
          {data.dosage} • {data.frequency}
        </CardDescription>
      </CardHeader>

      {/* Rodapé do Card: Já vem com flexDirection='row' e gap configurados no Design System */}
      <CardFooter>
        <Feather name="clock" size={14} color={Colors.textMuted} />
        <Text>{data.endDate}</Text>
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