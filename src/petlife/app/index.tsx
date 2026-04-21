import {
  ActivityIcon,
  BellIcon,
  CalendarIcon,
  HeartIcon,
} from "@/components/icons";
import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { Button } from "@react-navigation/elements";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import Logo from "@/components/ui/logo"; //  Importa o componente de logo

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.pageContainer}>
      <LinearGradient
        colors={[
          Colors.orangeTransparent,
          Colors.pinkTransparent,
          Colors.blueTransparent,
        ]}
        start={{ x: 0, y: 0.1 }}
        end={{ x: 1, y: 1 }}
        locations={[0.01, 0.2, 1]}
        style={styles.background}
      />
      <View style={styles.titleContainer}>
        <View style={styles.heartIconContainer}>
          <Logo size={100} />
        </View>

        <ThemedText lightColor="white" style={styles.title} type="title">
          Pet Life
        </ThemedText>
        <ThemedText lightColor="white" style={styles.subtitle} type="default">
          Cuide da saúde e rotina do seu pet
        </ThemedText>
        <View style={styles.card}>
          <View style={styles.descriptionItemContainer}>
            <View style={styles.descriptionIconContainer}>
              <CalendarIcon />
            </View>
            <ThemedText lightColor="white" type="default">
              Gerencie vacinas e medicamentos
            </ThemedText>
          </View>
          <View style={styles.descriptionItemContainer}>
            <View style={styles.descriptionIconContainer}>
              <ActivityIcon />
            </View>
            <ThemedText lightColor="white" type="default">
              Acompanhe histórico clínico
            </ThemedText>
          </View>
          <View style={styles.descriptionItemContainer}>
            <View style={styles.descriptionIconContainer}>
              <BellIcon />
            </View>
            <ThemedText lightColor="white" type="default">
              Receba lembretes importantes
            </ThemedText>
          </View>
        </View>

        <Button
          onPressIn={() => router.navigate("/login")}
          color={Colors.orangeMedium}
          style={styles.startButton}
        >
          Começar agora
        </Button>
        <ThemedText lightColor="white" type="default">
          Grátis para tutores e veterinários
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 45,
    marginBottom: 15,
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 18,
  },
  pageContainer: {
    height: "100%",
    backgroundColor: "white",
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: "100%",
  },
  titleContainer: {
    marginTop: "40%",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  },
  heartIconContainer: {
    marginBottom: 15,
    backgroundColor: "white",
    paddingTop: 5,
    paddingHorizontal: 3,
    borderRadius: "50%",
  },
  card: {
    marginTop: 25,
    width: "90%",
    height: 220,
    padding: 20,
    borderColor: Colors.transparentWhiteBorder,
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: 20,
    backgroundColor: Colors.transparentWhiteBg,
  },
  descriptionItemContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
  },
  descriptionIconContainer: {
    backgroundColor: Colors.transparentWhiteBg,
    borderRadius: 50,
    padding: 10,
  },
  startButton: {
    backgroundColor: "white",
    borderRadius: 10,
    width: "90%",
    marginTop: 20,
  },
});
