import React from 'react';
import { View, Text, StyleSheet,TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, Spacing, Radius, Typography, Shadows, IconSize } from '@/constants/theme'; 
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export interface Medication {
  id: string;
  medicamento: string;      // Nome vindo do banco
  name?: string;           // Fallback para nomes antigos se houver
  dose: string;             // vindo do banco
  dosage?: string;          // Fallback
  frequencia_horas: string | number; // vindo do banco
  frequency?: string;       // Fallback
  type?: string;
  data_fim?: string | null; // vindo do banco
  endDate?: string;         // Fallback
}

interface Props {
  data: Medication;
  onEdit: () => void; // Avisando que o card agora recebe uma função de clique
}

export function MedicationCard({ data, onEdit }: Props) {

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

const colors = getTagColors(data.type ?? 'Ativo');
  return (
    <Card style={styles.cardContainer}>
      
      {/* Cabeçalho do Card: Agrupa o Título, o Badge e a Descrição (dosagem) */}
      <CardHeader>
        <View style={styles.headerRow}>
          <CardTitle style={styles.title}>{data.name}</CardTitle>
          
          <View style={styles.rightActions}>
            <View style={{ backgroundColor: colors.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 16, marginRight: 8 }}>
              <Text style={{ color: colors.text, fontSize: 12, fontWeight: 'bold' }}>
                {data.type || 'Ativo'}
              </Text>
            </View>

            {/* BOTÃO DE EDITAR (LÁPIS) */}
            <TouchableOpacity onPress={onEdit} hitSlop={15}>
              <Feather name="edit-2" size={18} color={Colors.info} />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* CardDescription já vem com a cor textMuted e o tamanho correto */}
        <CardDescription>
          {data.dose || data.dosage} • {data.frequencia_horas || data.frequency}
        </CardDescription>
      </CardHeader>

      {/* Rodapé do Card: Já vem com flexDirection='row' e gap configurados no Design System */}
      <CardFooter>
        <Feather name="clock" size={14} color={Colors.textMuted} />
        <Text style={{ marginLeft: 6, color: Colors.textMuted }}>
          {data.data_fim || data.endDate || 'Uso Contínuo'}
        </Text>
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
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});