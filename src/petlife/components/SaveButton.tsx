import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme'; 

export function SaveButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity 
      
      style={[styles.button, { backgroundColor: Colors.blueDark }]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>Salvar</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});