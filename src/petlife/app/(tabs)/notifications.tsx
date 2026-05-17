import React, { useContext } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { PawPrint, Settings, Stethoscope } from "lucide-react-native";
import { HomeHeader } from "@/components/home-header";
import { ArrowLeftButton } from "@/components/icons";
import { UserContext } from "@/contexts/userContext";
import {
  Colors,
  FontFamily,
  Spacing,
  Radius,
  Typography,
  Shadows,
} from "@/constants/theme";
import useApi from "@/hooks/useApi";

const PAGINATION_LIMIT = 6;

type Notificacoes = {
  data: {
    id: string;
    titulo: string;
    descricao: string;
    data: number;
    tipo: "pet" | "config" | "veterinario";
    lida: boolean;
    usuario_id: string;
  }[];
};

const iconesPorTipo = {
  pet: { icon: PawPrint, color: Colors.pinkMedium, bg: "#FFF0F8" },
  config: { icon: Settings, color: Colors.orangeMedium, bg: "#FFF4EC" },
  veterinario: { icon: Stethoscope, color: Colors.greenMedium, bg: "#F0FDF9" },
};

const NotificacoesScreen = () => {
  const router = useRouter();

  const mergePaginationData = (
    prevData: Notificacoes | null,
    newData: Notificacoes,
  ) => {
    if (Array.isArray(prevData?.data)) {
      console.log("merged >>>>>> ", [...prevData.data, ...newData.data]);
      return {
        ...prevData,
        data: [...prevData.data, ...newData.data],
      };
    }
    return null;
  };

  const { data, loading, error, fetchMore } = useApi<Notificacoes>(
    "notificacoes",
    PAGINATION_LIMIT,
    mergePaginationData,
  );

  const formatarData = (data: number) => {
    return new Date(data * 1000).toLocaleDateString("pt-BR");
  };

  const notificacoes = data?.data;
  const shouldRenderList =
    Array.isArray(notificacoes) && notificacoes.length >= 1;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ paddingHorizontal: Spacing.xl, paddingTop: Spacing.xs }}>
        <HomeHeader />
      </View>

      <View style={styles.scrollContent}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.headerRow}>
            <ArrowLeftButton
              onPress={() => router.back()}
              color={Colors.black}
            />
            <Text style={styles.title}>Notificações</Text>
          </View>
          {loading && (
            <ActivityIndicator
              size="large"
              color={Colors.orangeMedium}
              style={{ marginTop: 40 }}
            />
          )}
          {error && <Text style={styles.empty}>Oops! Algo deu errado.</Text>}
          {shouldRenderList && (
            <FlatList
              onEndReached={fetchMore}
              onEndReachedThreshold={0.1}
              initialNumToRender={PAGINATION_LIMIT}
              showsVerticalScrollIndicator={false}
              data={notificacoes}
              ListEmptyComponent={
                <Text style={styles.empty}>Nenhuma notificação.</Text>
              }
              renderItem={({ item }) => {
                const config = iconesPorTipo[item.tipo];
                const Icone = config.icon;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.card, !item.lida && styles.cardNaoLida]}
                    activeOpacity={0.8}
                  >
                    {/* borda laranja lateral para não lidas */}
                    {!item.lida && <View style={styles.bordaLateral} />}

                    {/* ícone */}
                    <View
                      style={[styles.iconBox, { backgroundColor: config.bg }]}
                    >
                      <Icone size={20} color={config.color} />
                    </View>

                    {/* conteúdo */}
                    <View style={styles.cardContent}>
                      <Text style={styles.cardTitulo}>{item.titulo}</Text>
                      <Text style={styles.cardDescricao}>{item.descricao}</Text>
                      <Text style={styles.cardData}>
                        {formatarData(item.data)}
                      </Text>
                    </View>

                    {/* bolinha laranja para não lidas */}
                    {!item.lida && <View style={styles.bolinha} />}
                  </TouchableOpacity>
                );
              }}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NotificacoesScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { flexGrow: 1, paddingBottom: Spacing.xxxl },
  container: { flex: 1, padding: Spacing.xl },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.xxl,
    marginTop: Spacing.sm,
  },
  title: {
    fontSize: Typography.xxl,
    fontFamily: FontFamily.primary,
    fontWeight: "bold",
    color: Colors.black,
    marginLeft: Spacing.sm,
  },

  empty: {
    color: Colors.textLight,
    textAlign: "center",
    marginTop: 40,
    fontFamily: FontFamily.body,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
    ...Shadows.md,
  },
  cardNaoLida: {
    backgroundColor: "#FFF8F5",
  },
  bordaLateral: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: Colors.orangeMedium,
    borderTopLeftRadius: Radius.lg,
    borderBottomLeftRadius: Radius.lg,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: Typography.sm,
    fontFamily: FontFamily.primary,
    fontWeight: "bold",
    color: Colors.light.text,
    marginBottom: Spacing.xxs,
  },
  cardDescricao: {
    fontSize: Typography.sm,
    fontFamily: FontFamily.body,
    color: Colors.textMuted,
    marginBottom: Spacing.xxs,
  },
  cardData: {
    fontSize: Typography.xs,
    fontFamily: FontFamily.body,
    color: Colors.textLight,
  },
  bolinha: {
    width: 10,
    height: 10,
    borderRadius: Radius.pill,
    backgroundColor: Colors.orangeMedium,
    marginLeft: Spacing.sm,
  },
});
