import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/menu';
import MenuItemCard from '../../components/MenuItemCard';
import BrandIcon from '../../components/BrandIcon';

// Map category IDs to BrandIcon names
const CATEGORY_ICON_MAP = {
  'most-ordered': 'fire',
  'burgers-only': 'burger',
  'combos': 'star',
  'sides': 'fire',
  'drinks': 'diamond',
  'kids': 'star',
};

const SORT_OPTIONS = [
  { id: 'popularity', name: 'Popular', indicator: 'HOT' },
  { id: 'price_low', name: 'Price: Low', indicator: '↓$' },
  { id: 'price_high', name: 'Price: High', indicator: '↑$' },
  { id: 'rating', name: 'Top Rated', indicator: '★' },
];

export default function MenuScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState('popularity');
  const [showSort, setShowSort] = useState(false);

  const filteredItems = useMemo(() => {
    let items = [...MENU_ITEMS];

    if (selectedCategory) {
      if (selectedCategory === 'most-ordered') {
        items = items.filter((item) => item.popular);
      } else {
        items = items.filter((item) => item.category === selectedCategory);
      }
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price_low':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
      default:
        items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
        break;
    }

    return items;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <View style={styles.container}>
      {/* Search & Sort Bar */}
      <View style={styles.headerContainer}>
        <View style={styles.searchBar}>
          {/* Search icon built with views */}
          <View style={styles.searchIconWrap}>
            <View style={styles.searchLens} />
            <View style={styles.searchHandle} />
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="Search menu..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[styles.sortToggle, showSort && styles.sortToggleActive]}
          onPress={() => setShowSort(!showSort)}
        >
          <Text style={[styles.sortIndicator, showSort && styles.sortIndicatorActive]}>
            {SORT_OPTIONS.find(o => o.id === sortBy)?.indicator || '↕'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sort Options Overlay */}
      {showSort && (
        <View style={styles.sortDropdown}>
          {SORT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[styles.sortOption, sortBy === option.id && styles.sortOptionActive]}
              onPress={() => {
                setSortBy(option.id);
                setShowSort(false);
              }}
            >
              <View style={styles.sortOptionRow}>
                <Text style={[
                  styles.sortOptionIndicator,
                  sortBy === option.id && styles.sortOptionIndicatorActive,
                ]}>
                  {option.indicator}
                </Text>
                <Text style={styles.sortOptionText}>{option.name}</Text>
              </View>
              {sortBy === option.id && (
                <View style={styles.checkDot} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Categories */}
      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          <TouchableOpacity
            style={[styles.categoryChip, !selectedCategory && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(null)}
          >
            <Text style={[styles.categoryChipText, !selectedCategory && styles.categoryChipTextActive]}>
              All
            </Text>
          </TouchableOpacity>
          {MENU_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryChip,
                selectedCategory === cat.id && styles.categoryChipActive,
                selectedCategory === cat.id && { borderColor: cat.color },
              ]}
              onPress={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
            >
              <BrandIcon
                name={CATEGORY_ICON_MAP[cat.id] || 'burger'}
                size={14}
                color={selectedCategory === cat.id ? cat.color : COLORS.textMuted}
              />
              <Text style={[styles.categoryChipText, selectedCategory === cat.id && styles.categoryChipTextActive]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menu Items */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.menuHeader}>
            <Image
              source={require('../../../assets/images/Thrill Burges menu banner.avif')}
              style={styles.menuBanner}
              resizeMode="cover"
            />
            <View style={styles.menuBannerOverlay}>
              <View style={styles.menuBannerAccent} />
              <Text style={styles.menuBannerTitle}>OUR MENU</Text>
              <Text style={styles.menuBannerSubtitle}>Smashed to perfection</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <MenuItemCard
            item={item}
            showCategory={!!selectedCategory}
            onPress={() => navigation.navigate('MenuItemDetails', { item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIconWrap}>
              <View style={styles.emptyLens} />
              <View style={styles.emptyHandle} />
            </View>
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptyText}>Try a different search or category</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    height: 44,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  // Custom search icon
  searchIconWrap: {
    marginRight: SPACING.sm,
    width: 16,
    height: 16,
    position: 'relative',
  },
  searchLens: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.textMuted,
  },
  searchHandle: {
    width: 6,
    height: 2,
    backgroundColor: COLORS.textMuted,
    position: 'absolute',
    bottom: 1,
    right: 0,
    transform: [{ rotate: '45deg' }],
    borderRadius: 1,
  },
  sortToggle: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  sortToggleActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  sortIndicator: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
  sortIndicatorActive: {
    color: COLORS.primary,
  },
  sortDropdown: {
    position: 'absolute',
    top: 70,
    right: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.xs,
    zIndex: 1000,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    ...SHADOWS.medium,
    minWidth: 200,
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderRadius: RADII.sm,
  },
  sortOptionActive: {
    backgroundColor: COLORS.surfaceLight,
  },
  sortOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  sortOptionIndicator: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.textMuted,
    width: 28,
    textAlign: 'center',
  },
  sortOptionIndicatorActive: {
    color: COLORS.primary,
  },
  sortOptionText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  checkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.body,
    color: COLORS.textPrimary,
  },
  clearIcon: {
    fontSize: 16,
    color: COLORS.textMuted,
    padding: 4,
  },
  categoriesWrapper: {
    height: 44,
    marginBottom: SPACING.sm,
  },
  categoriesContainer: {
    flex: 1,
  },
  categoriesContent: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.full,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    height: 36,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary + '20',
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: COLORS.primary,
  },
  menuHeader: {
    height: 180,
    width: '100%',
    marginBottom: SPACING.md,
    borderRadius: RADII.md,
    overflow: 'hidden',
    position: 'relative',
  },
  menuBanner: {
    width: '100%',
    height: '100%',
  },
  menuBannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuBannerAccent: {
    width: 40,
    height: 3,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
  menuBannerTitle: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.h3,
    fontWeight: '900',
    letterSpacing: 4,
  },
  menuBannerSubtitle: {
    color: COLORS.white,
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  // Custom empty search icon
  emptyIconWrap: {
    width: 48,
    height: 48,
    marginBottom: SPACING.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyLens: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: COLORS.textMuted,
    opacity: 0.5,
  },
  emptyHandle: {
    width: 12,
    height: 3,
    backgroundColor: COLORS.textMuted,
    opacity: 0.5,
    transform: [{ rotate: '45deg' }],
    marginTop: -3,
    marginLeft: 15,
    borderRadius: 2,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.h5,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  emptyText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textMuted,
  },
});
