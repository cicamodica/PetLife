import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, CardContent } from '@/components/ui/card';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { FontFamily } from '@/constants/theme'

type HistoryCardProps = {
  icon: React.ReactNode;
  accentColor: string;
  type: string;
  title: string;
  date: string;
  description?: string;
};

export function HistoryCard({
  icon,
  accentColor,
  type,
  title,
  date,
  description,
}: HistoryCardProps) {
  return (
    <Card style={styles.eventCard}>
      <CardContent style={styles.eventCardContent}>
        <View style={styles.cardRow}>
          <View style={styles.iconBox}>{icon}</View>

          <View style={styles.eventInfo}>
            <Text style={[styles.eventType, { color: accentColor }]}>{type}</Text>
            <Text style={styles.eventTitle}>{title}</Text>
            <Text style={styles.eventDate}>{date}</Text>

            {!!description && (
              <Text style={styles.eventDescription}>{description}</Text>
            )}
          </View>
        </View>
      </CardContent>
    </Card>
  );
}

const styles = StyleSheet.create({
  eventCard: {
    marginBottom: Spacing.md,
  },

  eventCardContent: {
    paddingTop: Spacing.lg,
  },

  cardRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: Colors.light.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  eventInfo: {
    flex: 1,
  },

  eventType: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.xs,
    marginBottom: Spacing.xs,
    textTransform: 'capitalize',
  },

  eventTitle: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.md,
    color: Colors.light.text,
  },

  eventDate: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.xs + 1,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },

  eventDescription: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.light.text,
    marginTop: Spacing.sm,
    lineHeight: 20,
  },
});