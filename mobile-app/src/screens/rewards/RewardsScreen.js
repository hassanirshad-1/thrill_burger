import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import TrillButton from '../../components/TrillButton';

const REWARD_TIERS = [
  { points: 50, reward: 'Free Regular Drink', icon: '🥤' },
  { points: 100, reward: 'Free Trill Fries', icon: '🍟' },
  { points: 250, reward: 'Free Trill Burger', icon: '🍔' },
  { points: 500, reward: 'Free OG Combo', icon: '🍽️' },
  { points: 1000, reward: 'Exclusive Trill Merch', icon: '👕' },
];

export default function RewardsScreen({ navigation }) {
  const { user, isLoggedIn } = useAuth();
  const points = user?.points || 0;
  const nextTier = REWARD_TIERS.find((t) => t.points > points) || REWARD_TIERS[REWARD_TIERS.length - 1];
  const progress = Math.min((points / nextTier.points) * 100, 100);

  if (!isLoggedIn) {
    return (
      <View style={styles.authRequired}>
        <Text style={styles.authEmoji}>⭐</Text>
        <Text style={styles.authTitle}>Join Trill Rewards</Text>
        <Text style={styles.authText}>Earn 10 points for every $1 spent. Redeem for free burgers and more!</Text>
        <TrillButton
          title="Sign In / Register"
          variant="primary"
          size="medium"
          onPress={() => navigation.navigate('AccountTab', { screen: 'LoginScreen' })}
          style={{ marginTop: SPACING.lg }}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollArea}>
        {/* Points Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Current Points</Text>
          <Text style={styles.pointsValue}>{points}</Text>
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.nextTierText}>
            {nextTier.points - points} points until your next reward: {nextTier.reward}
          </Text>
        </View>

        {/* QR Code Placeholder */}
        <View style={styles.qrSection}>
          <Text style={styles.sectionTitle}>In-Store Check-in</Text>
          <View style={styles.qrCard}>
            <Text style={styles.qrEmoji}>🔳</Text>
            <Text style={styles.qrHint}>Scan at the counter to earn points</Text>
          </View>
        </View>

        {/* Rewards Tiers */}
        <View style={styles.rewardsSection}>
          <Text style={styles.sectionTitle}>Available Rewards</Text>
          {REWARD_TIERS.map((tier, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.rewardCard, points < tier.points && styles.lockedReward]}
              disabled={points < tier.points}
            >
              <View style={styles.rewardIconContainer}>
                <Text style={styles.rewardIcon}>{tier.icon}</Text>
              </View>
              <View style={styles.rewardInfo}>
                <Text style={styles.rewardTitle}>{tier.reward}</Text>
                <Text style={styles.rewardPoints}>{tier.points} Points</Text>
              </View>
              {points >= tier.points ? (
                <View style={styles.redeemBtn}>
                  <Text style={styles.redeemBtnText}>Redeem</Text>
                </View>
              ) : (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollArea: { flex: 1, padding: SPACING.md },
  authRequired: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.xl },
  authEmoji: { fontSize: 64, marginBottom: SPACING.md },
  authTitle: { fontSize: FONT_SIZES.h3, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  authText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, textAlign: 'center' },
  summaryCard: { backgroundColor: COLORS.surface, padding: SPACING.xl, borderRadius: RADII.lg, alignItems: 'center', borderWidth: 1, borderColor: COLORS.cardBorder, marginBottom: SPACING.xl },
  summaryLabel: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 2 },
  pointsValue: { fontSize: 64, fontWeight: '900', color: COLORS.primary, marginVertical: SPACING.sm },
  progressContainer: { width: '100%', height: 12, backgroundColor: COLORS.background, borderRadius: 6, overflow: 'hidden', marginBottom: SPACING.md },
  progressBar: { height: '100%', backgroundColor: COLORS.primary },
  nextTierText: { fontSize: 12, color: COLORS.textSecondary, textAlign: 'center', fontWeight: '600' },
  qrSection: { marginBottom: SPACING.xl },
  sectionTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '800', color: COLORS.primary, marginBottom: SPACING.md, textTransform: 'uppercase', letterSpacing: 1 },
  qrCard: { backgroundColor: COLORS.white, padding: SPACING.xl, borderRadius: RADII.lg, alignItems: 'center' },
  qrEmoji: { fontSize: 100, color: COLORS.black },
  qrHint: { fontSize: 12, color: COLORS.textMuted, marginTop: SPACING.md, fontWeight: '700' },
  rewardsSection: {},
  rewardCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: RADII.md, marginBottom: SPACING.sm, borderWidth: 1, borderColor: COLORS.cardBorder },
  lockedReward: { opacity: 0.6 },
  rewardIconContainer: { width: 50, height: 50, borderRadius: 25, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', marginRight: SPACING.md },
  rewardIcon: { fontSize: 24 },
  rewardInfo: { flex: 1 },
  rewardTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  rewardPoints: { fontSize: FONT_SIZES.caption, color: COLORS.primary, fontWeight: '600', marginTop: 2 },
  redeemBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.md, paddingVertical: 6, borderRadius: RADII.sm },
  redeemBtnText: { color: COLORS.black, fontSize: 12, fontWeight: '800' },
  lockIcon: { fontSize: 18 },
});
