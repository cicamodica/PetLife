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
  statusText?: string;
  permissionText?: string;
  actionText?: string;
};

export function VetCard({
  name,
  clinic,
  distance,
  avatar,
  statusText = 'Ativo',
  permissionText = '✓ Permissão concedida',
  actionText = 'Revogar',
}: VetCardProps) {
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

        <View style={styles.activeButton}>
          <CheckIcon />
          <Text style={styles.activeButtonText}>{statusText}</Text>
        </View>
      </View>

      <View style={styles.vetFooter}>
        <Text style={styles.permissionText}>{permissionText}</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.revokeText}>{actionText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  vetCard: {
    marginTop: 18,
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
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
  },
  activeButtonText: {
    color: '#16A34A',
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