import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { QrCodeIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Colors, Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { FontFamily } from '@/constants/theme'

type ShareCardProps = {
  petName?: string;
  onGenerateQrCode?: () => void;
};

export function ShareCard({
  petName,
  onGenerateQrCode,
}: ShareCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.content}>
        <QrCodeIcon />

        <Text style={styles.cardTitle}>QR Code</Text>

        <Text style={styles.cardDescription}>
          Mostre este código para seu veterinário ter acesso ao perfil
          {petName ? ' de ' : ' do seu pet'}
          {petName ? (
            <Text style={styles.cardDescriptionEmphasis}> {petName}</Text>
          ) : null}
        </Text>

        <Button
          title="Gerar QR Code"
          onPress={onGenerateQrCode}
          variant="info"
          size="default"
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
    borderRadius: Radius.xl,
    ...Shadows.md,
  },
  content: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  cardTitle: {
    fontFamily: FontFamily.primary,
    marginTop: Spacing.md - 2,
    fontSize: Typography.lg,
    color: Colors.light.text,
  },
  cardDescription: {
    fontFamily: FontFamily.secondary,
    marginTop: Spacing.lg - 2,
    fontSize: Typography.sm + 1,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: Spacing.sm - 2,
    marginBottom: Spacing.lg,
  },
  cardDescriptionEmphasis: {
    fontFamily: FontFamily.primary,
    color: Colors.light.text,
  },
});