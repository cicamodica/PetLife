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
    <View style={styles.vetCard}>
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
  );
}

const styles = StyleSheet.create({
  vetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    marginTop: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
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
    color: '#111827',
  },
  vetClinic: {
    fontSize: 14,
    color: '#4B5563',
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
    color: '#6B7280',
  },
  activeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#16A34A',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
    backgroundColor: '#FFFFFF',
  },
  activeButtonText: {
    color: '#16A34A',
    fontWeight: '600',
    fontSize: 14,
  },
  shareButton: {
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  vetFooter: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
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