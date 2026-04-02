import { StyleSheet, Text, TouchableOpacity, Pressable} from  "react-native";
import { Link } from 'expo-router';
  
export default function NewVaccineButton({ petId }: { petId: string }) {
    return (
        <Link href={`/shared/pets/${petId}/vaccines/add-vaccines`} asChild>
            <TouchableOpacity style={styles.button}>
                <Text style={{ color: '#4A8AE6' }}>+ Nova Vacina</Text>
            </TouchableOpacity>
        </Link>
    )
}
const styles = StyleSheet.create({
  button: {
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