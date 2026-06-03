import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';

const FOUNDERS = [
  {
    name: 'Bun B',
    role: 'Chief Burger Officer & CEO',
    bio: 'Bernard Freeman, known worldwide as Bun B, is a Houston rap legend and half of the iconic duo UGK. Born in Port Arthur, TX, Bun B has been a pillar of Southern hip-hop for over three decades. Trill Burgers is his vision — bringing Houston culture and the best burger in America to the world.',
    emoji: '🎤',
    color: COLORS.primary,
  },
  {
    name: 'Andy Nguyen',
    role: 'Creative Director',
    bio: 'Andy Nguyen is the creative force behind Trill Burgers\' brand identity. His vision shapes everything from the logo to the restaurant design, ensuring every touchpoint reflects the authentic Houston hip-hop aesthetic.',
    emoji: '🎨',
    color: '#0984E3',
  },
  {
    name: 'Nick Scurfield',
    role: 'Chief Marketing Officer',
    bio: 'Nick Scurfield leads marketing and brand strategy for Trill Burgers. With deep roots in Houston sports and media, Nick has been instrumental in taking the Trill brand from a pop-up concept to a national phenomenon.',
    emoji: '📈',
    color: '#00B894',
  },
  {
    name: 'Chef Mike Pham',
    role: 'Chief Operating Officer',
    bio: 'Chef Mike Pham brings operational excellence to Trill Burgers. His culinary expertise and operational leadership ensure every burger that leaves the kitchen meets the highest standards of quality and consistency.',
    emoji: '👨‍🍳',
    color: '#E84393',
  },
  {
    name: 'Chef Fernando Valladares',
    role: 'Executive Chef',
    bio: 'Chef Fernando Valladares is the mastermind behind the menu. His dedication to the smash burger technique and proprietary Trill Sauce recipe earned Trill Burgers the title of "Best Burger in America."',
    emoji: '🍔',
    color: '#FDCB6E',
  },
];

const TIMELINE = [
  { year: '2021', event: 'Trill Burgers founded by Bun B. First pop-up events in Houston.', emoji: '🌟' },
  { year: '2022', event: 'Named "Best Burger in America" by Good Morning America.', emoji: '🏆' },
  { year: '2022', event: '"Trill Burgers Day" proclaimed by Houston Mayor Sylvester Turner.', emoji: '🏙️' },
  { year: '2023', event: 'Flagship Montrose location opens on June 7 with drive-thru.', emoji: '🚀' },
  { year: '2023', event: 'Served 41,000+ burgers in 20 days at Houston Rodeo.', emoji: '🤠' },
  { year: '2023', event: 'Spring and Missouri City locations open.', emoji: '📍' },
  { year: '2024', event: 'Expanding presence at major festivals nationwide.', emoji: '🎵' },
];

const AWARDS = [
  {
    title: 'Best Burger in America',
    org: 'Good Morning America',
    year: '2022',
    emoji: '🏆',
  },
  {
    title: 'Gold Buckle Foodie Award',
    org: 'Houston Livestock Show & Rodeo',
    year: '2023',
    emoji: '🤠',
  },
  {
    title: 'Trill Burgers Day',
    org: 'City of Houston',
    year: '2022',
    emoji: '🏙️',
  },
];

