import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import { MENU_ITEMS } from '../../data/menu';
import { useAuth } from '../../context/AuthContext';
import MenuItemCard from '../../components/MenuItemCard';
import TrillButton from '../../components/TrillButton';
import HeroBanner from '../../components/HeroBanner';

const QUICK_ACTIONS = [
  { id: 'order', title: 'Order Now', icon: '🍔', color: COLORS.primary, stack: 'MenuTab' },
  { id: 'locations', title: 'Find Us', icon: '📍', color: '#0984E3', stack: 'LocationsTab' },
  { id: 'rewards', title: 'Rewards', icon: '⭐', color: '#D4A84B', stack: 'AccountTab', screen: 'Rewards' },
  { id: 'events', title: 'Events', icon: '🎵', color: '#E84393', stack: 'AccountTab', screen: 'Events' },
];

const FEATURES = [
  {
    id: 'award',
    title: 'Best Burger in America',
    subtitle: 'Good Morning America 2022',
    icon: '🏆',
    color: COLORS.primary,
  },
  {
    id: 'bun-b',
    title: "Bun B's Vision",
    subtitle: 'Houston rap legend & CEO',
    icon: '🎤',
    color: '#E84393',
  },
  {
    id: 'rodeo',
    title: '41,000+ Served',
    subtitle: 'Houston Rodeo 2023',
    icon: '🤠',
    color: '#00B894',
  },
  {
    id: 'trill',
    title: 'Keep it Trill',
    subtitle: 'Premium casual dining',
    icon: '💎',
    color: '#0984E3',
  },
];

