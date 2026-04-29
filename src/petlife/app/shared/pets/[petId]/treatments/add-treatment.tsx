import React, { useState, useContext, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,  
  ScrollView, 
  Switch,
  Pressable,
  Alert,
  TextInput,
  Platform,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context'; 
import { Feather } from '@expo/vector-icons';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Heart, Bell } from '@/lib/lucide';
import { Colors , Spacing, Radius, Typography, Shadows, IconSize} from '@/constants/theme';
import { FormInput } from '@/components/form-input'; 
import { Button } from '@/components/ui/button';
import { UserContext } from '@/contexts/userContext';
import { createTreatment, updateTreatment } from '@/lib/treatmentsApi';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AddTreatmentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { petId, treatmentId, initialData } = useLocalSearchParams<{ petId: string; treatmentId: string; initialData: string }>();
  const isEditing = !!treatmentId;
  const { user } = useContext(UserContext);
  
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [duration, setDuration] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isRecurrent, setIsRecurrent] = useState(false);

  const [showPicker, setShowPicker] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'start' | 'end'>('start');

  
  useEffect(() => {
    if (isEditing && initialData) {
      try{
      const data = JSON.parse(initialData);
      setName(data.medicamento || '');
      setDosage(data.dose || '');
      setFrequency(String(data.frequencia_horas || ''));
      // Formatar as datas de ISO para BR (YYYY-MM-DD -> DD/MM/AAAA)
      if (data.data_inicio) {
        const [ano, mes, dia] = data.data_inicio.split('-');
        setStartDate(`${dia}/${mes}/${ano}`);
      }
      if (data.data_fim) {
        const [ano, mes, dia] = data.data_fim.split('-');
        setEndDate(`${dia}/${mes}/${ano}`);
        setIsRecurrent(false);
      } else {
        setEndDate('');
        setIsRecurrent(true);
      }
    } catch (error) {
      console.log("Erro ao carregar dados iniciais:", error);
    }
  }
}, [isEditing, initialData]);
  
 const formatToIso = (dateBr: string): string => {
  const parts = dateBr.split('/');
  if (parts.length === 3) {
    const [dia, mes, ano] = parts;
    return `${ano}-${mes}-${dia}`; // formato ISO correto
  }
  throw new Error('Invalid date format');
};

  
  const openPicker = (target: 'start' | 'end') => {
    if (target === 'end' && isRecurrent) return; // Bloqueia se for contínuo
    setPickerTarget(target);
    setShowPicker(true);
  };

  // Captura a data escolhida no calendário
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') setShowPicker(false);

    if (selectedDate && event.type !== 'dismissed') {
      const dia = String(selectedDate.getDate()).padStart(2, '0');
      const mes = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const ano = selectedDate.getFullYear();
      const formatted = `${dia}/${mes}/${ano}`;

      if (pickerTarget === 'start') setStartDate(formatted);
      else setEndDate(formatted);
    } else if (Platform.OS === 'ios' && event.type === 'dismissed') {
      setShowPicker(false);
    }
  };

  const handleDateInput = (text: string, setDateFunction: (val: string) => void) => {
    
    const cleaned = text.replace(/\D/g, '');
    let formatted = cleaned;
    
    
    if (cleaned.length > 2) formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    if (cleaned.length > 4) formatted = `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}/${cleaned.slice(4, 8)}`;
    
    
    setDateFunction(formatted);
  };

  const handleSave = async () => {
    if (!name || !dosage || !startDate) {
      Alert.alert("Atenção", "Preencha pelo menos o Nome, Dosagem e Data de Início.");
      return;
    }

    try {
      
      const dataInicioFinal = formatToIso(startDate);
    const dataFimFinal = (!isRecurrent && endDate.length === 10) ? formatToIso(endDate) : null;

    const payload = {
      pet_id: String(petId),
      veterinario_id: user?.id || null,
      medicamento: name,
      dose: dosage,
      frequencia_horas: frequency ? Number(frequency) : null,
      data_inicio: dataInicioFinal,
      data_fim: dataFimFinal,
      ativo: true,
    };

     if (isEditing) {
      await updateTreatment(treatmentId, payload);
      Alert.alert("Sucesso", "Medicamento atualizado com sucesso!");
      } else {     
       await createTreatment(payload);
      Alert.alert("Sucesso", "Medicamento adicionado com sucesso!");
        }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o medicamento.');
    }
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
        <Text style={styles.headerTitle}>
             {isEditing ? 'Editar Medicamento' : 'Novo Medicamento'}
        </Text>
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
          {/* === DATA DE INÍCIO === */}
          <View style={[styles.flex1, { marginRight: Spacing.md }]}>
            <Text style={styles.label}>Data de Início</Text>
            <View style={styles.dateInput}>
              <TextInput 
                style={[styles.dateTextInput, { outlineStyle: 'none' } as any]}
                placeholder="DD/MM/AAAA"
                placeholderTextColor={Colors.textMuted}
                value={startDate}
                onChangeText={(t) => handleDateInput(t, setStartDate)}
                keyboardType="numeric"
                maxLength={10}
                selectTextOnFocus={true}
              />
              <TouchableOpacity onPress={() => openPicker('start')} hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                <Feather name="calendar" size={IconSize.md} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>
          </View>

          {/* === DATA DE TÉRMINO === */}
          <View style={styles.flex1}>
            <Text style={styles.label}>Data de Término</Text>
            <View style={[styles.dateInput, isRecurrent && { opacity: 0.5 }]}>
             <TextInput 
                style={[styles.dateTextInput, { outlineStyle: 'none' } as any]}
                placeholder="DD/MM/AAAA"
                placeholderTextColor={Colors.textMuted}
                value={endDate}
                onChangeText={(t) => handleDateInput(t, setEndDate)}
                keyboardType="numeric"
                maxLength={10}
                editable={!isRecurrent}
                selectTextOnFocus={true} 
              />
              <TouchableOpacity 
                onPress={() => openPicker('end')} 
                disabled={isRecurrent}
                hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
              >
                <Feather name="calendar" size={IconSize.md} color={Colors.textMuted} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {showPicker && Platform.OS !== 'web' && (
          <View style={{ backgroundColor: 'white', borderRadius: 10, padding: 10, marginBottom: 20 }}>
            <DateTimePicker
              value={new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'inline' : 'default'}
              onChange={handleDateChange}
              themeVariant="light"
              textColor="#000000"
            />
            
            {/* Botão de confirmar exclusivo para o iOS fechar o calendário */}
            {Platform.OS === 'ios' && (
              <TouchableOpacity 
                onPress={() => setShowPicker(false)}
                style={{ 
                  marginTop: 10, 
                  alignItems: 'center', 
                  paddingVertical: 12, 
                  backgroundColor: Colors.border, 
                  borderRadius: Radius.md 
                }}
              >
                <Text style={{ color: Colors.black, fontWeight: 'bold', fontSize: Typography.md }}>
                  Confirmar Data
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
       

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
    borderColor: Colors.borderStrong, 
    backgroundColor: Colors.border, 
    paddingHorizontal: Spacing.lg 
  },
  dateTextInput: { 
    flex: 1, 
    fontSize: Typography.md, 
    color: Colors.black, 
    paddingVertical: 12,
    backgroundColor: 'transparent', 
  },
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