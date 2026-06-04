import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
  Text,
} from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES } from '../theme';

const { width, height } = Dimensions.get('window');

// Floating particle component for the background ambience
function FloatingParticle({ delay, startX, startY, size, duration }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0.6, duration: duration * 0.3, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: -60, duration: duration, useNativeDriver: true }),
        ]),
        Animated.timing(opacity, { toValue: 0, duration: duration * 0.2, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: startX,
        top: startY,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: COLORS.primary,
        opacity,
        transform: [{ translateY }],
      }}
    />
  );
}

export default function WelcomeScreen({ onFinish }) {
  // Background
  const bgScale = useRef(new Animated.Value(1.15)).current;
  const bgOpacity = useRef(new Animated.Value(0)).current;

  // Pulsing ring behind logo
  const ringScale = useRef(new Animated.Value(0.5)).current;
  const ringOpacity = useRef(new Animated.Value(0)).current;

  // Logo
  const logoScale = useRef(new Animated.Value(0.6)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  // Gold line
  const goldLineWidth = useRef(new Animated.Value(0)).current;

  // Main title
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(40)).current;
  const titleScale = useRef(new Animated.Value(0.8)).current;

  // Subtitle
  const subOpacity = useRef(new Animated.Value(0)).current;

  // Badge
  const badgeOpacity = useRef(new Animated.Value(0)).current;
  const badgeScale = useRef(new Animated.Value(0.8)).current;

  // Shimmer on gold line
  const shimmerPos = useRef(new Animated.Value(-1)).current;

  // Final fade
  const fadeOut = useRef(new Animated.Value(1)).current;

  // Corner marks
  const cornerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Start the pulsing ring loop
    const ringPulse = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 1.3, duration: 1500, useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0, duration: 1500, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(ringScale, { toValue: 0.5, duration: 0, useNativeDriver: true }),
          Animated.timing(ringOpacity, { toValue: 0.4, duration: 0, useNativeDriver: true }),
        ]),
      ])
    );

    // Shimmer on gold line
    const shimmerLoop = Animated.loop(
      Animated.timing(shimmerPos, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: false,
      })
    );

    // Main sequence
    Animated.sequence([
      // 1. Background fades in with slow zoom
      Animated.parallel([
        Animated.timing(bgOpacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(bgScale, {
          toValue: 1,
          duration: 2500,
          useNativeDriver: true,
        }),
      ]),

      // 2. Logo appears with spring bounce
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      // 3. Gold line draws across
      Animated.timing(goldLineWidth, {
        toValue: 1,
        duration: 600,
        useNativeDriver: false,
      }),

      // 4. Title slams in with scale + translate
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(titleY, {
          toValue: 0,
          tension: 100,
          friction: 10,
          useNativeDriver: true,
        }),
        Animated.spring(titleScale, {
          toValue: 1,
          tension: 100,
          friction: 10,
          useNativeDriver: true,
        }),
      ]),

      // 5. Subtitle fades in
      Animated.timing(subOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),

      // 6. Badge bounces in
      Animated.delay(100),
      Animated.parallel([
        Animated.timing(badgeOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(badgeScale, {
          toValue: 1,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),

      // 7. Corner marks
      Animated.timing(cornerOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),

      // Hold for a beat
      Animated.delay(1000),

      // 8. Fade out everything
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      ringPulse.stop();
      shimmerLoop.stop();
      if (onFinish) onFinish();
    });

    // Start ring pulse after logo appears (delayed)
    setTimeout(() => {
      ringOpacity.setValue(0.4);
      ringPulse.start();
    }, 1200);

    // Start shimmer after gold line
    setTimeout(() => shimmerLoop.start(), 2200);
  }, []);

  // Particles data
  const particles = [
    { delay: 200, startX: width * 0.1, startY: height * 0.7, size: 3, duration: 3000 },
    { delay: 800, startX: width * 0.3, startY: height * 0.8, size: 2, duration: 2500 },
    { delay: 400, startX: width * 0.6, startY: height * 0.75, size: 4, duration: 3500 },
    { delay: 1000, startX: width * 0.8, startY: height * 0.65, size: 2, duration: 2800 },
    { delay: 600, startX: width * 0.5, startY: height * 0.85, size: 3, duration: 3200 },
    { delay: 300, startX: width * 0.15, startY: height * 0.6, size: 2, duration: 2600 },
    { delay: 900, startX: width * 0.9, startY: height * 0.7, size: 3, duration: 3100 },
    { delay: 500, startX: width * 0.4, startY: height * 0.9, size: 2, duration: 2700 },
  ];

  return (
    <Animated.View style={[styles.container, { opacity: fadeOut }]}>
      <StatusBar hidden />

      {/* Background image with slow zoom */}
      <Animated.Image
        source={require('../../assets/images/hero section bg.avif')}
        style={[
          styles.bgImage,
          {
            opacity: bgOpacity,
            transform: [{ scale: bgScale }],
          },
        ]}
        resizeMode="cover"
      />

      {/* Dark overlay with slight gradient feel */}
      <View style={styles.overlay} />

      {/* Gold accent strips */}
      <View style={styles.goldStripLeft} />
      <View style={styles.goldStripRight} />
      <View style={styles.goldStripTop} />
      <View style={styles.goldStripBottom} />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Main content */}
      <View style={styles.content}>
        {/* Pulsing gold ring behind logo */}
        <Animated.View style={[
          styles.pulseRing,
          {
            opacity: ringOpacity,
            transform: [{ scale: ringScale }],
          },
        ]} />

        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <View style={styles.logoMask}>
            <Image
              source={require('../../assets/images/logo.jpg')}
              style={styles.logo}
              contentFit="contain"
            />
          </View>
        </Animated.View>

        {/* Animated gold line with shimmer */}
        <View style={styles.goldLineContainer}>
          <Animated.View
            style={[
              styles.goldLine,
              {
                width: goldLineWidth.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 220],
                }),
              },
            ]}
          />
          {/* Shimmer overlay */}
          <Animated.View
            style={[
              styles.shimmer,
              {
                opacity: goldLineWidth.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, 0, 0.6],
                }),
                transform: [{
                  translateX: shimmerPos.interpolate({
                    inputRange: [-1, 1],
                    outputRange: [-100, 250],
                  }),
                }],
              },
            ]}
          />
        </View>

        {/* KEEP IT TRILL */}
        <Animated.View
          style={{
            opacity: titleOpacity,
            transform: [
              { translateY: titleY },
              { scale: titleScale },
            ],
          }}
        >
          <Text style={styles.mainTitle}>KEEP IT TRILL</Text>
        </Animated.View>

        {/* EST. 2021 */}
        <Animated.View style={{ opacity: subOpacity }}>
          <Text style={styles.subTitle}>EST. 2021 • HOUSTON, TX</Text>
        </Animated.View>

        {/* Award badge */}
        <Animated.View style={[
          styles.badge,
          {
            opacity: badgeOpacity,
            transform: [{ scale: badgeScale }],
          },
        ]}>
          <View style={styles.badgeInner}>
            {/* Trophy icon instead of emoji */}
            <View style={styles.trophyIcon}>
              <View style={styles.trophyCup} />
              <View style={styles.trophyStem} />
              <View style={styles.trophyBase} />
            </View>
            <Text style={styles.badgeTop}>BEST BURGER IN AMERICA</Text>
            <Text style={styles.badgeBottom}>Good Morning America 2022</Text>
          </View>
        </Animated.View>
      </View>

      {/* Corner decorative marks */}
      <Animated.View style={[styles.cornerTL, { opacity: cornerOpacity }]}>
        <View style={styles.cornerLineH} />
        <View style={styles.cornerLineV} />
      </Animated.View>
      <Animated.View style={[styles.cornerTR, { opacity: cornerOpacity }]}>
        <View style={[styles.cornerLineH, { alignSelf: 'flex-end' }]} />
        <View style={[styles.cornerLineV, { alignSelf: 'flex-end' }]} />
      </Animated.View>
      <Animated.View style={[styles.cornerBL, { opacity: cornerOpacity }]}>
        <View style={styles.cornerLineV} />
        <View style={styles.cornerLineH} />
      </Animated.View>
      <Animated.View style={[styles.cornerBR, { opacity: cornerOpacity }]}>
        <View style={[styles.cornerLineV, { alignSelf: 'flex-end' }]} />
        <View style={[styles.cornerLineH, { alignSelf: 'flex-end' }]} />
      </Animated.View>

      {/* Bottom brand mark */}
      <Animated.View style={[styles.bottomMark, { opacity: cornerOpacity }]}>
        <View style={styles.bottomAccent} />
        <Text style={styles.bottomText}>HOUSTON MADE</Text>
        <View style={styles.bottomAccent} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    backgroundColor: '#000000',
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.75)',
  },

  // Gold accent strips on all edges
  goldStripLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: COLORS.primary,
    zIndex: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  goldStripRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: COLORS.primary,
    zIndex: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  goldStripTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 4,
    backgroundColor: COLORS.primary,
    zIndex: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  goldStripBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
    backgroundColor: COLORS.primary,
    zIndex: 10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },

  // Pulsing ring
  pulseRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  // Logo with dark container to mask white background
  logoContainer: {
    marginBottom: 36,
  },
  logoMask: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.3)',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: {
    width: width * 0.65,
    height: 140,
    borderRadius: 12,
  },

  // Gold line with shimmer
  goldLineContainer: {
    height: 3,
    marginBottom: 32,
    overflow: 'hidden',
    alignItems: 'center',
  },
  goldLine: {
    height: 3,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 5,
  },
  shimmer: {
    position: 'absolute',
    width: 40,
    height: 3,
    backgroundColor: '#fff',
    borderRadius: 2,
  },

  // Title
  mainTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 14,
    textAlign: 'center',
    textShadowColor: 'rgba(212, 168, 75, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 6,
    textAlign: 'center',
    marginBottom: 8,
    opacity: 0.9,
  },

  // Award badge
  badge: {
    marginTop: 28,
    alignItems: 'center',
  },
  badgeInner: {
    alignItems: 'center',
    backgroundColor: 'rgba(212, 168, 75, 0.1)',
    paddingHorizontal: 28,
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.35)',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },

  // Mini trophy icon (replaces emoji)
  trophyIcon: {
    alignItems: 'center',
    marginBottom: 8,
  },
  trophyCup: {
    width: 20,
    height: 14,
    borderWidth: 2,
    borderTopWidth: 0,
    borderColor: COLORS.primary,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  trophyStem: {
    width: 2,
    height: 5,
    backgroundColor: COLORS.primary,
  },
  trophyBase: {
    width: 14,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
  },

  badgeTop: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 2,
  },
  badgeBottom: {
    fontSize: 10,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 4,
    letterSpacing: 1,
  },

  // Corner decorative marks
  cornerTL: {
    position: 'absolute',
    top: 28,
    left: 20,
  },
  cornerTR: {
    position: 'absolute',
    top: 28,
    right: 20,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 80,
    left: 20,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 80,
    right: 20,
  },
  cornerLineH: {
    width: 24,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },
  cornerLineV: {
    width: 2,
    height: 24,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },

  // Bottom brand mark
  bottomMark: {
    position: 'absolute',
    bottom: 42,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bottomAccent: {
    width: 20,
    height: 1,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },
  bottomText: {
    fontSize: 10,
    color: COLORS.primary,
    letterSpacing: 4,
    fontWeight: '700',
    opacity: 0.7,
  },
});