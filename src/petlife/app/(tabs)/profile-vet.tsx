import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


import { FormInput } from '../../components/form-input';

export default function ProfileVetScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Cabeçalho */}
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.headerTitle}>Complete seu Perfil</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Card de Alerta AZUL */}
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
          <Text style={styles.photoLabel}>Foto *</Text>
        </View>

        {/* Formulário reutilizando o FormInput */}
        <FormInput label="Nome Completo" placeholder="Ex: Mariana Gressi" />
        
        {/* Input de Data (Customizado com Ícone) */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Data de Nascimento *</Text>
          <TouchableOpacity style={styles.dateInput}>
            <Text style={styles.datePlaceholder}>dd/mm/aaaa</Text>
            <Feather name="calendar" size={18} color="#4A5568" />
          </TouchableOpacity>
        </View>

        <FormInput label="CRMV" placeholder="SP-12345" />

        {/* Caixinha de Upload Tracejada */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Comprovação CRMV *</Text>
          <TouchableOpacity style={styles.uploadBox}>
            <Feather name="upload" size={24} color="#64748B" style={styles.uploadIcon} />
            <Text style={styles.uploadText}>Fazer upload do documento</Text>
          </TouchableOpacity>
        </View>

        <FormInput label="CNPJ (opcional)" placeholder="00.000.000/0000-00" keyboardType="numeric" />
        <FormInput label="Endereço de Trabalho" placeholder="Rua, número, bairro, cidade, estado" />

        {/* Botão Azul */}
        <TouchableOpacity style={styles.button}>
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
  
  // Estilos do Alerta Azul
  alertCard: { 
    backgroundColor: '#EFF6FF', // Azul bem clarinho
    borderLeftWidth: 4, 
    borderLeftColor: '#3B82F6', // Azul forte
    padding: 16, 
    borderRadius: 8,
    marginBottom: 24,
    marginTop: 10,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  alertText: { color: '#1D4ED8', fontSize: 14, lineHeight: 20 },

  photoContainer: { alignItems: 'center', marginBottom: 30 },
  photoCircle: { 
    width: 120, height: 120, borderRadius: 60, backgroundColor: '#EDF2F7',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
    borderWidth: 1, borderColor: '#E2E8F0'
  },
  cameraBadge: {
    position: 'absolute', bottom: 5, right: 5,
    backgroundColor: '#2563EB', // Azul do botão
    width: 32, height: 32, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFF'
  },
  photoLabel: { marginTop: 8, color: '#4A5568', fontSize: 12 },

  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#4A5568', marginBottom: 8 },
  
  dateInput: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#F7FAFC', borderWidth: 1, borderColor: '#E2E8F0',
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14 
  },
  datePlaceholder: { color: '#1A202C', fontSize: 16 },

  // Estilos da caixa de Upload
  uploadBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed', // Faz a borda ficar tracejada
    borderRadius: 12,
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: { marginBottom: 8 },
  uploadText: { color: '#334155', fontSize: 14, fontWeight: '500' },

  // Botão Azul
  button: { 
    backgroundColor: '#2563EB', // Azul vibrante do modelo
    borderRadius: 12, paddingVertical: 18, 
    alignItems: 'center', marginTop: 20, elevation: 4,
    shadowColor: '#2563EB', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 6
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});