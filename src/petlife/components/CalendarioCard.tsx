import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card, Avatar } from "react-native-paper";
import { Calendar } from 'lucide-react-native';

const CalendarioCard = ({ titulo, pet, data, hora, tipo }) => {
  return (
    <Card style={styles.card}>
      <View style={styles.cardContent}>
        <Avatar.Icon
           size={40}
           icon={({ size, color }) => <Calendar size={size} color="#A855F7" />}
           style={styles.avatarIcon}
        />

        <View style={styles.infoContainer}>
          <Text style={styles.eventTitle}>{titulo}</Text>
          <Text style={styles.petName}>{pet}</Text>

          <View style={styles.dateTimeRow}>
            <Text style={styles.dateTimeText}>{data} • {hora}</Text>
          </View>

          <View style={tipo === 'mensal' ? styles.badgeMensal : styles.badgeSemanal}>
            <Text style={styles.badgeText}>{tipo ? tipo.toUpperCase() : 'EVENTO'}</Text>
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginBottom: 15,
    padding: 15,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatarIcon: {
    backgroundColor: '#E8E4FF',
  },
  infoContainer: {
    marginLeft: 15,
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  petName: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 10,
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateTimeText: {
    fontSize: 14,
    color: '#666',
  },
  badgeMensal: {
    backgroundColor: '#F3E8FF',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeSemanal: {
    backgroundColor: '#E0F2FE',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    color: '#A855F7',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default CalendarioCard;