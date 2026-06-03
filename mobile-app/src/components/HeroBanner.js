import React from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../theme';

const { width, height } = Dimensions.get('window');

export default function HeroBanner({ onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      {/* Full background: hero section bg */}
      <Image
        source={require('../../assets/images/hero section bg.avif')}
        style={styles.bgImage}
        contentFit="cover"
        transition={800}
      />

      {/* Dark cinematic overlay */}
      <View style={styles.overlay} />

      {/* Gold accent strip on left edge */}
      <View style={styles.goldStripLeft} />
      <View style={styles.goldStripRight} />

      {/* Content */}
      <View style={styles.content}>
        {/* Top: Award badge */}
        <View style={styles.awardBadge}>
          <Text style={styles.awardIcon}>🏆</Text>
          <View style={styles.awardTextWrap}>
            <Text style={styles.awardTitle}>BEST BURGER IN AMERICA</Text>
            <Text style={styles.awardSub}>Good Morning America 2022</Text>
          </View>
        </View>

        {/* Center: Large owner photo */}
        <View style={styles.ownerSection}>
          <Image
            source={require('../../assets/images/owner showing menu.avif')}
            style={styles.ownerImage}
            contentFit="cover"
            transition={600}
          />
          <View style={styles.ownerOverlay} />
        </View>

        {/* Branding block */}
        <View style={styles.brandBlock}>
          <View style={styles.dividerLine} />
          <Text style={styles.title}>TRILL</Text>
          <Text style={styles.subtitle}>BURGERS</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Bottom: Bun B info + Houston Made */}
        <View style={styles.bottomRow}>
          <View style={styles.bunBAvatarWrap}>
            <Image
              source={require('../../assets/images/Bun B Photo.avif')}
              style={styles.bunBAvatar}
              contentFit="cover"
              transition={500}
            />
            <View style={styles.bunBAvatarBorder} />
          </View>
          <View style={styles.bunBInfo}>
            <Text style={styles.bunBName}>BUN B</Text>
            <Text style={styles.bunBRole}>Chief Burger Officer</Text>
          </View>
          <View style={styles.houstonTagWrap}>
            <Text style={styles.houstonTag}>HOUSTON MADE</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width - SPACING.md * 2,
    height: 480,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    ...SHADOWS.large,
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  goldStripLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: COLORS.primary,
    zIndex: 10,
  },
  goldStripRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: COLORS.primary,
    zIndex: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  awardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 168, 75, 0.95)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
    gap: 10,
    ...SHADOWS.medium,
  },
  awardIcon: {
    fontSize: 22,
  },
  awardTextWrap: {},
  awardTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.black,
    letterSpacing: 1.5,
  },
  awardSub: {
    fontSize: 9,
    fontWeight: '600',
    color: 'rgba(0,0,0,0.6)',
    marginTop: 1,
  },
  ownerSection: {
    flex: 1,
    marginVertical: SPACING.md,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.primary,
    ...SHADOWS.medium,
  },
  ownerImage: {
    width: '100%',
    height: '100%',
  },
  ownerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  brandBlock: {
    alignItems: 'center',
    gap: 4,
  },
  dividerLine: {
    width: 60,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.7,
  },
  title: {
    fontSize: 56,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 14,
    lineHeight: 58,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 40,
    fontWeight: '300',
    color: COLORS.primary,
    letterSpacing: 18,
    lineHeight: 44,
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  bunBAvatarWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    position: 'relative',
  },
  bunBAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  bunBAvatarBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  bunBInfo: {
    flex: 1,
    marginLeft: SPACING.sm,
  },
  bunBName: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 1,
  },
  bunBRole: {
    fontSize: 10,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 1,
  },
  houstonTagWrap: {
    backgroundColor: 'rgba(212, 168, 75, 0.2)',
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  houstonTag: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 3,
  },
});
