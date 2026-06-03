import React from 'react';
import { View, StyleSheet, ScrollView, Text, Linking, TouchableOpacity, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';
import BrandStoryScreen from './BrandStoryScreen';

const { width } = Dimensions.get('window');

// Re-export BrandStoryScreen
export { BrandStoryScreen };

const GALLERY_IMAGES = [
  { id: '1', source: require('../../../assets/images/owner showing menu.avif'), title: 'Bun B showing the menu' },
  { id: '2', source: require('../../../assets/images/about us 2.jpg'), title: 'Trill Vibes' },
  { id: '3', source: require('../../../assets/images/about us 3.jpg'), title: 'Houston Culture' },
  { id: '4', source: require('../../../assets/images/hero section bg.avif'), title: 'The Smash Technique' },
];

export const GalleryScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Gallery</Text>
      <View style={styles.galleryGrid}>
        {GALLERY_IMAGES.map((img) => (
          <View key={img.id} style={styles.galleryItem}>
            <Image source={img.source} style={styles.galleryImage} contentFit="cover" />
            <View style={styles.galleryOverlay}>
              <Text style={styles.galleryTitle}>{img.title}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  </SafeAreaView>
);

export const EventsScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Events & Festivals</Text>
      <View style={styles.card}>
        <Text style={styles.cardEmoji}>🎵</Text>
        <Text style={styles.cardText}>Check out where TRILL will be next! We're hitting festivals nationwide.</Text>
      </View>
    </ScrollView>
  </SafeAreaView>
);

export const SupportScreen = () => (
  <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Support</Text>
      <View style={styles.card}>
        <Text style={styles.cardEmoji}>💬</Text>
        <Text style={styles.cardText}>Customer support chat coming soon. For urgent matters, please contact your local store.</Text>
      </View>
    </ScrollView>
  </SafeAreaView>
);

export const MerchandiseScreen = () => {
  const openTrillStore = () => {
    Linking.openURL('https://www.trillstore.com');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Trill Merch</Text>
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>👕</Text>
          <Text style={styles.heroTitle}>Keep It Trill</Text>
          <Text style={styles.heroText}>Official merchandise available at trillstore.com</Text>
          <TrillButton
            title="Visit Trill Store →"
            variant="primary"
            size="medium"
            onPress={openTrillStore}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.h3,
    fontWeight: '900',
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  galleryItem: {
    width: (width - SPACING.lg * 2 - SPACING.md) / 2,
    height: 200,
    borderRadius: RADII.md,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  galleryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: SPACING.sm,
  },
  galleryTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZES.tiny,
    fontWeight: '600',
    textAlign: 'center',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.md,
  },
  cardEmoji: {
    fontSize: 48,
  },
  cardText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
    lineHeight: 20,
    textAlign: 'center',
  },
  hero: {
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: SPACING.md,
  },
  heroEmoji: { fontSize: 56 },
  heroTitle: { fontSize: FONT_SIZES.h4, fontWeight: '800', color: COLORS.primary },
  heroText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.sm },
});
