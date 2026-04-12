import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,  
  ScrollView, 
  Switch,
  Pressable 
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context'; 
import { Feather } from '@expo/vector-icons';
import { useRouter, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Heart, Bell } from 'lucide-react-native';
import { Colors , Spacing, Radius, Typography, Shadows, IconSize} from '@/constants/theme';
import { FormInput } from '@/components/form-input'; 
import { Button } from '@/components/ui/button';

export default function AddTreatmentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [duration, setDuration] = useState('');
  const [startDate, setStartDate] = useState('dd/mm/aaaa');
  const [endDate, setEndDate] = useState('dd/mm/aaaa');
  const [isRecurrent, setIsRecurrent] = useState(false);

  const handleSave = () => {
    console.log("Salvando:", { name, dosage, frequency, duration, startDate, endDate, isRecurrent });
    router.back();
  };

  return (
    
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* === CABEÇALHO BRANCO (PET LIFE) === */}
      
      <View style={[styles.whiteHeader, { paddingTop: insets.top + Spacing.md }]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={IconSize.lg} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={IconSize.lg + 2} color={Colors.textMuted} strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>

      {/* === LINHA SEPARADORA === */}
      <View style={styles.separator} />
    
      {/* === TÍTULO DA TELA === */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={IconSize.xl} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Medicamento</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.formContainer} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.inputSpacing}>
          <FormInput 
            label="Nome do Medicamento" 
            placeholder="Ex: Antibiótico" 
            value={name} 
            onChangeText={setName} 
          />
        </View>

       <View style={styles.inputSpacing}>
          <FormInput 
            label="Dosagem" 
            placeholder="Ex: 500mg" 
            value={dosage} 
            onChangeText={setDosage} 
          />
        </View>

        <View style={styles.inputSpacing}>
          <FormInput 
            label="Frequência" 
            placeholder="Ex: 12/12h" 
            value={frequency} 
            onChangeText={setFrequency} 
          />
        </View>

        <View style={styles.inputSpacing}>
          <FormInput 
            label="Duração" 
            placeholder="Ex: 10 dias" 
            value={duration} 
            onChangeText={setDuration} 
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.flex1, { marginRight: Spacing.md }]}>
            <Text style={styles.label}>Data de Início</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={styles.dateText}>{startDate}</Text>
              <Feather name="calendar" size={IconSize.md} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={styles.flex1}>
            <Text style={styles.label}>Data de Término</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={styles.dateText}>{endDate}</Text>
              <Feather name="calendar" size={IconSize.md} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.toggleGroup}>
          <View style={styles.toggleTextCol}>
            <Text style={styles.labelToggle}>Medicamento Recorrente</Text>
            <Text style={styles.toggleSubtitle}>Ex: vermífugo, antipulgas</Text>
          </View>
          <Switch
            trackColor={{ false: Colors.borderStrong, true: Colors.pinkMedium }}
            thumbColor={Colors.white} 
            onValueChange={setIsRecurrent}
            value={isRecurrent}
          />
        </View>

       <View style={styles.buttonGroup}>
          <View style={styles.flex1}>
            <Button 
              title="Cancelar" 
              variant="outline" 
              onPress={() => router.back()} 
            />
          </View>
          <View style={{ width: Spacing.md }} />
          <View style={styles.flex1}>
            <Button 
              title="Salvar" 
              variant="secondary" 
              onPress={handleSave} 
            />
          </View>
        </View>
      </ScrollView>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  whiteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.white,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoPet: {
    fontSize: Typography.xxl - 2,
    fontWeight: '700',
    color: Colors.orangeMedium,
  },
  logoLife: {
    fontSize: Typography.xxl - 2,
    fontWeight: '700',
    color: Colors.pinkMedium, 
  },
  bellWrap: {
    position: 'relative',
    padding: Spacing.xs,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: Radius.pill,
    backgroundColor: Colors.pinkMedium,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xs,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
  },
  header: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    paddingHorizontal: Spacing.xl, paddingTop: Spacing.md, paddingBottom: Spacing.lg 
  },
  backButton: { padding: Spacing.xs },
  headerTitle: { fontSize: Typography.xl, fontWeight: 'bold', color: Colors.black },
  placeholder: { width: 34 },
  formContainer: { flex: 1, backgroundColor: '#F7FAFC' }, // Fundo levemente cinza mantido
  scrollContent: { padding: Spacing.xl, paddingBottom: 60 },
  inputSpacing: { marginBottom: Spacing.lg },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.xl },
  flex1: { flex: 1 },
  label: { fontSize: Typography.sm, fontWeight: '600', color: Colors.black, marginBottom: Spacing.xs },
  dateInput: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    minHeight: 48, borderRadius: Radius.md, borderWidth: 1, 
    borderColor: Colors.borderStrong, backgroundColor: Colors.border, 
    paddingHorizontal: Spacing.lg 
  },
  dateText: { fontSize: Typography.md, color: Colors.black },
  toggleGroup: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    backgroundColor: Colors.white, borderRadius: Radius.lg, 
    padding: Spacing.xl, marginBottom: Spacing.xxxl, 
    ...Shadows.sm 
  },
  toggleTextCol: { flex: 1, marginRight: Spacing.lg },
  labelToggle: { fontSize: Typography.sm, fontWeight: '600', color: Colors.black },
  toggleSubtitle: { fontSize: Typography.xs, color: Colors.textMuted, marginTop: Spacing.xs },
  buttonGroup: { 
    flexDirection: 'row', justifyContent: 'space-between', 
    paddingBottom: Spacing.xl 
  },
});