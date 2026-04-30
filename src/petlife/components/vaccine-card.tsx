import { View, Text, StyleSheet, TouchableOpacity, Pressable }   from "react-native";
import {Ionicons } from '@expo/vector-icons';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction, CardFooter } from '@/components/ui/card';
import { ShieldIcon } from '@/components/icons';
import { Spacing, Radius } from '@/constants/theme';

interface VaccineCardProps {
  data: any;
  onDelete: () => void;
}

export default function VaccineCard({ data, onDelete }: VaccineCardProps) {
  console.log("O que tem no data do Card?", data);
    return (

      
    <Card style={styles.cardMargin}>
        <CardHeader style={styles.headerRow}>
        <View style={styles.headerTexts}>
           <CardTitle>{data?.tipo  || 'Vacina sem nome'}</CardTitle>
           <CardDescription>Aplicada em {data?.data_aplicacao || 'Data não informada'}</CardDescription>
       </View>

           <CardAction>
       <View style={styles.actionsContainer}>
         
    <View style={styles.iconContainer}>
      <ShieldIcon size={22} color="#3B5BDB" />
    </View>
    
    
    
  </View>
</CardAction>
      </CardHeader>

<CardContent style={{ paddingTop: Spacing.sm }}>
        <View style={styles.nextDoseBox}>
          <View style={styles.nextDoseTexts}>
            <Text style={styles.nextDoseLabel}>Proxima dose</Text>
            <Text style={styles.nextDoseDate}>{data?.data_reforco || 'Não agendada'}</Text>
          </View>
        </View>

         {data?.observacao && (
      <Text style={{ marginTop: 12, fontSize: 13, color: '#718096' }}>
       <Text style={{ fontWeight: 'bold' }}>Obs: </Text>
        {data.observacao}
       </Text>
           )}
      </CardContent>

      <CardFooter 
  style={{ 
    paddingTop: Spacing.sm, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  }}
>
  <View>
    <CardDescription>1 Dose - Aplicada</CardDescription>
  </View>

  {/* Trocamos para Pressable e colocamos um console.log para testar */}
  <Pressable 
    onPress={() => {
      console.log("CLICOU NA LIXEIRA DA VACINA:", data?.id);
      onDelete();
    }} 
    hitSlop={15}
    style={{ padding: 5, zIndex: 10 }} // O zIndex garante que ele fique por cima
  >
    <Ionicons name="trash-outline" size={24} color="#E53E3E" />
  </Pressable>
</CardFooter>

     
         

    </Card>
  );
}


const styles = StyleSheet.create({
  cardMargin: {
    marginBottom: Spacing.md, 
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
 headerTexts: {
    gap: 4, 
  },
  iconContainer: {
    backgroundColor: '#EEF2FF', 
    padding: 8,
    borderRadius: 50, 
  },
  nextDoseBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
    borderRadius: Radius.md, // Usando a sua variável global de borda
    borderWidth: 1,
    borderColor: '#FDDCBB',
    padding: 12,
    gap: 10,
  },
 nextDoseTexts: {
    flexDirection: 'column',
  },
nextDoseLabel: {
    fontSize: 12,
    color: '#888888',
  },
  nextDoseDate: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E07B39',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, 
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    width: '100%',
  },
  observationText: {
    marginTop: Spacing.md,
    fontSize: 13,
    color: '#718096',
    paddingHorizontal: 2,
  },
  observationLabel: {
    fontWeight: 'bold', 
  },
});