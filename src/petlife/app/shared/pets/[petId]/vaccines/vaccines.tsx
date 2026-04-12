import { ThemedText } from '@/components/themed-text';
import NewVaccineButton from '@/components/new-vaccine-button';
import VaccineCard from '@/components/vaccine-card';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeHeader } from '@/components/home-header';
import { Colors, Spacing, Radius, Typography, IconSize } from '@/constants/theme';
import { Heart, Bell } from 'lucide-react-native';
import { ShieldIcon } from '@/components/icons';

export default function VaccinesScreen() { 
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const insets = useSafeAreaInsets();

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safe} edges={['top']}>
      
          <View style={[styles.whiteHeader]}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Heart size={IconSize.lg} color={Colors.orangeMedium} fill={Colors.orangeMedium} />
          </View>
          <View style={styles.logoTextRow}>
            <Text style={styles.logoPet}>Pet </Text>
            <Text style={styles.logoLife}>Life</Text>
          </View>
          {/* Notificações*/}
        </View>
        <Pressable style={styles.bellWrap} hitSlop={12}>
          <Bell size={IconSize.lg + 2} color={Colors.textMuted} strokeWidth={2} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>4</Text>
          </View>
        </Pressable>
      </View>

    <View style={styles.containerPrincipal}>
      <View style={styles.cabecalhoAzul}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Ionicons name="arrow-back" size={20} color="white" />
          </Pressable>

          <NewVaccineButton petId={petId || ''} />
        </View>

        <View
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 10 }}
        >
          <ShieldIcon size={28} color="#FFFFFF" />

          <ThemedText type="title">Vacinas</ThemedText>
        </View>
        <Text style={{ color: '#FFFFFF', fontSize: 16, marginTop: 30 }}>
          Luna
        </Text>

        
      </View>

      <ScrollView style={{ padding: 20 }}>
        <VaccineCard />
        <VaccineCard />
        <VaccineCard />
      </ScrollView>
    </View>
    </SafeAreaView>
  </>
  );
}

const styles = StyleSheet.create({
   safe: { flex: 1, backgroundColor: '#FFFFFF' },
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  cabecalhoAzul: {
    backgroundColor: '#4A8AE6',
    padding: 10,
  },
  whiteHeader: {
      backgroundColor: Colors.white,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      paddingTop: Spacing.xl,
    },
    logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
    logoCircle: {
      width: 44, height: 44, borderRadius: Radius.pill, backgroundColor: Colors.white,
      alignItems: 'center', justifyContent: 'center',
    },
    logoTextRow: { flexDirection: 'row', alignItems: 'baseline' },
    logoPet: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.orangeMedium },
    logoLife: { fontSize: Typography.xxl - 2, fontWeight: '700', color: Colors.pinkMedium },
    bellWrap: { position: 'relative', padding: Spacing.xs },
    badge: {
      position: 'absolute', top: -2, right: -2, minWidth: 20, height: 20,
      borderRadius: Radius.pill, backgroundColor: Colors.pinkMedium,
      alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xs,
    },
    badgeText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  
});
