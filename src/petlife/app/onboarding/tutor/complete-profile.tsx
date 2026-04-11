import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { FormInput } from '../../../components/form-input';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius, Typography, IconSize } from '@/constants/theme';
import { Button } from '../../../components/ui/button';         
import { HomeHeader } from '../../../components/home-header';

export default function ProfileTutorScreen() {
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
              <Feather name="camera" size={IconSize.xl + 4} color={Colors.textLight} />
              <View style={styles.cameraBadge}>
                <Feather name="camera" size={IconSize.sm} color={Colors.white} />
              </View>
            </TouchableOpacity>
            <Text style={styles.photoLabel}>Foto (opcional)</Text>
          </View>

          <FormInput label="Nome Completo" placeholder="Ex: João da Silva" />
          <FormInput label="CPF" placeholder="000.000.000-00" keyboardType="numeric" />

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Data de Nascimento *</Text>
            <TouchableOpacity style={styles.dateInput}>
              <Text style={styles.datePlaceholder}>dd/mm/aaaa</Text>
              <Feather name="calendar" size={IconSize.md} color={Colors.black} />
            </TouchableOpacity>
          </View>

          <FormInput label="E-mail" placeholder="email@gmail.com" keyboardType="email-address" />
          <FormInput label="Telefone" placeholder="(00) 00000-0000" keyboardType="phone-pad" />
          <FormInput label="Endereço" placeholder="Rua, número, bairro, cidade, estado" />

          <View style={styles.buttonWrapper}>
            <Button 
              title="Começar a Usar" 
              variant="secondary" 
              onPress={() => router.push('/tutor' as any)} 
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>  
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.white },
  container: { flex: 1, backgroundColor: Colors.white },
  headerTitle: { fontSize: Typography.xxl - 2, fontWeight: 'bold', color: Colors.black, marginBottom: Spacing.lg },
  scrollContent: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.sm, paddingBottom: 40 },
  alertCard: {
    backgroundColor: Colors.warningSoft,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warning,
    padding: Spacing.lg,
    borderRadius:Radius.sm,
    marginBottom: Spacing.xxl,
    marginTop: Spacing.md,
  },
  alertText: { color: Colors.warning, fontSize: Typography.sm, lineHeight: 20 ,fontWeight: '600'},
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
    backgroundColor: Colors.orangeMedium,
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
  buttonWrapper: {
    marginTop: Spacing.md,
  }
});
