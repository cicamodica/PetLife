import GoBackButton from '@/components/go-back-button';
import ProfileCard from '@/components/profile-card';
import { ThemedText } from '@/components/themed-text';
import { UserContext, type User } from '@/contexts/userContext';
import { getJsonServerBaseUrl } from '@/lib/jsonServerBaseUrl';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

const ChooseProfileScreen = () => {
  const router = useRouter();
  const { user, setUser } = useContext(UserContext);
  const [busy, setBusy] = useState(false);

  const goTutorOnboarding = () => {
    router.push('/onboarding/tutor/complete-profile' as never);
  };

  const goVetOnboarding = () => {
    router.push('/onboarding/vet/complete-profile' as never);
  };

  const applyPerfilAndNavigate = async (perfil: 'tutor' | 'veterinario') => {
    if (user?.id == null) {
      Alert.alert('Sessão', 'Faça o cadastro novamente.');
      router.replace('/register');
      return;
    }

    if (user.perfil === perfil) {
      if (perfil === 'tutor') goTutorOnboarding();
      else goVetOnboarding();
      return;
    }

    setBusy(true);
    try {
      const base = getJsonServerBaseUrl();
      const res = await fetch(
        `${base}/users/${encodeURIComponent(user.id)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ perfil }),
        },
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const updated = (await res.json()) as Record<string, unknown>;
      setUser((prev) => {
        if (prev == null) return prev;
        return {
          ...prev,
          ...updated,
          name: String(updated.nome ?? updated.name ?? prev.name),
          email: String(updated.email ?? prev.email),
          password: String(updated.password ?? prev.password),
          perfil:
            updated.perfil === 'veterinario' ? 'veterinario' : 'tutor',
        } as User;
      });
      if (perfil === 'tutor') goTutorOnboarding();
      else goVetOnboarding();
    } catch {
      Alert.alert(
        'Erro',
        'Não foi possível salvar o perfil. Verifique o json-server.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.chooseProfile}>
      <GoBackButton />
      <ThemedText style={styles.chooseProfileTitle} type="title">
        Qual é o seu perfil?
      </ThemedText>
      <ThemedText style={styles.chooseProfileSubtitle} type="default">
        Selecione como você vai usar o Pet Life
      </ThemedText>
      <ProfileCard
        type="tutor"
        handlePress={() => {
          if (!busy) void applyPerfilAndNavigate('tutor');
        }}
      />
      <ProfileCard
        type="vet"
        handlePress={() => {
          if (!busy) void applyPerfilAndNavigate('veterinario');
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chooseProfile: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chooseProfileTitle: {
    marginBottom: 13,
  },
  chooseProfileSubtitle: {
    marginBottom: 35,
  },
});

export default ChooseProfileScreen;
