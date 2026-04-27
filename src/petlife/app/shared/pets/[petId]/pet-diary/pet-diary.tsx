import React, { useCallback, useState } from "react";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { ArrowLeft, Plus, BookOpen, SquarePen, Trash2 } from "@/lib/lucide";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Alert, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { HomeHeader } from "@/components/home-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Colors, FontFamily, Radius, Spacing, Typography } from "@/constants/theme";
import { getDiaryByPet, deleteDiaryEntry, type DiaryEntry } from "@/lib/petDiaryApi";
import { getPetById } from "@/lib/clinicalHistoryApi";

export default function PetDiary() {
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const router = useRouter();

  const [petName, setPetName] = useState("Pet");
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const handleDelete = (entry: DiaryEntry) => {
    Alert.alert(
      "Excluir registro",
      "Deseja realmente excluir este registro do diário?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDiaryEntry(String(entry.id));
              setEntries((prev) => prev.filter((item) => item.id !== entry.id));
              Alert.alert("Sucesso", "Registro excluído com sucesso.");
            } catch (error) {
              console.error("Erro ao excluir registro:", error);
              Alert.alert("Erro", "Não foi possível excluir o registro.");
            }
          },
        },
      ],
    );
  };

  useFocusEffect(
    useCallback(() => {
      async function loadData() {
        if (!petId) return;

        setLoading(true);

        try {
          const [petData, diaryData] = await Promise.all([
            getPetById(String(petId)),
            getDiaryByPet(String(petId)),
          ]);

          setPetName(petData?.nome ?? "Pet");

          const sorted = (diaryData || []).sort(
            (a, b) =>
              new Date(b.data_registro).getTime() -
              new Date(a.data_registro).getTime(),
          );

          setEntries(sorted);
        } catch (error) {
          console.error("Erro ao carregar diário:", error);
          Alert.alert(
            "Erro",
            error instanceof Error
              ? error.message
              : "Não foi possível carregar o diário.",
          );
        } finally {
          setLoading(false);
        }
      }

      loadData();
    }, [petId]),
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <View style={styles.homeHeaderWrapper}>
          <HomeHeader notificationCount={4} />
        </View>

        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerTopRow}>
              <Button
                title=""
                onPress={() => router.back()}
                variant="ghost"
                size="sm"
                leftIcon={<ArrowLeft size={18} color={Colors.white} />}
                fullWidth={false}
              />

              <Button
                title="Adicionar"
                onPress={() => router.push({ pathname: '/shared/pets/[petId]/pet-diary/add-diary', params: { petId: String(petId) } })}
                variant="whiteOutline"
                size="sm"
                leftIcon={<Plus size={16} color={Colors.purpleMedium} />}
                fullWidth={false}
                textStyle={{ color: Colors.purpleMedium }}
              />
            </View>

            <View style={styles.titleRow}>
              <BookOpen size={22} color={Colors.white} />
              <Text style={styles.title}>Diário do Pet</Text>
            </View>

            <Text style={styles.subtitle}>{petName}</Text>
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color={Colors.purpleMedium}
              style={{ marginTop: Spacing.xxl }}
            />
          ) : (
            <ScrollView
              contentContainerStyle={styles.content}
              showsVerticalScrollIndicator={false}
            >
              {entries.length === 0 ? (
                <Text style={styles.emptyText}>
                  Nenhum registro no diário ainda.
                </Text>
              ) : (
                entries.map((entry) => (
                  <View key={entry.id} style={styles.card}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.date}>
                        {formatDate(entry.data_registro)}
                      </Text>
                      <View style={styles.cardActions}>
                        <Pressable
                          onPress={() =>
                            router.push({
                              pathname: '/shared/pets/[petId]/pet-diary/add-diary',
                              params: { petId: String(petId), entryId: String(entry.id), mode: 'edit' },
                            })
                          }
                          style={styles.actionBtn}
                        >
                          <SquarePen size={16} color={Colors.purpleMedium} />
                        </Pressable>
                        <Pressable
                          onPress={() => handleDelete(entry)}
                          style={styles.actionBtn}
                        >
                          <Trash2 size={16} color={Colors.danger} />
                        </Pressable>
                      </View>
                    </View>

                    {entry.tags && entry.tags.length > 0 && (
                      <View style={styles.tagsRow}>
                        {entry.tags.map((tag) => (
                          <View key={tag} style={styles.tagPill}>
                            <Text style={styles.tagPillText}>{tag}</Text>
                          </View>
                        ))}
                      </View>
                    )}

                    <Text style={styles.description}>{entry.Registro}</Text>

                    {!!entry.suspeita && (
                      <View style={styles.suspeitaContainer}>
                        <Text style={styles.suspeitaLabel}>Suspeita/Observação:</Text>
                        <Text style={styles.suspeitaText}>{entry.suspeita}</Text>
                      </View>
                    )}
                  </View>
                ))
              )}
            </ScrollView>
          )}
        </View>
      </SafeAreaView>
    </>
  );
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";

  const date = new Date(dateStr);

  if (Number.isNaN(date.getTime())) return dateStr;

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  homeHeaderWrapper: {
    marginHorizontal: Spacing.lg,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  header: {
    backgroundColor: Colors.purpleMedium,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },

  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },

  title: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xxl,
    color: Colors.white,
  },

  subtitle: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.xs,
    fontSize: Typography.sm,
    color: Colors.white,
    opacity: 0.88,
  },

  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },

  emptyText: {
    fontFamily: FontFamily.secondary,
    color: Colors.textMuted,
    fontSize: Typography.sm,
  },

  card: {
    backgroundColor: Colors.white,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.purpleMedium,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  date: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },

  description: {
    fontFamily: FontFamily.secondary,
    color: Colors.light.text,
    fontSize: Typography.sm,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },

  tagPill: {
    backgroundColor: '#e9d5ff',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },

  tagPillText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.xs,
    color: Colors.purpleMedium,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },

  cardActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },

  actionBtn: {
    padding: Spacing.xs,
  },

  suspeitaContainer: {
    marginTop: Spacing.sm,
    padding: Spacing.md,
    backgroundColor: '#fff7ed',
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: '#fed7aa',
  },

  suspeitaLabel: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },

  suspeitaText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: '#c2410c',
  },
});
