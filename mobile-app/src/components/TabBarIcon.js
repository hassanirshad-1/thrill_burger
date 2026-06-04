import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../theme';

/**
 * Custom tab bar icons built with pure React Native Views.
 * No external icon library needed — each icon is hand-crafted
 * to match the Trill Burgers premium brand aesthetic.
 */

// ─── HOME ICON ───────────────────────────────────────────
function HomeIcon({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Roof / Triangle */}
      <View style={{
        width: 0,
        height: 0,
        borderLeftWidth: size * 0.45,
        borderRightWidth: size * 0.45,
        borderBottomWidth: size * 0.35,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: color,
        marginBottom: -1,
      }} />
      {/* House body */}
      <View style={{
        width: size * 0.65,
        height: size * 0.4,
        backgroundColor: 'transparent',
        borderWidth: 2.5,
        borderTopWidth: 0,
        borderColor: color,
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 3,
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}>
        {/* Door */}
        <View style={{
          width: size * 0.22,
          height: size * 0.22,
          backgroundColor: color,
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
        }} />
      </View>
    </View>
  );
}

// ─── BURGER/MENU ICON ────────────────────────────────────
function BurgerIcon({ color, size }) {
  const bw = size * 0.7;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Top bun */}
      <View style={{
        width: bw,
        height: size * 0.2,
        backgroundColor: color,
        borderTopLeftRadius: bw / 2,
        borderTopRightRadius: bw / 2,
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
      }} />
      {/* Lettuce/Sauce layer */}
      <View style={{
        width: bw * 1.05,
        height: 3,
        backgroundColor: color,
        marginVertical: 2,
        borderRadius: 2,
        opacity: 0.6,
      }} />
      {/* Patty */}
      <View style={{
        width: bw * 0.95,
        height: size * 0.14,
        backgroundColor: color,
        borderRadius: 3,
      }} />
      {/* Cheese drip effect */}
      <View style={{
        width: bw * 1.05,
        height: 3,
        backgroundColor: color,
        marginVertical: 2,
        borderRadius: 2,
        opacity: 0.6,
      }} />
      {/* Bottom bun */}
      <View style={{
        width: bw,
        height: size * 0.15,
        backgroundColor: color,
        borderBottomLeftRadius: bw / 2,
        borderBottomRightRadius: bw / 2,
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
      }} />
    </View>
  );
}

// ─── LOCATION PIN ICON ───────────────────────────────────
function LocationIcon({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Pin head */}
      <View style={{
        width: size * 0.55,
        height: size * 0.55,
        borderRadius: size * 0.275,
        borderWidth: 2.5,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: -3,
      }}>
        {/* Inner dot */}
        <View style={{
          width: size * 0.18,
          height: size * 0.18,
          borderRadius: size * 0.09,
          backgroundColor: color,
        }} />
      </View>
      {/* Pin point */}
      <View style={{
        width: 0,
        height: 0,
        borderLeftWidth: size * 0.13,
        borderRightWidth: size * 0.13,
        borderTopWidth: size * 0.2,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: color,
      }} />
    </View>
  );
}

// ─── ORDERS/RECEIPT ICON ─────────────────────────────────
function OrdersIcon({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Receipt body */}
      <View style={{
        width: size * 0.55,
        height: size * 0.72,
        borderWidth: 2.5,
        borderColor: color,
        borderTopLeftRadius: 4,
        borderTopRightRadius: 4,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        padding: size * 0.08,
        justifyContent: 'space-evenly',
      }}>
        {/* Line items */}
        <View style={{ width: '100%', height: 2, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ width: '70%', height: 2, backgroundColor: color, borderRadius: 1, opacity: 0.6 }} />
        <View style={{ width: '85%', height: 2, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ width: '50%', height: 2, backgroundColor: color, borderRadius: 1, opacity: 0.6 }} />
      </View>
      {/* Torn bottom edge */}
      <View style={{ flexDirection: 'row', marginTop: -1 }}>
        {[...Array(4)].map((_, i) => (
          <View key={i} style={{
            width: 0,
            height: 0,
            borderLeftWidth: size * 0.07,
            borderRightWidth: size * 0.07,
            borderTopWidth: size * 0.06,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderTopColor: color,
          }} />
        ))}
      </View>
    </View>
  );
}

// ─── ACCOUNT/PERSON ICON ─────────────────────────────────
function AccountIcon({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Head */}
      <View style={{
        width: size * 0.32,
        height: size * 0.32,
        borderRadius: size * 0.16,
        borderWidth: 2.5,
        borderColor: color,
        marginBottom: 2,
      }} />
      {/* Body/shoulders */}
      <View style={{
        width: size * 0.6,
        height: size * 0.3,
        borderWidth: 2.5,
        borderBottomWidth: 0,
        borderColor: color,
        borderTopLeftRadius: size * 0.3,
        borderTopRightRadius: size * 0.3,
      }} />
    </View>
  );
}

// ─── MAIN TAB BAR ICON COMPONENT ─────────────────────────
export default function TabBarIcon({ name, focused, size = 24 }) {
  const scaleAnim = useRef(new Animated.Value(focused ? 1 : 0.9)).current;
  const glowOpacity = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: focused ? 1.1 : 0.9,
        tension: 200,
        friction: 15,
        useNativeDriver: true,
      }),
      Animated.timing(glowOpacity, {
        toValue: focused ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused]);

  const color = focused ? COLORS.primary : COLORS.textMuted;

  const iconMap = {
    home: HomeIcon,
    menu: BurgerIcon,
    locations: LocationIcon,
    orders: OrdersIcon,
    account: AccountIcon,
  };

  const IconComponent = iconMap[name] || HomeIcon;

  return (
    <View style={styles.container}>
      {/* Glow background */}
      <Animated.View style={[
        styles.glow,
        {
          opacity: glowOpacity,
          backgroundColor: COLORS.primary + '15',
        },
      ]} />
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <IconComponent color={color} size={size} />
      </Animated.View>
      {/* Active dot indicator */}
      {focused && <View style={styles.activeDot} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 40,
    position: 'relative',
  },
  glow: {
    position: 'absolute',
    width: 44,
    height: 36,
    borderRadius: 12,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginTop: 3,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 3,
  },
});
