import { View, Text, StyleSheet }   from "react-native";
import {Ionicons } from '@expo/vector-icons';

export default function CartaoVacina() {
    return (
        <View style={styles.cartao}>
            <View style={styles.linhaTopo}>
                 <View>
                 <Text style={styles.nomeVacina}>V10</Text>
                  <Text style={styles.dataDaAplicao}>Aplicada em 29/08/2023</Text>
                  </View>

             <View style={styles.iconeContainer}>
                   <Ionicons name="shield-outline" size={22} color="#3B5BDB" />
                      </View>

           </View>

<View style={styles.proximaDoseBox}>
    
    <View style={styles.proximaDoseTextos}>
      <Text style={styles.proximaDoseLabel}>Próxima dose</Text>
      <Text style={styles.proximaDoseData}>2026-01-15</Text>
    </View>
  </View>


           <Text style={styles.descricao}>1º Dose - Aplicada</Text>
        </View>
    )
}
const styles = StyleSheet.create({
  cartao: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 12,
    borderWidth: 1, 
    borderColor: '#E5E5E5', 
    marginBottom: 12, 
    gap: 30,
  },
  linhaTopo: {
    flexDirection: 'row', //
    justifyContent: 'space-between', 
    marginTop: -19,
  },
  nomeVacina: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
 proximaDoseBox: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFF8F0',
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#FDDCBB',
  padding: 12,
  gap: 10,
},
proximaDoseLabel: {
  fontSize: 12,
  color: '#888888',
},
proximaDoseData: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#E07B39',
},
proximaDoseTextos: {
  flexDirection: 'column',
},
  descricao: {
    fontSize: 14,
    color: '#888888',
  },
  dataDaAplicao: {
    fontSize: 12,
    color: '#888888',
    
  },
  iconeContainer: {
  backgroundColor: '#EEF2FF', 
  padding: 8,
  borderRadius: 50, 
},

});