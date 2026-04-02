import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';


interface CancelButtonProps extends TouchableOpacityProps {
  title?: string; 
}

export function CancelButton({ title = 'Cancelar', ...rest }: CancelButtonProps) {
  return (
    <TouchableOpacity 
      style={styles.button} 
      activeOpacity={0.7} 
      {...rest}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1, 
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56, 
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
});