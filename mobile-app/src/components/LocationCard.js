import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../theme';
import { getLocationStatus } from '../data/locations';

export default function LocationCard({ location, onPress, onDirections }) {
  const status = getLocationStatus(location);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.nameRow}>
          <Text style={styles.flagIcon}>
            {location.isFlagship ? '🏴' : '📍'}
          </Text>
          <View style={styles.nameCol}>
            <Text style={styles.name}>{location.name}</Text>
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, status.isOpen ? styles.open : styles.closed]} />
              <Text style={[styles.statusText, status.isOpen ? styles.openText : styles.closedText]}>
                {status.isOpen ? 'Open Now' : 'Closed'}
              </Text>
              {status.isOpen && (
                <Text style={styles.hoursText}>
                  · Closes {status.hours.close}
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.address}>{location.address}</Text>
        <Text style={styles.city}>{location.city}, {location.state} {location.zip}</Text>
        <Text style={styles.phone}>{location.phone}</Text>
      </View>

      <View style={styles.features}>
        {location.features.map((feature, i) => (
          <View key={i} style={styles.featureTag}>
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.directionsBtn} onPress={onDirections}>
          <Text style={styles.directionsText}>🗺️ Get Directions</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADII.md,
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.xs,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.small,
  },
  header: {
    marginBottom: SPACING.sm,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  flagIcon: {
    fontSize: 24,
  },
  nameCol: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZES.h5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  open: {
    backgroundColor: COLORS.success,
  },
  closed: {
    backgroundColor: COLORS.error,
  },
  statusText: {
    fontSize: FONT_SIZES.caption,
    fontWeight: '600',
  },
  openText: {
    color: COLORS.success,
  },
  closedText: {
    color: COLORS.error,
  },
  hoursText: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textMuted,
  },
  info: {
    marginBottom: SPACING.sm,
  },
  address: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
  },
  city: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
  },
  phone: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  featureTag: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADII.sm,
  },
  featureText: {
    fontSize: FONT_SIZES.tiny,
    color: COLORS.textMuted,
  },
  actions: {
    flexDirection: 'row',
  },
  directionsBtn: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  directionsText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
