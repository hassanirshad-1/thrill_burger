import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Pressable, Animated } from 'react-native';
import { Image } from 'expo-image';
import { COLORS, SPACING, RADII, SHADOWS } from '../theme';

const { width } = Dimensions.get('window');

export default function HeroBanner({ onPress }) {
  // Animations
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(30)).current;
  const accentWidth = useRef(new Animated.Value(0)).current;
  const badgeScale = useRef(new Animated.Value(0.8)).current;
  const badgeOpacity = useRef(new Animated.Value(0)).current;
  const ctaPulse = useRef(new Animated.Value(1)).current;
  const imageScale = useRef(new Animated.Value(1.05)).current;

  useEffect(() => {
    // Slow zoom on background image
    Animated.timing(imageScale, {
      toValue: 1,
      duration: 8000,
      useNativeDriver: true,
    }).start();

    // Content reveal sequence
    Animated.sequence([
      Animated.delay(300),
      // Fade in content
      Animated.parallel([
        Animated.timing(fadeIn, { toValue: 1, duration: 600, useNativeDriver: true }),
        Animated.spring(slideUp, { toValue: 0, tension: 60, friction: 12, useNativeDriver: true }),
      ]),
      // Draw accent line
      Animated.timing(accentWidth, { toValue: 1, duration: 500, useNativeDriver: false }),
      // Badge entrance
      Animated.parallel([
        Animated.timing(badgeOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.spring(badgeScale, { toValue: 1, tension: 80, friction: 8, useNativeDriver: true }),
      ]),
    ]).start();

    // CTA pulse loop
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(ctaPulse, { toValue: 1.05, duration: 1200, useNativeDriver: true }),
        Animated.timing(ctaPulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        {/* Full-bleed background with slow zoom */}
        <Animated.View style={[styles.bgWrap, { transform: [{ scale: imageScale }] }]}>
          <Image
            source={require('../../assets/images/hero section bg.avif')}
            style={styles.bgImage}
            contentFit="cover"
            transition={800}
          />
        </Animated.View>

        {/* Gradient overlay — dark at bottom, lighter at top */}
        <View style={styles.gradientTop} />
        <View style={styles.gradientBottom} />

        {/* Gold accent border */}
        <View style={styles.borderAccentTop} />
        <View style={styles.borderAccentBottom} />

        {/* Hero Content */}
        <View style={styles.content}>
          {/* Top section — small label */}
          <Animated.View style={[styles.topLabel, { opacity: fadeIn }]}>
            <View style={styles.labelDot} />
            <Text style={styles.labelText}>HOUSTON, TX</Text>
          </Animated.View>

          {/* Main typography */}
          <Animated.View style={{
            opacity: fadeIn,
            transform: [{ translateY: slideUp }],
          }}>
            <Text style={styles.headline}>TRILL</Text>
            <Text style={styles.subline}>BURGERS</Text>
          </Animated.View>

          {/* Animated accent line */}
          <View style={styles.accentLineWrap}>
            <Animated.View style={[
              styles.accentLine,
              {
                width: accentWidth.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 80],
                }),
              },
            ]} />
          </View>

          {/* Tagline */}
          <Animated.View style={{ opacity: fadeIn }}>
            <Text style={styles.tagline}>SMASHED TO PERFECTION</Text>
          </Animated.View>

          {/* Bottom section */}
          <View style={styles.bottomContent}>
            {/* Award badge — glassmorphic */}
            <Animated.View style={[
              styles.awardBadge,
              {
                opacity: badgeOpacity,
                transform: [{ scale: badgeScale }],
              },
            ]}>
              <View style={styles.trophyIcon}>
                <View style={styles.trophyCup} />
                <View style={styles.trophyStem} />
                <View style={styles.trophyBase} />
              </View>
              <View>
                <Text style={styles.awardTitle}>BEST BURGER IN AMERICA</Text>
                <Text style={styles.awardSub}>Good Morning America 2022</Text>
              </View>
            </Animated.View>

            {/* CTA Button */}
            <Animated.View style={[
              styles.ctaButton,
              { transform: [{ scale: ctaPulse }] },
            ]}>
              <Text style={styles.ctaText}>ORDER NOW</Text>
              <View style={styles.ctaArrow}>
                <View style={styles.arrowLine} />
                <View style={styles.arrowHead} />
              </View>
            </Animated.View>
          </View>
        </View>

        {/* Bun B cutout on the right */}
        <View style={styles.bunBContainer}>
          <View style={styles.bunBFrame}>
            <Image
              source={require('../../assets/images/owner showing menu.avif')}
              style={styles.bunBImage}
              contentFit="cover"
              transition={500}
            />
          </View>
          {/* Gold ring accent behind Bun B */}
          <View style={styles.bunBRing} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width - SPACING.md * 2,
    height: 440,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.md,
    ...SHADOWS.large,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.2)',
  },

  // Background
  bgWrap: {
    ...StyleSheet.absoluteFillObject,
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },

  // Gradient overlays
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },

  // Gold border accents
  borderAccentTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    zIndex: 5,
  },
  borderAccentBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    zIndex: 5,
  },

  // Content
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    justifyContent: 'space-between',
    zIndex: 2,
  },

  // Top label
  topLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  labelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  labelText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 3,
    opacity: 0.9,
  },

  // Headlines
  headline: {
    fontSize: 64,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 12,
    lineHeight: 68,
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 16,
  },
  subline: {
    fontSize: 42,
    fontWeight: '300',
    color: COLORS.primary,
    letterSpacing: 10,
    lineHeight: 46,
    marginTop: 2,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 12,
  },

  // Accent line
  accentLineWrap: {
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  accentLine: {
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },

  // Tagline
  tagline: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 3,
    opacity: 0.9,
  },

  // Bottom content
  bottomContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: SPACING.md,
  },

  // Award badge
  awardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 168, 75, 0.12)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.3)',
    gap: 10,
    maxWidth: '60%',
  },
  trophyIcon: {
    alignItems: 'center',
  },
  trophyCup: {
    width: 16,
    height: 11,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: COLORS.primary,
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
  },
  trophyStem: {
    width: 2,
    height: 4,
    backgroundColor: COLORS.primary,
  },
  trophyBase: {
    width: 10,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
  },
  awardTitle: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1.5,
  },
  awardSub: {
    fontSize: 8,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 2,
    letterSpacing: 0.5,
  },

  // CTA Button
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    gap: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.black,
    letterSpacing: 2,
  },
  ctaArrow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowLine: {
    width: 12,
    height: 2,
    backgroundColor: COLORS.black,
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderTopWidth: 5,
    borderBottomWidth: 5,
    borderLeftWidth: 6,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: COLORS.black,
    marginLeft: -1,
  },

  // Bun B cutout
  bunBContainer: {
    position: 'absolute',
    right: -10,
    bottom: 30,
    width: width * 0.42,
    height: '75%',
    zIndex: 1,
  },
  bunBFrame: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 60,
    overflow: 'hidden',
    borderLeftWidth: 3,
    borderTopWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.3)',
  },
  bunBImage: {
    width: '100%',
    height: '100%',
  },
  bunBRing: {
    position: 'absolute',
    top: -10,
    left: -10,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(212, 168, 75, 0.2)',
  },
});
