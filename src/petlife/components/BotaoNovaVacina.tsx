import { StyleSheet, Text, TouchableOpacity } from  "react-native";

export default function BotaoNovaVacina() {
    return (
        <TouchableOpacity style={styles.botao}>
            <Text style={{ color: '#4A8AE6' }}>+ Nova Vacina</Text>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#FFFFFF',
    padding: 4,
    borderRadius: 10,
    marginTop: 10,
    marginRight: 10,
  },
  texto: {
    fontWeight: 'bold',
  }
});