export default function BrandStoryScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <View style={styles.hero}>
        <Image
          source={require('../../../assets/images/about us.avif')}
          style={styles.heroImage}
          contentFit="cover"
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroEmoji}>💎</Text>
          <Text style={styles.heroTitle}>Keep it Trill</Text>
          <Text style={styles.heroSubtitle}>Houston Made · Nationally Known</Text>
        </View>
      </View>

      {/* Philosophy */}
      <View style={styles.philosophy}>
        <Text style={styles.philosophyTitle}>Our Philosophy</Text>
        <Text style={styles.philosophyText}>
          Trill Burgers was born from a simple belief: the best burger in America should come from 
          the best city in America. We combine premium ingredients, hip-hop culture, and Houston 
          hospitality to create an experience that's truly one of a kind. From the smash technique 
          on our flat-top grills to the custom Trill Sauce recipe, every detail matters. This isn't 
          just a burger — it's a movement.
        </Text>
      </View>

      {/* Timeline */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Journey</Text>
        {TIMELINE.map((item, i) => (
          <View key={i} style={styles.timelineItem}>
            <View style={styles.timelineDot}>
              <Text style={styles.timelineEmoji}>{item.emoji}</Text>
            </View>
            {i < TIMELINE.length - 1 && <View style={styles.timelineLine} />}
            <View style={styles.timelineContent}>
              <Text style={styles.timelineYear}>{item.year}</Text>
              <Text style={styles.timelineEvent}>{item.event}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Awards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Awards & Recognition</Text>
        {AWARDS.map((award, i) => (
          <View key={i} style={styles.awardCard}>
            <Text style={styles.awardEmoji}>{award.emoji}</Text>
            <View style={styles.awardInfo}>
              <Text style={styles.awardTitle}>{award.title}</Text>
              <Text style={styles.awardOrg}>{award.org} · {award.year}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Founders */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>The Team</Text>
        {FOUNDERS.map((founder, i) => (
          <View key={i} style={styles.founderCard}>
            <View style={[styles.founderAvatar, { backgroundColor: founder.color + '20' }]}>
              <Text style={styles.founderEmoji}>{founder.emoji}</Text>
            </View>
            <View style={styles.founderInfo}>
              <Text style={styles.founderName}>{founder.name}</Text>
              <Text style={styles.founderRole}>{founder.role}</Text>
              <Text style={styles.founderBio}>{founder.bio}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  hero: { height: 300, justifyContent: 'center', position: 'relative' },
  heroImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  heroOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', paddingVertical: SPACING.xxl },
  heroEmoji: { fontSize: 64, marginBottom: SPACING.md },
  heroTitle: { fontSize: FONT_SIZES.h1, fontWeight: '900', color: COLORS.primary, letterSpacing: 4 },
  heroSubtitle: { fontSize: FONT_SIZES.body, color: COLORS.textMuted, marginTop: SPACING.xs },
  philosophy: { padding: SPACING.lg, marginHorizontal: SPACING.md, marginTop: SPACING.md, backgroundColor: COLORS.card, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder },
  philosophyTitle: { fontSize: FONT_SIZES.h5, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm, textAlign: 'center' },
  philosophyText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, lineHeight: 22, textAlign: 'center' },
  section: { marginTop: SPACING.lg, paddingHorizontal: SPACING.md },
  sectionTitle: { fontSize: FONT_SIZES.h5, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.md },
  timelineItem: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.lg, position: 'relative' },
  timelineDot: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.primary },
  timelineEmoji: { fontSize: 20 },
  timelineLine: { position: 'absolute', top: 44, left: 21, width: 2, height: 30, backgroundColor: COLORS.cardBorder, zIndex: -1 },
  timelineContent: { flex: 1, paddingTop: 4 },
  timelineYear: { fontSize: FONT_SIZES.body, fontWeight: '800', color: COLORS.primary, marginBottom: 2 },
  timelineEvent: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, lineHeight: 20 },
  awardCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADII.md, marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.cardBorder },
  awardEmoji: { fontSize: 32, width: 44, textAlign: 'center' },
  awardInfo: { flex: 1 },
  awardTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  awardOrg: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, marginTop: 2 },
  founderCard: { backgroundColor: COLORS.card, padding: SPACING.lg, borderRadius: RADII.md, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.cardBorder, ...SHADOWS.small },
  founderAvatar: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.md },
  founderEmoji: { fontSize: 28 },
  founderInfo: {},
  founderName: { fontSize: FONT_SIZES.h5, fontWeight: '700', color: COLORS.textPrimary },
  founderRole: { fontSize: FONT_SIZES.bodySmall, color: COLORS.primary, fontWeight: '600', marginBottom: SPACING.xs },
  founderBio: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, lineHeight: 20 },
});
