import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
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

type IconName = React.ComponentProps<typeof IconSymbol>['name'];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = { name: '—', cpf: '—', birthDate: '—', email: '—', phone: '—', address: '—' };

  return (
    <>
      <StatusBar style="dark" />
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <HomeHeader notificationCount={4} />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          <LinearGradient
            colors={[Colors.orangeTransparent, Colors.pinkTransparent, Colors.blueTransparent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.userCard}
          >
            <View style={styles.userIconCircle}>
              <IconSymbol name="person.fill" size={IconSize.xl * 1.5} color={Colors.textLight} />
            </View>
            <Text style={styles.userName}>Usuário</Text>
          </LinearGradient>

          <Card style={styles.infoCard}>
            <CardTitle style={{ marginBottom: Spacing.lg }}>Informações Pessoais</CardTitle>
            <CardContent style={{ gap: Spacing.md, paddingHorizontal: 0 }}>
              <InfoRow label="Nome Completo" value={user.name} />
              <InfoRow label="CPF" value={user.cpf} />
              <InfoRow label="Data de Nascimento" value={user.birthDate} />
              <InfoRow label="E-mail" value={user.email} />
              <InfoRow label="Telefone" value={user.phone} />
              <InfoRow label="Endereço" value={user.address} />
            </CardContent>
          </Card>

          <View style={styles.actionGroup}>
            <GradientButton
              title="Editar Perfil"
              icon="pencil"
              colors={['#FF8A04', '#F642B3']}
              onPress={() => router.push('/onboarding/tutor/complete-profile' as any)} 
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

      {/* 👇 2. Usando o componente limpo aqui! */}
      <ConfirmationModal 
        visible={showDeleteModal}
        title="Excluir Conta"
        description="Tem certeza que deseja excluir sua conta? Esta ação é permanente e você perderá todos os seus dados."
        confirmLabel="Excluir"
        confirmVariant="destructive"
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={() => {
          console.log("Conta excluída");
          setShowDeleteModal(false);
        }}
      />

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

// Helpers
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value || '—'}</Text>
    </View>
  );
}

function ActionButton({ title, icon, variant, iconColor, onPress }: any) {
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

function GradientButton({ title, icon, colors, onPress }: any) {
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
  userCard: { flexDirection: 'row', alignItems: 'center', padding: Spacing.xl, borderRadius: Radius.lg, gap: Spacing.lg },
  userIconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: Colors.defaultSoft, alignItems: 'center', justifyContent: 'center' },
  userName: { fontSize: Typography.lg, fontWeight: '700', color: Colors.white },
  infoCard: { backgroundColor: Colors.white, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.xl, padding: Spacing.lg },
  infoRow: { gap: Spacing.xxs },
  infoLabel: { fontSize: Typography.xs, color: Colors.textMuted },
  infoValue: { fontSize: Typography.sm, color: Colors.black, fontWeight: '500' },
  actionGroup: { gap: Spacing.md },
  gradientButton: { minHeight: 52, borderRadius: Radius.pill, justifyContent: 'center', alignItems: 'center' },
  buttonContent: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  gradientButtonText: { color: Colors.white, fontSize: Typography.sm, fontWeight: '600' },
});