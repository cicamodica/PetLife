import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CheckIcon, MapPinIcon } from '../icons';
import { Card } from '@/components/ui/card';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { Button } from '@/components/ui/button';
import { FontFamily } from '@/constants/theme'


type VetCardProps = {
  name: string;
  clinic: string;
  distance: string;
  avatar: ImageSourcePropType;
  hasAccess?: boolean;
  statusText?: string;
  permissionText?: string;
  actionText?: string;
  onActionPress?: () => void;
};

export function VetCard({
  name,
  clinic,
  distance,
  avatar,
  hasAccess = true,
  statusText,
  permissionText,
  actionText,
  onActionPress,
}: VetCardProps) {
  const computedStatusText = statusText ?? (hasAccess ? 'Ativo' : 'Compartilhar');
  const computedPermissionText = permissionText ?? '✓ Permissão concedida';
  const computedActionText = actionText ?? (hasAccess ? 'Revogar' : 'Compartilhar');

  return (
   <Card style={styles.vetCard}>
      <View style={styles.inner}>
        <View style={styles.vetTopRow}>
          <Image source={avatar} style={styles.vetAvatar} />

          <View style={styles.vetInfo}>
            <Text style={styles.vetName}>{name}</Text>
            <Text style={styles.vetClinic}>{clinic}</Text>

            <View style={styles.distanceRow}>
              <MapPinIcon />
              <Text style={styles.distanceText}>{distance}</Text>
            </View>
          </View>

          <Button
            title={computedStatusText}
            onPress={onActionPress}
            variant={hasAccess ? 'successOutline' : 'info'}
            size="sm"
            leftIcon={hasAccess ? <CheckIcon /> : undefined}
            fullWidth={false}
/>
        </View>

        {hasAccess && (
          <View style={styles.vetFooter}>
            <Text style={styles.permissionText}>{computedPermissionText}</Text>

             <Button
              title={computedActionText}
              onPress={onActionPress}
              variant="default"
              size="sm"
              fullWidth={false}
            />
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  vetCard: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
    marginHorizontal: Spacing.lg,
  },

  inner: {
    padding: Spacing.lg,
  },

  vetTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  vetAvatar: {
    width: 60,
    height: 60,
    borderRadius: Radius.pill,
    marginRight: Spacing.md,
  },

  vetInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },

  vetName: {
    fontFamily: FontFamily.primary,
    fontSize: Typography.md,
    color: Colors.light.text,
  },

  vetClinic: {
    fontFamily: FontFamily.secondary,
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },

  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  distanceText: {
    fontFamily: FontFamily.secondary,
    marginLeft: Spacing.xs,
    fontSize: Typography.xs + 1,
    color: Colors.textMuted,
  },

  vetFooter: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  permissionText: {
    fontFamily: FontFamily.secondary,
    color: Colors.success,
    fontSize: Typography.xs + 1,
    fontWeight: '500',
  },
});