import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

//export default function ShareProfileScreen é o container da tela em si
export default function ShareProfileScreen() {
  return (
    //SafeAreaView é a proteção da tela contra notch (recorte da tela reservado para bordas, câmera frontal etc.)
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {" "}
        {/*ScrollView permite a rolagem da tela quando existe muito conteúdo*/}
        {/* Header */}
        <View style={styles.header}>
          {" "}
          {/* View é um container que agrupa elementos */}
          <TouchableOpacity style={styles.backButton}>
            {" "}
            {/* TouchableOpacity deixa o ícone clicável com aparência e visual de botão */}
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Compartilhamento</Text>{" "}
          {/* Text mostra os textos desejados */}
        </View>
        {/* Card do QR Code */}
        <View style={styles.card}>
          <Ionicons name="qr-code-outline" size={70} color="#2563EB" />
          <Text style={styles.cardTitle}>QR Code</Text>
          <Text style={styles.cardDescription}>
            Mostre este código para seu veterinário ter acesso ao perfil do seu
            pet
          </Text>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Gerar QR Code</Text>
          </TouchableOpacity>
        </View>
        {/* Título da seção "Veterinários próximos" */}
        <Text style={styles.sectionTitle}>Veterinários Próximos</Text>
        {/* Alerta para adicionar endereço */}
        <View style={styles.warningBox}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color="#B45309"
          />
          <Text style={styles.warningText}>
            Para ver veterinários próximos, adicione seu endereço no
            <Text style={styles.warningLink}> seu perfil</Text>.
          </Text>
        </View>
        {/* Card do veterinário */}
        <View style={styles.vetCard}>
          <View style={styles.vetTopRow}>
            {/* Image é um container que abriga uma imagem */}
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1575936123452-b647898fc705?w=400",
              }}
              style={styles.vetAvatar}
            />

            <View style={styles.vetInfo}>
              <Text style={styles.vetName}>Dr. Carlos</Text>
              <Text style={styles.vetClinic}>Clínica Animal Saúde</Text>

              <View style={styles.distanceRow}>
                <Ionicons name="location-outline" size={14} color="#6B7280" />
                <Text style={styles.distanceText}>5km</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.activeButton}>
              <Ionicons name="checkmark" size={16} color="#16A34A" />
              <Text style={styles.activeButtonText}>Ativo</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.vetFooter}>
            <Text style={styles.permissionText}>✓ Permissão concedida</Text>
            <Text style={styles.revokeText}>Revogar</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// StyleSheet.create centraliza todos os estilos (style) da página (tipo o CSS)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 28,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginTop: -8,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  cardDescription: {
    marginTop: 14,
    fontSize: 15,
    color: "#4B5563",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 6,
  },
  primaryButton: {
    marginTop: 22,
    width: "100%",
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  sectionTitle: {
    marginTop: 26,
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  warningBox: {
    marginTop: 12,
    marginHorizontal: 16,
    backgroundColor: "#FFF7ED",
    borderWidth: 1,
    borderColor: "#F5D0A9",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  warningText: {
    flex: 1,
    color: "#B45309",
    fontSize: 14,
    lineHeight: 20,
  },
  warningLink: {
    textDecorationLine: "underline",
    fontWeight: "600",
  },
  vetCard: {
    marginTop: 18,
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  vetTopRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  vetAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 12,
  },
  vetInfo: {
    flex: 1,
  },
  vetName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },
  vetClinic: {
    fontSize: 14,
    color: "#4B5563",
    marginTop: 2,
  },
  distanceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  distanceText: {
    marginLeft: 4,
    fontSize: 13,
    color: "#6B7280",
  },
  activeButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#16A34A",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
  },
  activeButtonText: {
    color: "#16A34A",
    fontWeight: "600",
    fontSize: 14,
  },
  vetFooter: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  permissionText: {
    color: "#16A34A",
    fontSize: 13,
    fontWeight: "500",
  },
  revokeText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "500",
  },
});