import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { CheckIcon, MapPinIcon } from '../icons';
import { Card } from '@/components/ui/card';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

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
  const computedStatusText = statusText ?? (hasAccess ? 'Compartilhado' : 'Compartilhar');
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

          <TouchableOpacity
            style={hasAccess ? styles.activeButton : styles.shareButton}
            onPress={onActionPress}
            activeOpacity={0.8}
          >
            {hasAccess && <CheckIcon />}
            <Text style={hasAccess ? styles.activeButtonText : styles.shareButtonText}>
              {computedStatusText}
            </Text>
          </TouchableOpacity>
        </View>

        {hasAccess && (
          <View style={styles.vetFooter}>
            <Text style={styles.permissionText}>{computedPermissionText}</Text>

            <TouchableOpacity onPress={onActionPress} activeOpacity={0.7}>
              <Text style={styles.revokeText}>{computedActionText}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  vetCard: {
    marginTop: 8,
    marginBottom: 12,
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
    borderRadius: 30,
    marginRight: 12,
  },

  vetInfo: {
    flex: 1,
  },

  vetName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.light.text,
  },

  vetClinic: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 2,
  },

  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  distanceText: {
    marginLeft: 4,
    fontSize: 13,
    color: Colors.textMuted,
  },

  activeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#16A34A',
    borderRadius: Radius.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
    backgroundColor: Colors.white,
  },

  activeButtonText: {
    color: '#16A34A',
    fontWeight: '600',
    fontSize: 14,
  },

  shareButton: {
    borderRadius: Radius.md,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shareButtonText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 14,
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
    color: '#16A34A',
    fontSize: 13,
    fontWeight: '500',
  },

  revokeText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '500',
  },
});