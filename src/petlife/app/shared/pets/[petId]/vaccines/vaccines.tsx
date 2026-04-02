import { ThemedText } from '@/components/themed-text';
import NewVaccineButton from '@/components/new-vaccine-button';
import VaccineCard from '@/components/vaccine-card';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VaccinesScreen() {
  const router = useRouter();
  const { petId } = useLocalSearchParams<{ petId: string }>();

  return (
    <>
    <Stack.Screen options={{ headerShown: false }} />
    <SafeAreaView style={styles.safe} edges={['top']}>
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
          style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}
        >
          <Ionicons
            name="shield-outline"
            size={28}
            color="#FFFFFF"
            style={{ marginRight: 10 }}
          />
          <ThemedText type="title">Vacinas</ThemedText>
        </View>
        <Text style={{ color: '#FFFFFF', fontSize: 16, marginTop: 10 }}>
          Luna
        </Text>

        <View style={styles.etiquetaLaranja}>
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }}>
            Somente primeiro cadastro
          </Text>
        </View>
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
   safe: { flex: 1, backgroundColor: '#eef2f7' },
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  cabecalhoAzul: {
    backgroundColor: '#4A8AE6',
    padding: 10,
  },

  etiquetaLaranja: {
    backgroundColor: '#FFA500',
    borderRadius: 10,
    padding: 5,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
});
