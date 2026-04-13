import { View, Text, StyleSheet }   from "react-native";
import {Ionicons } from '@expo/vector-icons';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardAction, CardFooter } from '@/components/ui/card';
import { ShieldIcon } from '@/components/icons';
import { Spacing, Radius } from '@/constants/theme';

export default function VaccineCard() {
    return (

      
    <Card style={styles.cardMargin}>
        <CardHeader style={styles.headerRow}>
        <View style={styles.headerTexts}>
                 <CardTitle>V10</CardTitle>
                  <CardDescription>Aplicada em 29/08/2023</CardDescription>
                  </View>

             <CardAction>
          <View style={styles.iconContainer}>
            <ShieldIcon size={22} color="#3B5BDB" />
          </View>
        </CardAction>
      </CardHeader>

<CardContent style={{ paddingTop: Spacing.sm }}>
        <View style={styles.nextDoseBox}>
          <View style={styles.nextDoseTexts}>
            <Text style={styles.nextDoseLabel}>Proxima dose</Text>
            <Text style={styles.nextDoseDate}>2026-01-15</Text>
          </View>
        </View>
      </CardContent>

      <CardFooter style={{ paddingTop: Spacing.sm }}>
        <CardDescription>1 Dose - Aplicada</CardDescription>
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
});