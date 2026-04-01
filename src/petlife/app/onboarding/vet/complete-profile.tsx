import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { FormInput } from '../../../components/form-input';
import { HomeHeader } from '../../../components/home-header';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileVetScreen() {
  const router = useRouter();

  return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.container}>
          <StatusBar style="dark" />
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
              <HomeHeader notificationCount={4} />
                <Text style={styles.headerTitle}>Complete seu Perfil</Text>
                  <View style={styles.alertCard}>
                    <Text style={styles.alertText}>
                      Complete seus dados obrigatórios para começar a usar o Pet Life
                    </Text>
                  </View>

                  <View style={styles.photoContainer}>
                    <TouchableOpacity style={styles.photoCircle}>
                      <Feather name="camera" size={32} color="#A0AEC0" />
                        <View style={styles.cameraBadge}>
                          <Feather name="camera" size={14} color="#FFF" />
                        </View>
                    </TouchableOpacity>
                      <Text style={styles.photoLabel}>Foto *</Text>
                  </View>

                  <FormInput label="Nome Completo" placeholder="Ex: Mariana Gressi" />
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Data de Nascimento *</Text>
                    <TouchableOpacity style={styles.dateInput}>
                      <Text style={styles.datePlaceholder}>dd/mm/aaaa</Text>
                      <Feather name="calendar" size={18} color="#4A5568" />
                    </TouchableOpacity>
                  </View>

                  <FormInput label="CRMV" placeholder="SP-12345" />

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Comprovação CRMV *</Text>
                    <TouchableOpacity style={styles.uploadBox}>
                      <Feather name="upload" size={24} color="#64748B" style={styles.uploadIcon} />
                      <Text style={styles.uploadText}>Fazer upload do documento</Text>
                    </TouchableOpacity>
                  </View>

                  <FormInput label="CNPJ (opcional)" placeholder="00.000.000/0000-00" keyboardType="numeric" />
                  <FormInput label="Endereço de Trabalho" placeholder="Rua, número, bairro, cidade, estado" />

                  <TouchableOpacity style={styles.button} onPress={() => router.push('/vet' as any)}>
                    <Text style={styles.buttonText}>Começar a Usar</Text>
                  </TouchableOpacity>
          </ScrollView>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  container: { flex: 1, backgroundColor: '#FFF' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1A202C', marginBottom: 15 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
  alertCard: {
    backgroundColor: '#EFF6FF',
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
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
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#EDF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#2563EB',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  photoLabel: { marginTop: 8, color: '#4A5568', fontSize: 12 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#4A5568', marginBottom: 8 },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F7FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  datePlaceholder: { color: '#1A202C', fontSize: 16 },
  uploadBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: { marginBottom: 8 },
  uploadText: { color: '#334155', fontSize: 14, fontWeight: '500' },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20,
    elevation: 4,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});
