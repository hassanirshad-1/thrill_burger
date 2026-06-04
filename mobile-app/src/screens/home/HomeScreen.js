import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import { MENU_ITEMS } from '../../data/menu';
import { useAuth } from '../../context/AuthContext';
import MenuItemCard from '../../components/MenuItemCard';
import TrillButton from '../../components/TrillButton';
import HeroBanner from '../../components/HeroBanner';
import BrandIcon from '../../components/BrandIcon';

const QUICK_ACTIONS = [
  { id: 'order', title: 'Order Now', icon: 'burger', color: COLORS.primary, stack: 'MenuTab' },
  { id: 'locations', title: 'Find Us', icon: 'pin', color: '#0984E3', stack: 'LocationsTab' },
  { id: 'rewards', title: 'Rewards', icon: 'star', color: '#D4A84B', stack: 'AccountTab', screen: 'Rewards' },
  { id: 'events', title: 'Events', icon: 'music', color: '#E84393', stack: 'AccountTab', screen: 'Events' },
];

const FEATURES = [
  {
    id: 'award',
    title: 'Best Burger in America',
    subtitle: 'Good Morning America 2022',
    icon: 'trophy',
    color: COLORS.primary,
  },
  {
    id: 'bun-b',
    title: "Bun B's Vision",
    subtitle: 'Houston rap legend & CEO',
    icon: 'mic',
    color: '#E84393',
  },
  {
    id: 'rodeo',
    title: '41,000+ Served',
    subtitle: 'Houston Rodeo 2023',
    icon: 'hat',
    color: '#00B894',
  },
  {
    id: 'trill',
    title: 'Keep it Trill',
    subtitle: 'Premium casual dining',
    icon: 'diamond',
    color: '#0984E3',
  },
];

