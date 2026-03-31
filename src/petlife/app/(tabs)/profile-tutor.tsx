import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FormInput } from '../../components/form-input';
import { useRouter } from 'expo-router';

export default function ProfileTutorScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Cabeçalho com padding dinâmico */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.headerTitle}>Complete seu Perfil</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Card de Alerta Laranja */}
        <View style={styles.alertCard}>
          <Text style={styles.alertText}>
            Complete seus dados obrigatórios para começar a usar o Pet Life
          </Text>
        </View>

        {/* Seleção de Foto */}
        <View style={styles.photoContainer}>
          <TouchableOpacity style={styles.photoCircle}>
            <Feather name="camera" size={32} color="#A0AEC0" />
            <View style={styles.cameraBadge}>
              <Feather name="camera" size={14} color="#FFF" />
            </View>
          </TouchableOpacity>
          <Text style={styles.photoLabel}>Foto (opcional)</Text>
        </View>

        {/* Formulário usando nosso componente reutilizável */}
        <FormInput label="Nome Completo" placeholder="Ex: Mariana Gressi" />
        <FormInput label="CPF" placeholder="000.000.000-00" keyboardType="numeric" />
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data de Nascimento *</Text>
          <TouchableOpacity style={styles.dateInput}>
            <Text style={styles.datePlaceholder}>dd/mm/aaaa</Text>
            <Feather name="calendar" size={18} color="#4A5568" />
          </TouchableOpacity>
        </View>

        <FormInput label="E-mail" placeholder="Mary@gmail.com" keyboardType="email-address" />
        <FormInput label="Telefone" placeholder="(00) 00000-0000" keyboardType="phone-pad" />
        <FormInput label="Endereço" placeholder="Rua, número, bairro, cidade, estado" />

        {/* Botão Começar a Usar */}
        <TouchableOpacity style={styles.button}
        onPress={() => router.push('/(tabs)' as any)}>
          <Text style={styles.buttonText}>Começar a Usar</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { paddingHorizontal: 20, paddingBottom: 15, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A202C' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  
  alertCard: { 
    backgroundColor: '#FFF5F0', 
    borderLeftWidth: 4, 
    borderLeftColor: '#F6AD55', 
    padding: 16, 
    borderRadius: 8,
    marginBottom: 24,
    marginTop: 10
  },
  alertText: { color: '#C05621', fontSize: 14, lineHeight: 20 },

  photoContainer: { alignItems: 'center', marginBottom: 30 },
  photoCircle: { 
    width: 120, height: 120, borderRadius: 60, backgroundColor: '#EDF2F7',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
    borderWidth: 1, borderColor: '#E2E8F0'
  },
  cameraBadge: {
    position: 'absolute', bottom: 5, right: 5,
    backgroundColor: '#FF6B00', width: 32, height: 32, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF'
  },
  photoLabel: { marginTop: 8, color: '#718096', fontSize: 12 },

  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#4A5568', marginBottom: 8 },
  dateInput: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#F7FAFC', borderWidth: 1, borderColor: '#E2E8F0',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14 
  },
  datePlaceholder: { color: '#A0AEC0', fontSize: 16 },

  button: { 
    backgroundColor: '#E5006D', borderRadius: 12, paddingVertical: 18, 
    alignItems: 'center', marginTop: 20, elevation: 4,
    shadowColor: '#E5006D', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 6
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});