const HomeScreen = ({ navigation }) => {
  const { user, isLoggedIn } = useAuth();
  const [showNotification, setShowNotification] = useState(true);
  const featuredItem = MENU_ITEMS[0];

  const handleQuickAction = (action) => {
    if (action.stack === 'AccountTab' && action.screen === 'Rewards' && !isLoggedIn) {
      navigation.navigate('AccountTab', { screen: 'LoginScreen' });
    } else if (action.screen) {
      navigation.navigate(action.stack, { screen: action.screen });
    } else {
      navigation.navigate(action.stack);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Notification Banner */}
        {showNotification && (
          <View style={styles.notificationBanner}>
            <View style={styles.notificationContent}>
              <Text style={styles.notificationEmoji}>📣</Text>
              <Text style={styles.notificationText}>
                New location opening in Pearland this Friday!
              </Text>
            </View>
            <TouchableOpacity onPress={() => setShowNotification(false)}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcome}>
            Yo, {user?.name?.split(' ')[0] || 'Trill Fam'}!
          </Text>
          <Text style={styles.subtext}>What's good? Let's eat</Text>
        </View>

        {/* Hero Banner - Bun B + Branding */}
        <HeroBanner
          onPress={() => navigation.navigate('AccountTab', { screen: 'BrandStory' })}
        />

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickAction}
              onPress={() => handleQuickAction(action)}
              activeOpacity={0.7}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + '18' }]}>
                <Text style={styles.actionEmoji}>{action.icon}</Text>
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured Item */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Special</Text>
          {featuredItem && (
            <MenuItemCard
              item={featuredItem}
              onPress={() =>
                navigation.navigate('MenuTab', {
                  screen: 'MenuItemDetails',
                  params: { item: featuredItem },
                })
              }
            />
          )}
        </View>

        {/* Combos */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Combos & Deals</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MenuTab')}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {MENU_ITEMS.filter(item => item.category === 'combos').map((item) => (
              <View key={item.id} style={styles.horizontalCard}>
                <MenuItemCard
                  item={item}
                  onPress={() =>
                    navigation.navigate('MenuTab', {
                      screen: 'MenuItemDetails',
                      params: { item: item },
                    })
                  }
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Sides & More */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sides & More</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {MENU_ITEMS.filter(item => item.category === 'sides' || item.category === 'drinks').map((item) => (
              <View key={item.id} style={styles.horizontalCard}>
                <MenuItemCard
                  item={item}
                  onPress={() =>
                    navigation.navigate('MenuTab', {
                      screen: 'MenuItemDetails',
                      params: { item: item },
                    })
                  }
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Kids Meals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Kids Meals</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {MENU_ITEMS.filter(item => item.category === 'kids').map((item) => (
              <View key={item.id} style={styles.horizontalCard}>
                <MenuItemCard
                  item={item}
                  onPress={() =>
                    navigation.navigate('MenuTab', {
                      screen: 'MenuItemDetails',
                      params: { item: item },
                    })
                  }
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Why Trill Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Trill?</Text>
          <View style={styles.featuresGrid}>
            {FEATURES.map((feature) => (
              <View key={feature.id} style={styles.featureCard}>
                <View style={[styles.featureIcon, { backgroundColor: feature.color + '18' }]}>
                  <Text style={styles.featureEmoji}>{feature.icon}</Text>
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureSubtitle}>{feature.subtitle}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Bun B Section - Premium with real photo */}
        <View style={styles.bunBSection}>
          <Image
            source={require('../../../assets/images/Bun B Photo.avif')}
            style={styles.bunBBgImage}
            contentFit="cover"
            transition={500}
          />
          <View style={styles.bunBOverlay} />

          <View style={styles.bunBContent}>
            <View style={styles.bunBHeader}>
              <View style={styles.bunBAvatarWrap}>
                <Image
                  source={require('../../../assets/images/Bun B Photo.avif')}
                  style={styles.bunBAvatar}
                  contentFit="cover"
                />
                <View style={styles.bunBAvatarBorder} />
              </View>
              <View style={styles.bunBInfo}>
                <Text style={styles.bunBName}>Bun B</Text>
                <Text style={styles.bunBRole}>Chief Burger Officer & CEO</Text>
              </View>
            </View>
            <Text style={styles.bunBQuote}>
              "Trill Burgers is more than just a burger — it's a culture. It's Houston. It's hip-hop. 
              It's about bringing people together over the best damn burger they've ever had."
            </Text>
            <TrillButton
              title="Our Story"
              variant="secondary"
              onPress={() => navigation.navigate('AccountTab', { screen: 'BrandStory' })}
            />
          </View>
        </View>

        {/* Locations CTA */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaTitle}>Houston Made, Nationally Known</Text>
          <Text style={styles.ctaText}>3 locations serving the best burgers in Texas.</Text>
          <TrillButton
            title="Find a Location"
            variant="primary"
            size="medium"
            onPress={() => navigation.navigate('LocationsTab')}
          />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  notificationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  notificationEmoji: {
    fontSize: 18,
    marginRight: SPACING.sm,
  },
  notificationText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.black,
    flex: 1,
  },
  closeIcon: {
    fontSize: 16,
    color: COLORS.black,
    padding: 4,
    fontWeight: 'bold',
  },
  welcomeSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  welcome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  subtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  quickAction: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: RADII.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionTitle: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.h5,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  viewAll: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.primary,
    fontWeight: '700',
  },
  horizontalScroll: {
    marginHorizontal: -SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  horizontalCard: {
    width: 300,
    marginRight: SPACING.md,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  featureCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.small,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: RADII.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  featureEmoji: {
    fontSize: 22,
  },
  featureTitle: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  featureSubtitle: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textMuted,
  },

  // Premium Bun B Section
  bunBSection: {
    marginHorizontal: SPACING.md,
    borderRadius: RADII.lg,
    overflow: 'hidden',
    marginBottom: SPACING.lg,
    height: 380,
    ...SHADOWS.large,
  },
  bunBBgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bunBOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  bunBContent: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'flex-end',
  },
  bunBHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  bunBAvatarWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    position: 'relative',
  },
  bunBAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  bunBAvatarBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  bunBInfo: {
    flex: 1,
  },
  bunBName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  bunBRole: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: 2,
  },
  bunBQuote: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    lineHeight: 22,
    marginBottom: SPACING.md,
  },

  // CTA Section
  ctaSection: {
    alignItems: 'center',
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  ctaTitle: {
    fontSize: FONT_SIZES.h4,
    fontWeight: '800',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  ctaText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
});

export default HomeScreen;
