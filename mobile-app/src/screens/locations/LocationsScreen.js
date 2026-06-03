import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Linking,
  Platform,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';

const LOCATIONS = [
  {
    id: 'montrose',
    name: 'Flagship Montrose',
    address: '4416 Montrose Blvd, Houston, TX 77006',
    hours: '11 AM - 12 AM Daily',
    phone: '(713) 555-0123',
    features: ['Dine-in', 'Drive-thru', 'Pickup', 'Delivery'],
    status: 'Open',
    coordinates: { lat: 29.7335, lng: -95.3914 },
    emoji: '🏙️',
  },
  {
    id: 'spring',
    name: 'Spring / North Houston',
    address: '2111 Spring Cypress Rd, Spring, TX 77388',
    hours: '11 AM - 10 PM Daily',
    phone: '(281) 555-0124',
    features: ['Dine-in', 'Pickup', 'Delivery'],
    status: 'Open',
    coordinates: { lat: 30.0799, lng: -95.4172 },
    emoji: '🌲',
  },
  {
    id: 'missouri-city',
    name: 'Missouri City / SW Houston',
    address: '6200 Hwy 6, Missouri City, TX 77459',
    hours: '11 AM - 10 PM Daily',
    phone: '(832) 555-0125',
    features: ['Dine-in', 'Pickup', 'Delivery'],
    status: 'Open',
    coordinates: { lat: 29.5602, lng: -95.5414 },
    emoji: '🛣️',
  },
];

export default function LocationsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);

  const filteredLocations = useMemo(() => {
    if (!searchQuery.trim()) return LOCATIONS;
    const query = searchQuery.toLowerCase();
    return LOCATIONS.filter(loc => 
      loc.name.toLowerCase().includes(query) || 
      loc.address.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const openInMaps = (location) => {
    const scheme = Platform.select({ ios: 'maps:0,0?q=', android: 'geo:0,0?q=' });
    const latLng = `${location.coordinates.lat},${location.coordinates.lng}`;
    const label = location.name;
    const url = Platform.select({
      ios: `${scheme}${label}@${latLng}`,
      android: `${scheme}${latLng}(${label})`,
    });

    Linking.openURL(url);
  };

  const callLocation = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image 
        source={require('../../../assets/images/location.avif')} 
        style={styles.heroImage} 
        contentFit="cover"
      />
      {/* Search Bar */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search city or zip..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView style={styles.listArea} showsVerticalScrollIndicator={false}>
        {/* Map Placeholder */}
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapEmoji}>🗺️</Text>
          <Text style={styles.mapText}>Interactive Map Coming Soon</Text>
          <View style={styles.mapOverlay}>
            <Text style={styles.locationCount}>{filteredLocations.length} Locations Found</Text>
          </View>
        </View>

        <View style={styles.listContent}>
          <Text style={styles.title}>Find a Trill Burgers</Text>
          
          {filteredLocations.map((loc) => (
            <TouchableOpacity
              key={loc.id}
              style={[styles.locationCard, selectedLocation.id === loc.id && styles.selectedCard]}
              onPress={() => setSelectedLocation(loc)}
              activeOpacity={0.9}
            >
              <View style={styles.cardHeader}>
                <View style={styles.locEmojiContainer}>
                  <Text style={styles.locEmoji}>{loc.emoji}</Text>
                </View>
                <View style={styles.headerText}>
                  <Text style={styles.locName}>{loc.name}</Text>
                  <View style={styles.statusRow}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>{loc.status} · Until {loc.hours.split('-')[1]}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardContent}>
                <Text style={styles.addressText}>{loc.address}</Text>
                
                <View style={styles.featuresRow}>
                  {loc.features.map((f, i) => (
                    <View key={i} style={styles.featureTag}>
                      <Text style={styles.featureTagText}>{f}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.actionRow}>
                  <TrillButton
                    title="Directions"
                    variant="secondary"
                    size="small"
                    onPress={() => openInMaps(loc)}
                    style={styles.actionBtn}
                  />
                  <TrillButton
                    title="Call"
                    variant="ghost"
                    size="small"
                    onPress={() => callLocation(loc.phone)}
                    style={styles.actionBtn}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}

          {filteredLocations.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📍</Text>
              <Text style={styles.emptyTitle}>No locations found</Text>
              <Text style={styles.emptyText}>Try searching for a different area.</Text>
            </View>
          )}
          
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Coming Soon 🚀</Text>
            <Text style={styles.infoText}>
              We're expanding! New locations in Pearland, Katy, and The Woodlands are opening later this year. 
              Keep it Trill!
            </Text>
          </View>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroImage: {
    width: '100%',
    height: 150,
  },
  header: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    height: 44,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  searchIcon: { fontSize: 16, marginRight: SPACING.sm },
  searchInput: { flex: 1, color: COLORS.textPrimary, fontSize: FONT_SIZES.bodySmall },
  clearIcon: { fontSize: 16, color: COLORS.textMuted, padding: 4 },
  mapPlaceholder: {
    height: 180,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  mapEmoji: { fontSize: 48, marginBottom: SPACING.sm },
  mapText: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, fontWeight: '600' },
  mapOverlay: { position: 'absolute', bottom: SPACING.md, backgroundColor: COLORS.overlay, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADII.full },
  locationCount: { color: COLORS.white, fontSize: 10, fontWeight: '800' },
  listArea: { flex: 1 },
  listContent: { padding: SPACING.md },
  title: { fontSize: FONT_SIZES.h4, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.lg },
  locationCard: { backgroundColor: COLORS.card, borderRadius: RADII.lg, padding: SPACING.lg, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.cardBorder, ...SHADOWS.small },
  selectedCard: { borderColor: COLORS.primary, borderWidth: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  locEmojiContainer: { width: 44, height: 44, borderRadius: RADII.md, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.md },
  locEmoji: { fontSize: 24 },
  headerText: { flex: 1 },
  locName: { fontSize: FONT_SIZES.body, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 2 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success, marginRight: 6 },
  statusText: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, fontWeight: '600' },
  cardContent: { gap: SPACING.md },
  addressText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, lineHeight: 20 },
  featuresRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  featureTag: { backgroundColor: COLORS.surface, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, borderWidth: 1, borderColor: COLORS.cardBorder },
  featureTagText: { fontSize: 10, color: COLORS.textMuted, fontWeight: '700', textTransform: 'uppercase' },
  actionRow: { flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.xs },
  actionBtn: { flex: 1 },
  emptyState: { alignItems: 'center', paddingVertical: SPACING.xxl },
  emptyEmoji: { fontSize: 48, marginBottom: SPACING.md },
  emptyTitle: { fontSize: FONT_SIZES.h5, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 4 },
  emptyText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textMuted },
  infoBox: { marginTop: SPACING.lg, padding: SPACING.lg, backgroundColor: COLORS.primary + '10', borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.primary + '30' },
  infoTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.primary, marginBottom: 4 },
  infoText: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, lineHeight: 18 },
});
