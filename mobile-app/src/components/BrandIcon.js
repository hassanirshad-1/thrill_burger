import React from 'react';
import { View, StyleSheet } from 'react-native';

/**
 * Branded icon components for quick actions, feature cards, and UI elements.
 * Replaces all emojis with custom hand-crafted shapes that match the
 * Trill Burgers premium dark + gold aesthetic.
 *
 * Usage: <BrandIcon name="trophy" size={28} color="#D4A84B" />
 */

// ─── TROPHY ICON ─────────────────────────────────────────
function TrophyShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Cup body */}
      <View style={{
        width: size * 0.55,
        height: size * 0.42,
        borderWidth: 2.5,
        borderTopWidth: 0,
        borderColor: color,
        borderBottomLeftRadius: size * 0.15,
        borderBottomRightRadius: size * 0.15,
      }}>
        {/* Cup top rim */}
        <View style={{
          width: size * 0.65,
          height: 3,
          backgroundColor: color,
          borderRadius: 2,
          alignSelf: 'center',
          marginTop: -1.5,
          marginLeft: -(size * 0.05),
        }} />
      </View>
      {/* Handle left */}
      <View style={{
        position: 'absolute',
        left: size * 0.1,
        top: size * 0.3,
        width: size * 0.12,
        height: size * 0.2,
        borderWidth: 2,
        borderRightWidth: 0,
        borderColor: color,
        borderTopLeftRadius: size * 0.1,
        borderBottomLeftRadius: size * 0.1,
      }} />
      {/* Handle right */}
      <View style={{
        position: 'absolute',
        right: size * 0.1,
        top: size * 0.3,
        width: size * 0.12,
        height: size * 0.2,
        borderWidth: 2,
        borderLeftWidth: 0,
        borderColor: color,
        borderTopRightRadius: size * 0.1,
        borderBottomRightRadius: size * 0.1,
      }} />
      {/* Stem */}
      <View style={{
        width: 3,
        height: size * 0.15,
        backgroundColor: color,
      }} />
      {/* Base */}
      <View style={{
        width: size * 0.35,
        height: 3,
        backgroundColor: color,
        borderRadius: 2,
      }} />
    </View>
  );
}

// ─── STAR/REWARDS ICON ───────────────────────────────────
function StarShape({ color, size }) {
  // 5-pointed star using layered rotated squares
  const s = size * 0.3;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{
        width: s,
        height: s,
        backgroundColor: color,
        transform: [{ rotate: '45deg' }],
        position: 'absolute',
      }} />
      <View style={{
        width: s * 1.4,
        height: s * 0.5,
        backgroundColor: color,
        borderRadius: 1,
        position: 'absolute',
      }} />
      <View style={{
        width: s * 0.5,
        height: s * 1.4,
        backgroundColor: color,
        borderRadius: 1,
        position: 'absolute',
      }} />
    </View>
  );
}

// ─── MUSIC/EVENTS ICON ───────────────────────────────────
function MusicShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      {/* Note stem */}
      <View style={{
        position: 'absolute',
        right: size * 0.25,
        top: size * 0.15,
        width: 2.5,
        height: size * 0.55,
        backgroundColor: color,
      }} />
      {/* Flag */}
      <View style={{
        position: 'absolute',
        right: size * 0.08,
        top: size * 0.15,
        width: size * 0.2,
        height: size * 0.2,
        backgroundColor: color,
        borderTopRightRadius: size * 0.1,
        borderBottomRightRadius: size * 0.05,
      }} />
      {/* Note head */}
      <View style={{
        width: size * 0.25,
        height: size * 0.18,
        borderRadius: size * 0.1,
        backgroundColor: color,
        marginBottom: size * 0.15,
        marginRight: size * 0.1,
        transform: [{ rotate: '-20deg' }],
      }} />
    </View>
  );
}

// ─── MIC/BUN B ICON ──────────────────────────────────────
function MicShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Mic head */}
      <View style={{
        width: size * 0.35,
        height: size * 0.45,
        borderWidth: 2.5,
        borderBottomWidth: 0,
        borderColor: color,
        borderTopLeftRadius: size * 0.175,
        borderTopRightRadius: size * 0.175,
      }}>
        {/* Grille lines */}
        <View style={{ width: '100%', height: 2, backgroundColor: color, opacity: 0.4, marginTop: size * 0.08 }} />
        <View style={{ width: '100%', height: 2, backgroundColor: color, opacity: 0.4, marginTop: size * 0.06 }} />
      </View>
      {/* U-shape holder */}
      <View style={{
        width: size * 0.45,
        height: size * 0.15,
        borderWidth: 2.5,
        borderTopWidth: 0,
        borderColor: color,
        borderBottomLeftRadius: size * 0.15,
        borderBottomRightRadius: size * 0.15,
      }} />
      {/* Stem */}
      <View style={{
        width: 2.5,
        height: size * 0.1,
        backgroundColor: color,
      }} />
      {/* Base */}
      <View style={{
        width: size * 0.25,
        height: 2.5,
        backgroundColor: color,
        borderRadius: 1,
      }} />
    </View>
  );
}

