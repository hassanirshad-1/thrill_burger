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
import { COLORS } from '../theme';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ onFinish }) {
  const bgScale = useRef(new Animated.Value(1.2)).current;
  const bgOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.4)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(40)).current;
  const lineWidth = useRef(new Animated.Value(0)).current;
  const badgeOpacity = useRef(new Animated.Value(0)).current;
  const fadeOut = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.sequence([
      // 1. Background image fades in and zooms out
      Animated.parallel([
        Animated.timing(bgOpacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.spring(bgScale, {
          toValue: 1,
          tension: 30,
          friction: 8,
          useNativeDriver: true,
        }),
      ]),
      // 2. Logo fades in and pops
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(300),
      // 3. Line draws and text appears
      Animated.parallel([
        Animated.timing(lineWidth, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }),
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(textY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(200),
      // 4. Badge appears
      Animated.timing(badgeOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.delay(1400),
      // 5. Fade out
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (onFinish) onFinish();
    });
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeOut }]}>
      <StatusBar hidden />

      {/* Background Image */}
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

      {/* Dark Gradient Overlay */}
      <View style={styles.overlay} />

      {/* Gold accent line on the side */}
      <View style={styles.sideAccent} />

      {/* Content */}
      <View style={styles.content}>
        {/* Logo */}
        <Animated.View
          style={{
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          }}
        >
          <Image
            source={require('../../assets/images/logo.jpg')}
            style={styles.logo}
            contentFit="contain"
          />
        </Animated.View>

        {/* Gold Line */}
        <Animated.View
          style={[
            styles.goldLine,
            {
              width: lineWidth.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 120],
              }),
            },
          ]}
        />

        {/* Tagline */}
        <Animated.View
          style={{
            opacity: textOpacity,
            transform: [{ translateY: textY }],
          }}
        >
          <Text style={styles.tagline}>KEEP IT TRILL</Text>
          <Text style={styles.subtagline}>HOUSTON MADE</Text>
        </Animated.View>

        {/* Award Badge */}
        <Animated.View style={[styles.badge, { opacity: badgeOpacity }]}>
          <Text style={styles.badgeText}>BEST BURGER IN AMERICA</Text>
          <Text style={styles.badgeSubtext}>Good Morning America 2022</Text>
        </Animated.View>
      </View>

      {/* Bottom corner logo watermark */}
      <Animated.View style={[styles.cornerMark, { opacity: textOpacity }]}>
        <Text style={styles.cornerText}>est. 2021</Text>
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
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  sideAccent: {
    position: 'absolute',
    left: 0,
    top: '25%',
    bottom: '25%',
    width: 4,
    backgroundColor: COLORS.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logo: {
    width: width * 0.6,
    height: 140,
    marginBottom: 24,
  },
  goldLine: {
    height: 2,
    backgroundColor: COLORS.primary,
    marginBottom: 24,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 10,
    textAlign: 'center',
  },
  subtagline: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    letterSpacing: 6,
    marginTop: 8,
    textAlign: 'center',
  },
  badge: {
    marginTop: 48,
    alignItems: 'center',
    backgroundColor: 'rgba(212, 168, 75, 0.12)',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.25)',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 2,
  },
  badgeSubtext: {
    fontSize: 9,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginTop: 4,
  },
  cornerMark: {
    position: 'absolute',
    bottom: 60,
    right: 30,
  },
  cornerText: {
    fontSize: 10,
    color: COLORS.textMuted,
    letterSpacing: 3,
    fontWeight: '500',
  },
});
