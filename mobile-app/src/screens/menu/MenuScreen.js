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

const SORT_OPTIONS = [
  { id: 'popularity', name: 'Popular', icon: '🔥' },
  { id: 'price_low', name: 'Price: Low to High', icon: '⬇️' },
  { id: 'price_high', name: 'Price: High to Low', icon: '⬆️' },
  { id: 'rating', name: 'Top Rated', icon: '⭐' },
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
          <Text style={styles.searchIcon}>🔍</Text>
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
          <Text style={styles.sortIcon}>{SORT_OPTIONS.find(o => o.id === sortBy)?.icon || '↕️'}</Text>
        </TouchableOpacity>
      </View>

      {/* Sort Options Overlay (Simple) */}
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
              <Text style={styles.sortOptionText}>{option.icon} {option.name}</Text>
              {sortBy === option.id && <Text style={styles.checkIcon}>✓</Text>}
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
              <Text style={styles.categoryEmoji}>
                {cat.id === 'most-ordered' ? '🔥' :
                 cat.id === 'burgers-only' ? '🍔' :
                 cat.id === 'combos' ? '🍽️' :
                 cat.id === 'sides' ? '🍟' :
                 cat.id === 'drinks' ? '🥤' :
                 cat.id === 'kids' ? '🧒' : '🍔'}
              </Text>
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
            <Text style={styles.emptyEmoji}>🔍</Text>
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
  sortIcon: {
    fontSize: 18,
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
  sortOptionText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  checkIcon: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: SPACING.sm,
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
  categoryEmoji: {
    fontSize: 14,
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
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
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
  },
  listContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: SPACING.md,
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