// ─── LOCATION/PIN (smaller for cards) ────────────────────
function PinShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{
        width: size * 0.5,
        height: size * 0.5,
        borderRadius: size * 0.25,
        borderWidth: 2.5,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: -2,
      }}>
        <View style={{
          width: size * 0.15,
          height: size * 0.15,
          borderRadius: size * 0.075,
          backgroundColor: color,
        }} />
      </View>
      <View style={{
        width: 0,
        height: 0,
        borderLeftWidth: size * 0.1,
        borderRightWidth: size * 0.1,
        borderTopWidth: size * 0.18,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: color,
      }} />
    </View>
  );
}

// ─── BURGER (smaller for cards) ──────────────────────────
function BurgerShape({ color, size }) {
  const bw = size * 0.65;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{
        width: bw,
        height: size * 0.18,
        backgroundColor: color,
        borderTopLeftRadius: bw / 2,
        borderTopRightRadius: bw / 2,
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
      }} />
      <View style={{ width: bw * 1.05, height: 2.5, backgroundColor: color, marginVertical: 1.5, borderRadius: 1, opacity: 0.5 }} />
      <View style={{ width: bw * 0.9, height: size * 0.12, backgroundColor: color, borderRadius: 2 }} />
      <View style={{ width: bw * 1.05, height: 2.5, backgroundColor: color, marginVertical: 1.5, borderRadius: 1, opacity: 0.5 }} />
      <View style={{
        width: bw,
        height: size * 0.13,
        backgroundColor: color,
        borderBottomLeftRadius: bw / 2,
        borderBottomRightRadius: bw / 2,
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
      }} />
    </View>
  );
}

// ─── DIAMOND ICON ────────────────────────────────────────
function DiamondShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Top triangle */}
      <View style={{
        width: size * 0.6,
        height: size * 0.2,
        backgroundColor: color,
        borderTopLeftRadius: 3,
        borderTopRightRadius: 3,
      }} />
      {/* Bottom triangle */}
      <View style={{
        width: 0,
        height: 0,
        borderLeftWidth: size * 0.3,
        borderRightWidth: size * 0.3,
        borderTopWidth: size * 0.45,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: color,
        marginTop: -1,
      }} />
    </View>
  );
}

// ─── HAT/COWBOY ICON ─────────────────────────────────────
function HatShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      {/* Crown */}
      <View style={{
        width: size * 0.35,
        height: size * 0.35,
        borderWidth: 2.5,
        borderBottomWidth: 0,
        borderColor: color,
        borderTopLeftRadius: size * 0.05,
        borderTopRightRadius: size * 0.05,
        marginBottom: -1,
      }} />
      {/* Brim */}
      <View style={{
        width: size * 0.8,
        height: size * 0.12,
        backgroundColor: color,
        borderRadius: size * 0.06,
        marginBottom: size * 0.15,
      }} />
    </View>
  );
}

// ─── FIRE ICON ───────────────────────────────────────────
function FireShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'flex-end' }}>
      {/* Outer flame */}
      <View style={{
        width: size * 0.45,
        height: size * 0.65,
        backgroundColor: color,
        borderTopLeftRadius: size * 0.3,
        borderTopRightRadius: size * 0.15,
        borderBottomLeftRadius: size * 0.15,
        borderBottomRightRadius: size * 0.15,
        transform: [{ rotate: '-5deg' }],
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginBottom: size * 0.08,
      }}>
        {/* Inner flame */}
        <View style={{
          width: size * 0.2,
          height: size * 0.3,
          backgroundColor: color,
          opacity: 0.4,
          borderTopLeftRadius: size * 0.15,
          borderTopRightRadius: size * 0.08,
          borderBottomLeftRadius: size * 0.06,
          borderBottomRightRadius: size * 0.06,
          marginBottom: size * 0.02,
        }} />
      </View>
    </View>
  );
}

// ─── MEGAPHONE/ANNOUNCEMENT ICON ─────────────────────────
function MegaphoneShape({ color, size }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {/* Speaker cone */}
      <View style={{
        width: size * 0.5,
        height: size * 0.35,
        borderWidth: 2.5,
        borderLeftWidth: 0,
        borderColor: color,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
        marginLeft: -(size * 0.1),
      }} />
      {/* Mouthpiece */}
      <View style={{
        position: 'absolute',
        left: size * 0.15,
        width: size * 0.15,
        height: size * 0.2,
        backgroundColor: color,
        borderRadius: 2,
      }} />
      {/* Sound waves */}
      <View style={{
        position: 'absolute',
        right: size * 0.1,
        width: size * 0.12,
        height: size * 0.12,
        borderWidth: 2,
        borderLeftWidth: 0,
        borderBottomWidth: 0,
        borderColor: color,
        borderTopRightRadius: size * 0.1,
        opacity: 0.6,
      }} />
    </View>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────
const ICON_MAP = {
  trophy: TrophyShape,
  star: StarShape,
  music: MusicShape,
  mic: MicShape,
  pin: PinShape,
  burger: BurgerShape,
  diamond: DiamondShape,
  hat: HatShape,
  fire: FireShape,
  megaphone: MegaphoneShape,
};

export default function BrandIcon({ name, size = 28, color = '#D4A84B', style }) {
  const IconComponent = ICON_MAP[name];
  if (!IconComponent) return null;

  return (
    <View style={[{ width: size, height: size }, style]}>
      <IconComponent color={color} size={size} />
    </View>
  );
}