// Animated section component for staggered entry
function AnimatedSection({ children, delay = 0, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.spring(translateY, { toValue: 0, tension: 60, friction: 12, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
}

// Section title with gold accent bar
function SectionTitle({ title, style }) {
  return (
    <View style={[styles.sectionTitleWrap, style]}>
      <View style={styles.sectionAccent} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

const HomeScreen = ({ navigation }) => {
  const { user, isLoggedIn } = useAuth();
  const [showNotification, setShowNotification] = React.useState(true);
  const featuredItem = MENU_ITEMS[0];

  // Notification slide-in animation
  const notifSlide = useRef(new Animated.Value(-60)).current;
  const notifOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showNotification) {
      Animated.parallel([
        Animated.spring(notifSlide, { toValue: 0, tension: 60, friction: 10, useNativeDriver: true }),
        Animated.timing(notifOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]).start();
    }
  }, [showNotification]);

  const dismissNotification = () => {
    Animated.parallel([
      Animated.timing(notifSlide, { toValue: -60, duration: 200, useNativeDriver: true }),
      Animated.timing(notifOpacity, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start(() => setShowNotification(false));
  };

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
        {/* Notification Banner — animated slide-in */}
        {showNotification && (
          <Animated.View style={[
            styles.notificationBanner,
            {
              transform: [{ translateY: notifSlide }],
              opacity: notifOpacity,
            },
          ]}>
            <View style={styles.notificationContent}>
              <BrandIcon name="megaphone" size={18} color={COLORS.black} />
              <Text style={styles.notificationText}>
                New location opening in Pearland this Friday!
              </Text>
            </View>
            <TouchableOpacity onPress={dismissNotification} style={styles.closeBtn}>
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Welcome Section */}
        <AnimatedSection delay={100}>
          <View style={styles.welcomeSection}>
            <Text style={styles.welcome}>
              Yo, {user?.name?.split(' ')[0] || 'Trill Fam'}!
            </Text>
            <Text style={styles.subtext}>What's good? Let's eat</Text>
          </View>
        </AnimatedSection>

        {/* Hero Banner - Bun B + Branding */}
        <HeroBanner
          onPress={() => navigation.navigate('AccountTab', { screen: 'BrandStory' })}
        />

        {/* Quick Actions — glassmorphic cards with BrandIcons */}
        <AnimatedSection delay={300}>
          <View style={styles.quickActions}>
            {QUICK_ACTIONS.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickAction}
                onPress={() => handleQuickAction(action)}
                activeOpacity={0.7}
              >
                <View style={[styles.actionIconWrap, { borderColor: action.color + '40' }]}>
                  <View style={[styles.actionIconBg, { backgroundColor: action.color + '15' }]} />
                  <BrandIcon name={action.icon} size={26} color={action.color} />
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </AnimatedSection>

        {/* Featured Item */}
        <AnimatedSection delay={400} style={styles.section}>
          <SectionTitle title="Today's Special" />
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
        </AnimatedSection>

        {/* Combos */}
        <AnimatedSection delay={500} style={styles.section}>
          <View style={styles.sectionHeader}>
            <SectionTitle title="Combos & Deals" />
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
        </AnimatedSection>

        {/* Sides & More */}
        <AnimatedSection delay={600} style={styles.section}>
          <View style={styles.sectionHeader}>
            <SectionTitle title="Sides & More" />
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
        </AnimatedSection>

        {/* Kids Meals */}
        <AnimatedSection delay={700} style={styles.section}>
          <View style={styles.sectionHeader}>
            <SectionTitle title="Kids Meals" />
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
        </AnimatedSection>

        {/* Why Trill Section — with BrandIcons */}
        <AnimatedSection delay={800} style={styles.section}>
          <SectionTitle title="Why Trill?" />
          <View style={styles.featuresGrid}>
            {FEATURES.map((feature) => (
              <View key={feature.id} style={styles.featureCard}>
                <View style={[styles.featureIconWrap, { backgroundColor: feature.color + '12' }]}>
                  <BrandIcon name={feature.icon} size={24} color={feature.color} />
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureSubtitle}>{feature.subtitle}</Text>
                {/* Subtle gold accent line at bottom */}
                <View style={[styles.featureAccent, { backgroundColor: feature.color + '30' }]} />
              </View>
            ))}
          </View>
        </AnimatedSection>

        {/* Bun B Section - Premium with real photo */}
        <AnimatedSection delay={900}>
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

              {/* Decorative quote marks */}
              <View style={styles.quoteMarkWrap}>
                <Text style={styles.quoteMark}>"</Text>
              </View>
              <Text style={styles.bunBQuote}>
                Trill Burgers is more than just a burger — it's a culture. It's Houston. It's hip-hop.{'\n'}
                It's about bringing people together over the best damn burger they've ever had.
              </Text>

              <TrillButton
                title="Our Story"
                variant="secondary"
                onPress={() => navigation.navigate('AccountTab', { screen: 'BrandStory' })}
              />
            </View>
          </View>
        </AnimatedSection>

        {/* Locations CTA */}
        <AnimatedSection delay={1000}>
          <View style={styles.ctaSection}>
            <View style={styles.ctaGoldRing} />
            <BrandIcon name="pin" size={32} color={COLORS.primary} style={{ marginBottom: SPACING.sm }} />
            <Text style={styles.ctaTitle}>Houston Made, Nationally Known</Text>
            <Text style={styles.ctaText}>3 locations serving the best burgers in Texas.</Text>
            <TrillButton
              title="Find a Location"
              variant="primary"
              size="medium"
              onPress={() => navigation.navigate('LocationsTab')}
            />
          </View>
        </AnimatedSection>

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

  // Notification banner
  notificationBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    borderRadius: RADII.md,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: SPACING.sm,
  },
  notificationText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.black,
    flex: 1,
  },
  closeBtn: {
    padding: 6,
  },
  closeIcon: {
    fontSize: 14,
    color: COLORS.black,
    fontWeight: 'bold',
  },

  // Welcome
  welcomeSection: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.lg,
  },
  welcome: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  subtext: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    fontWeight: '500',
  },

  // Quick Actions — glassmorphic style
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  quickAction: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  actionIconWrap: {
    width: 62,
    height: 62,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  actionIconBg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  actionTitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Section styling
  section: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xl,
  },
  sectionTitleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  sectionAccent: {
    width: 4,
    height: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.h5,
    fontWeight: '800',
    color: COLORS.textPrimary,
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

  // Horizontal scroll
  horizontalScroll: {
    marginHorizontal: -SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  horizontalCard: {
    width: 300,
    marginRight: SPACING.md,
  },

  // Features grid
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
    overflow: 'hidden',
    position: 'relative',
  },
  featureIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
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
  featureAccent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    borderBottomLeftRadius: RADII.md,
    borderBottomRightRadius: RADII.md,
  },

  // Premium Bun B Section
  bunBSection: {
    marginHorizontal: SPACING.md,
    borderRadius: RADII.xl,
    overflow: 'hidden',
    marginBottom: SPACING.xl,
    height: 420,
    ...SHADOWS.large,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.15)',
  },
  bunBBgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  bunBOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.72)',
  },
  bunBContent: {
    flex: 1,
    padding: SPACING.xl,
    justifyContent: 'flex-end',
  },
  bunBHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    gap: SPACING.lg,
  },
  bunBAvatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    position: 'relative',
  },
  bunBAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  bunBAvatarBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  bunBInfo: {
    flex: 1,
  },
  bunBName: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 1,
    textShadowColor: 'rgba(212, 168, 75, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  bunBRole: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '700',
    marginTop: 4,
    letterSpacing: 1,
  },
  quoteMarkWrap: {
    marginBottom: -8,
    marginLeft: -4,
  },
  quoteMark: {
    fontSize: 48,
    color: COLORS.primary,
    fontWeight: '900',
    opacity: 0.3,
    lineHeight: 48,
  },
  bunBQuote: {
    fontSize: FONT_SIZES.body,
    color: COLORS.textSecondary,
    fontStyle: 'italic',
    lineHeight: 26,
    marginBottom: SPACING.lg,
    maxWidth: '90%',
  },

  // CTA Section
  ctaSection: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginHorizontal: SPACING.md,
    gap: SPACING.sm,
    backgroundColor: COLORS.card,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: SPACING.lg,
    position: 'relative',
    overflow: 'hidden',
  },
  ctaGoldRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(212, 168, 75, 0.08)',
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
