import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius, Typography, IconSize } from '@/constants/theme';
import { FormInput } from '../../../components/form-input'; 
import { HomeHeader } from '../../../components/home-header'; 
import { Button } from '../../../components/ui/button';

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
                      <Feather name="camera" size={IconSize.xl + 4} color="#A0AEC0" />
                        <View style={styles.cameraBadge}>
                          <Feather name="camera" size={14} color={Colors.textLight} />
                        </View>
                    </TouchableOpacity>
                      <Text style={styles.photoLabel}>Foto *</Text>
                  </View>

                  <FormInput label="Nome Completo" placeholder="Ex: João da Silva" />
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Data de Nascimento *</Text>
                    <TouchableOpacity style={styles.dateInput}>
                      <Text style={styles.datePlaceholder}>dd/mm/aaaa</Text>
                      <Feather name="calendar" size={IconSize.md} color={Colors.textLight} />
                    </TouchableOpacity>
                  </View>

                  <FormInput label="CRMV" placeholder="SP-12345" />

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Comprovação CRMV *</Text>
                    <TouchableOpacity style={styles.uploadBox}>
                      <Feather name="upload" size={IconSize.lg} color={Colors.textLight} style={styles.uploadIcon} />
                      <Text style={styles.uploadText}>Fazer upload do documento</Text>
                    </TouchableOpacity>
                  </View>

                  <FormInput label="CNPJ (opcional)" placeholder="00.000.000/0000-00" keyboardType="numeric" />
                  <FormInput label="Endereço de Trabalho" placeholder="Rua, número, bairro, cidade, estado" />

                 <TouchableOpacity 
                style={styles.vetButton} 
                onPress={() => router.push('/vet' as any)}
              >
                <Text style={styles.vetButtonText}>Começar a Usar</Text>
              </TouchableOpacity>
          </ScrollView>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: { flex: 1, backgroundColor: Colors.white },
  headerTitle: { fontSize: Typography.xxl - 2, fontWeight: 'bold', color: Colors.black, marginBottom: Spacing.lg },
  scrollContent: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.sm, paddingBottom: 40 },
  alertCard: {
    backgroundColor: Colors.infoSoft,
    borderLeftWidth: 4,
    borderLeftColor: Colors.info,
    padding: Spacing.lg,
    borderRadius: Radius.sm,
    marginBottom: Spacing.xxl,
    marginTop: Spacing.md,
  },
  alertText: { color:Colors.info, fontSize: Typography.sm, lineHeight: 20 , fontWeight: '600'},
  photoContainer: { alignItems: 'center', marginBottom: Spacing.xxxl },
  photoCircle: {
    width: 120,
    height: 120,
    borderRadius: Radius.pill,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.borderStrong,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: Colors.info,
    width: 32,
    height: 32,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.white,
  },
  photoLabel: { marginTop: Spacing.sm, color: Colors.textMuted, fontSize: Typography.xs },
  inputGroup: { marginBottom: Spacing.lg },
  label: { fontSize: Typography.sm, fontWeight: '600', color: Colors.black, marginBottom: Spacing.xs },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.border,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    minHeight: 48,
  },
  datePlaceholder: { color: Colors.textLight, fontSize: Typography.md },
  uploadBox: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.textLight,
    borderStyle: 'dashed',
    borderRadius: Radius.md,
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: { marginBottom: Spacing.xs },
  uploadText: { color: Colors.textMuted, fontSize: Typography.sm, fontWeight: '500' },

 vetButton: {
    backgroundColor: Colors.info, 
    borderRadius: Radius.pill, 
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44, 
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    marginTop: Spacing.md,
    width: '100%',
  },
  vetButtonText: {
    color: Colors.white,
    fontSize: Typography.sm,
    fontWeight: '600',
  }
});
