import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';
import { useAuth } from '../../context/AuthContext';

const ACCOUNT_MENU_ITEMS = [
  {
    id: 'rewards',
    title: 'Rewards',
    icon: '⭐',
    subtitle: 'Points, tiers, and redemptions',
    screen: 'Rewards',
  },
  {
    id: 'favorites',
    title: 'Favorites',
    icon: '❤️',
    subtitle: 'Your saved items',
    screen: 'Favorites',
  },
  {
    id: 'orders',
    title: 'Orders',
    icon: '📦',
    subtitle: 'Order history & tracking',
    screen: 'OrdersMain',
  },
  {
    id: 'brand',
    title: 'Brand Story',
    icon: '📖',
    subtitle: 'Our story, our team',
    screen: 'BrandStory',
  },
  {
    id: 'gallery',
    title: 'Gallery',
    icon: '🖼️',
    subtitle: 'Photos & highlights',
    screen: 'Gallery',
  },
  {
    id: 'events',
    title: 'Events',
    icon: '🎵',
    subtitle: 'Festivals & appearances',
    screen: 'Events',
  },
  {
    id: 'merch',
    title: 'Merchandise',
    icon: '👕',
    subtitle: 'Shop the Trill Store',
    screen: 'Merchandise',
  },
  {
    id: 'support',
    title: 'Support',
    icon: '💬',
    subtitle: 'FAQ & contact us',
    screen: 'Support',
  },
];

const QUICK_LINKS = [
  { id: 'instagram', icon: '📸', label: 'Instagram', color: '#E4405F' },
  { id: 'tiktok', icon: '🎵', label: 'TikTok', color: '#000' },
  { id: 'twitter', icon: '🐦', label: 'Twitter', color: '#1DA1F2' },
  { id: 'website', icon: '🌐', label: 'Website', color: COLORS.primary },
];

export default function AccountScreen({ navigation }) {
  const { user, isLoggedIn, logout } = useAuth();

  if (!isLoggedIn) {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.loginPrompt}>
          <Text style={styles.loginEmoji}>👋</Text>
          <Text style={styles.loginTitle}>Welcome to Trill</Text>
          <Text style={styles.loginText}>Sign in or create an account for faster ordering and rewards.</Text>
          <TrillButton
            title="Sign In"
            variant="primary"
            size="large"
            onPress={() => navigation.navigate('LoginScreen')}
          />
          <TrillButton
            title="Create Account"
            variant="secondary"
            size="medium"
            onPress={() => navigation.navigate('RegisterScreen')}
            style={{ marginTop: SPACING.sm }}
          />
        </View>

        {/* Quick browse menu even when logged out */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Explore</Text>
          {ACCOUNT_MENU_ITEMS.filter(
            (item) => ['brand', 'gallery', 'events', 'merch', 'support'].includes(item.id)
          ).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Social Links */}
        <View style={styles.socialSection}>
          <Text style={styles.sectionTitle}>Follow Us</Text>
          <View style={styles.socialRow}>
            {QUICK_LINKS.map((link) => (
              <TouchableOpacity key={link.id} style={styles.socialLink}>
                <Text style={styles.socialIcon}>{link.icon}</Text>
                <Text style={styles.socialLabel}>{link.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Card */}
      <TouchableOpacity 
        style={styles.profileCard}
        onPress={() => navigation.navigate('EditProfile')}
      >
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase() || 'TF'}
          </Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.name || 'Trill Fam'}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
          <Text style={styles.profileMemberSince}>
            Member since {user?.memberSince ? new Date(user.memberSince).toLocaleDateString('en-US', {
              month: 'long', year: 'numeric',
            }) : '2024'}
          </Text>
        </View>
        <Text style={styles.editArrow}>✎</Text>
      </TouchableOpacity>

      {/* Menu */}
      <View style={styles.menuSection}>
        {ACCOUNT_MENU_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => {
              if (item.id === 'orders') {
                navigation.navigate('OrdersTab');
              } else {
                navigation.navigate(item.screen);
              }
            }}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Settings */}
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>🔔</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Notifications</Text>
            <Text style={styles.menuSubtitle}>Manage your notification preferences</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>🔒</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Privacy</Text>
            <Text style={styles.menuSubtitle}>Privacy policy & data settings</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>📄</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuTitle}>Terms of Service</Text>
            <Text style={styles.menuSubtitle}>Terms & conditions</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Social Links */}
      <View style={styles.socialSection}>
        <Text style={styles.sectionTitle}>Follow Us</Text>
        <View style={styles.socialRow}>
          {QUICK_LINKS.map((link) => (
            <TouchableOpacity key={link.id} style={styles.socialLink}>
              <Text style={styles.socialIcon}>{link.icon}</Text>
              <Text style={styles.socialLabel}>{link.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Logout */}
      <View style={styles.logoutSection}>
        <TrillButton
          title="Sign Out"
          variant="secondary"
          size="medium"
          onPress={logout}
          style={{ borderColor: COLORS.error, marginHorizontal: SPACING.md }}
          textStyle={{ color: COLORS.error }}
        />
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  loginPrompt: { alignItems: 'center', padding: SPACING.xl, paddingTop: SPACING.xxl },
  loginEmoji: { fontSize: 64, marginBottom: SPACING.md },
  loginTitle: { fontSize: FONT_SIZES.h2, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  loginText: { fontSize: FONT_SIZES.body, color: COLORS.textMuted, textAlign: 'center', marginBottom: SPACING.lg },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.card, margin: SPACING.md, padding: SPACING.lg, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder, ...SHADOWS.small },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: FONT_SIZES.h4, fontWeight: '800', color: COLORS.black },
  profileInfo: { flex: 1 },
  profileName: { fontSize: FONT_SIZES.h5, fontWeight: '700', color: COLORS.textPrimary },
  profileEmail: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, marginTop: 2 },
  profileMemberSince: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, marginTop: 2 },
  editArrow: { fontSize: 22, color: COLORS.primary },
  menuSection: { marginTop: SPACING.sm, paddingHorizontal: SPACING.md },
  sectionTitle: { fontSize: FONT_SIZES.body, fontWeight: '700', color: COLORS.textSecondary, marginHorizontal: SPACING.md, marginBottom: SPACING.sm },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: RADII.md, marginBottom: SPACING.xs, borderWidth: 1, borderColor: COLORS.cardBorder },
  menuIcon: { fontSize: 24, width: 36, textAlign: 'center' },
  menuContent: { flex: 1 },
  menuTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '600', color: COLORS.textPrimary },
  menuSubtitle: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, marginTop: 2 },
  menuArrow: { fontSize: 24, color: COLORS.textMuted, fontWeight: '300' },
  settingsSection: { marginTop: SPACING.lg, paddingHorizontal: SPACING.md },
  socialSection: { marginTop: SPACING.lg, paddingHorizontal: SPACING.md },
  socialRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: SPACING.md },
  socialLink: { alignItems: 'center', gap: 4 },
  socialIcon: { fontSize: 24 },
  socialLabel: { fontSize: 10, color: COLORS.textMuted },
  logoutSection: { marginTop: SPACING.xxl, marginBottom: SPACING.xl },
});
