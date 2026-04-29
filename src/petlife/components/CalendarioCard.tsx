import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Calendar } from '@/lib/lucide';
import { Colors, Spacing, Typography, FontFamily } from "@/constants/theme";
import { Clock } from 'lucide-react-native';

const getTipoMeta = (tipo) => {
  switch (tipo?.toLowerCase()) {
    case 'mensal':
      return { accentColor: Colors.purpleMedium, iconBg: '#F3E8FF' };
    case 'semanal':
      return { accentColor: Colors.purpleMedium, iconBg: '#F3E8FF' };
    default:
      return { accentColor: Colors.textMuted, iconBg: '#F3F4F6' };
  }
};

const CalendarioCard = ({ titulo, pet, data, hora, tipo }) => {
  const { accentColor, iconBg } = getTipoMeta(tipo);

  return (
    <View style={styles.card}>
      {/* Ícone quadrado com cantos arredondados */}
      <View style={[styles.iconWrapper, { backgroundColor: iconBg }]}>
        <Calendar size={18} color={accentColor} />
      </View>

      {/* Conteúdo */}
      <View style={styles.content}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.pet}>{pet}</Text>

        {/* Data + hora com ícone de relógio */}
        <View style={styles.dateTimeRow}>
          <Text style={styles.dateTime}>{data}</Text>
          <Clock size={12} color={Colors.textMuted} style={styles.clockIcon} />
          <Text style={styles.dateTime}>{hora}</Text>
        </View>

        {/* Badge do tipo embaixo */}
        <View style={[styles.badge, { backgroundColor: iconBg }]}>
          <Text style={[styles.badgeText, { color: accentColor }]}>{tipo}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: Spacing.md,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,          // quadrado com cantos arredondados
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 3,
  },
  titulo: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.md,
    fontWeight: '600',
    color: Colors.light.text,
  },
  pet: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  clockIcon: {
    marginHorizontal: 2,
  },
  dateTime: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 4,
  },
  badgeText: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.xs,
    fontWeight: '500',
  },
});

export default CalendarioCard;