import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import {TextInput, StyleSheet,Button, View, Text, ScrollView } from 'react-native'
import {useState} from "react"
import { useRouter } from 'expo-router';
import {Ionicons } from '@expo/vector-icons';
import BotaoNovaVacina from '@/components/BotaoNovaVacina';
import CartaoVacina from '@/components/CartaoVacina';

 export default function VacinasScreen() {
    return (
       <View style={styles.containerPrincipal}>
            <View style={styles.cabecalhoAzul}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Ionicons name="arrow-back" size={20} color="white" />

                     <BotaoNovaVacina />
                 </View>

                       <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                         <Ionicons name="shield-outline" size={28} color="#FFFFFF" style={{ marginRight: 10 }} />
                        <ThemedText type="title">Vacinas</ThemedText>
                       </View>
                   <Text style={{ color: '#FFFFFF', fontSize: 16, marginTop: 10 }}>Luna</Text>

                   <View style={styles.etiquetaLaranja}>
                     <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }}>
                       Somente primeiro cadastro
                        </Text>
                     </View>
            </View>
            
             <ScrollView style={{ padding: 20 }}>
                     <CartaoVacina />
                     <CartaoVacina />
                     <CartaoVacina />
                 </ScrollView>

        </View>
           )
}

const styles = StyleSheet.create({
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