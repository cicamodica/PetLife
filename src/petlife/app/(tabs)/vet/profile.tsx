import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography, IconSize } from '@/constants/theme';
import { HomeHeader } from '@/components/home-header'; 
import { Card, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ConfirmationModal } from '@/components/ui/confirmationModal'; 

// Tipagem do ícone para evitar o erro do TypeScript
type IconName = React.ComponentProps<typeof IconSymbol>['name'];

export default function ProfileVetScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  // Estados para controlar os modais
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Dados  do Veterinário
  const vetUser = { 
    name: '—', 
    birthDate: '—', 
    crmv: '—', 
    cnpj: '—', 
    address: '—' 
  };

  return (
    <>
      <StatusBar style="dark" />
      <View style={[styles.container, { paddingTop: insets.top }]}>
        
        <HomeHeader notificationCount={4} />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          
          <LinearGradient
            colors={['#0CBBA0', '#1D64F2']} 
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.userCard}
          >
            <View style={styles.userIconCircle}>
              <IconSymbol name="stethoscope" size={IconSize.xl * 1.2} color={Colors.info} />
            </View>
            <Text style={styles.userName}>Veterinário</Text>
          </LinearGradient>

          {/*  INFORMAÇÕES PROFISSIONAIS  */}
          <Card style={styles.infoCard}>
            <CardTitle style={{ marginBottom: Spacing.lg }}>Informações Profissionais</CardTitle>
            <CardContent style={{ gap: Spacing.md, paddingHorizontal: 0 }}>
              <InfoRow label="Nome Completo" value={vetUser.name} />
              <InfoRow label="Data de Nascimento" value={vetUser.birthDate} />
              <InfoRow label="CRMV" value={vetUser.crmv} />
              <InfoRow label="CNPJ" value={vetUser.cnpj} />
              <InfoRow label="Endereço de Trabalho" value={vetUser.address} />
            </CardContent>
          </Card>

          {/* === BOTÕES DE AÇÃO === */}
          <View style={styles.actionGroup}>
            
            
            <GradientButton
              title="Editar Perfil"
              icon="pencil"
              colors={['#0CBBA0', '#1D64F2']}
              onPress={() => router.push('/onboarding/vet/complete-profile' as any)} 
            />

            <ActionButton 
              title="Excluir Conta" 
              icon="trash" 
              variant="outline"
              iconColor={Colors.danger}
              onPress={() => setShowDeleteModal(true)}
            />

            <ActionButton 
              title="Sair" 
              icon="arrow.right.square" 
              variant="outline" 
              onPress={() => setShowLogoutModal(true)}
            />
          </View>
        </ScrollView>
      </View>

      {/*  MODAL DE EXCLUSÃO  */}
      <ConfirmationModal 
        visible={showDeleteModal}
        title="Excluir Conta"
        description="Tem certeza que deseja excluir sua conta de Veterinário? Esta ação é permanente e você perderá todos os seus dados."
        confirmLabel="Excluir"
        confirmVariant="destructive"
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={() => {
          console.log("Conta excluída");
          setShowDeleteModal(false);
        }}
      />

      {/*  MODAL DE SAIR  */}
      <ConfirmationModal 
        visible={showLogoutModal}
        title="Sair do App"
        description="Deseja realmente encerrar sua sessão no Pet Life?"
        confirmLabel="Sair"
        confirmVariant="default"
        onCancel={() => setShowLogoutModal(false)}
        onConfirm={() => {
          router.replace('/'); 
          setShowLogoutModal(false);
        }}
      />
    </>
  );
}




function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '—'}</Text>
    </View>
  );
}

function ActionButton({ title, icon, variant, iconColor, onPress }: { title: string; icon: IconName; variant?: "outline" | "default"; iconColor?: string; onPress?: () => void }) {
  const defaultIconColor = variant === 'outline' ? Colors.default : Colors.white;
  return (
    <Button
      title={title}
      variant={variant || 'default'}
      size="lg"
      onPress={onPress}
      leftIcon={<IconSymbol name={icon} size={IconSize.md} color={iconColor || defaultIconColor} />}
    />
  );
}

function GradientButton({ title, icon, colors, onPress }: { title: string; icon: IconName; colors: readonly [string, string, ...string[]]; onPress?: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.gradientButton}>
        <View style={styles.buttonContent}>
          <IconSymbol name={icon} size={IconSize.md} color={Colors.white} />
          <Text style={styles.gradientButtonText}>{title}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { padding: Spacing.xl, gap: Spacing.xxl },
  
  // Card Principal do Vet
  userCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: Spacing.xl, 
    borderRadius: Radius.lg, 
    gap: Spacing.lg 
  },
  userIconCircle: { 
    width: 64, 
    height: 64, 
    borderRadius: 32, 
    backgroundColor: Colors.white, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  userName: { 
    fontSize: Typography.lg, 
    fontWeight: '700', 
    color: Colors.white 
  },
  
  
  infoCard: { 
    backgroundColor: Colors.white, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    borderRadius: Radius.xl, 
    padding: Spacing.lg 
  },
  infoRow: { gap: Spacing.xxs },
  infoLabel: { fontSize: Typography.xs, color: Colors.textMuted },
  infoValue: { fontSize: Typography.sm, color: Colors.black, fontWeight: '500' },
  
  // Botões
  actionGroup: { gap: Spacing.md },
  gradientButton: { 
    minHeight: 52, 
    borderRadius: Radius.pill, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  buttonContent: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  gradientButtonText: { color: Colors.white, fontSize: Typography.sm, fontWeight: '600' },
});

