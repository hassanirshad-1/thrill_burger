import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function MenuDetailsScreen({ route, navigation }) {
  const { item } = route.params;
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] || null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const currentPrice = selectedSize ? selectedSize.price : item.price;

  const toggleTopping = (topping) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.name === topping.name)
        ? prev.filter((t) => t.name !== topping.name)
        : [...prev, topping]
    );
  };

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.name === extra.name)
        ? prev.filter((e) => e.name !== extra.name)
        : [...prev, extra]
    );
  };

  const customizationsPrice = selectedToppings.reduce((s, t) => s + t.price, 0);
  const totalPrice = (currentPrice + customizationsPrice) * quantity;

  const handleAddToCart = () => {
    const customizationNames = [
      ...selectedToppings.map((t) => t.name),
      ...selectedExtras.map((e) => e.name),
    ];

    addItem({
      id: item.id + (selectedSize ? '-' + selectedSize.name : ''),
      name: item.name + (selectedSize ? ` (${selectedSize.name})` : ''),
      price: currentPrice + customizationsPrice,
      quantity,
      category: item.category,
      customizations: customizationNames,
    });

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const favorite = isFavorite(item.id);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={item.image}
            style={styles.itemImage}
            contentFit="cover"
            transition={300}
          />
          {item.tags?.includes('bestseller') && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>BESTSELLER</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.favoriteBtn}
            onPress={() => toggleFavorite(item)}
          >
            <Text style={styles.favoriteIcon}>{favorite ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        {/* Basic Info */}
        <View style={styles.infoSection}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.meta}>
            <Text style={styles.rating}>★ {item.rating}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.calories}>{item.calories} cal</Text>
            {item.tags?.includes('award-winning') && (
              <>
                <Text style={styles.dot}>·</Text>
                <Text style={styles.awardTag}>🏆 Award Winner</Text>
              </>
            )}
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'description' && styles.activeTab]}
            onPress={() => setActiveTab('description')}
          >
            <Text style={[styles.tabText, activeTab === 'description' && styles.activeTabText]}>
              Details
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'customize' && styles.activeTab]}
            onPress={() => setActiveTab('customize')}
          >
            <Text style={[styles.tabText, activeTab === 'customize' && styles.activeTabText]}>
              Customize
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'description' ? (
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionText}>{item.longDescription || item.description}</Text>
            {item.includes && (
              <View style={styles.includes}>
                <Text style={styles.includesTitle}>Includes:</Text>
                {item.includes.map((inc, i) => (
                  <Text key={i} style={styles.includeItem}>✓ {inc}</Text>
                ))}
              </View>
            )}
          </View>
        ) : (
          <View style={styles.customizeSection}>
            {/* Size Selection */}
            {item.sizes && item.sizes.length > 1 && (
              <View style={styles.optionGroup}>
                <Text style={styles.optionTitle}>Size</Text>
                <View style={styles.sizeOptions}>
                  {item.sizes.map((size) => (
                    <TouchableOpacity
                      key={size.name}
                      style={[styles.sizeOption, selectedSize?.name === size.name && styles.sizeOptionActive]}
                      onPress={() => setSelectedSize(size)}
                    >
                      <Text style={[styles.sizeName, selectedSize?.name === size.name && styles.sizeNameActive]}>
                        {size.name}
                      </Text>
                      <Text style={[styles.sizePrice, selectedSize?.name === size.name && styles.sizePriceActive]}>
                        ${size.price.toFixed(2)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Toppings */}
            {item.customizations?.toppings && (
              <View style={styles.optionGroup}>
                <Text style={styles.optionTitle}>Add-ons</Text>
                {item.customizations.toppings.map((topping) => (
                  <TouchableOpacity
                    key={topping.name}
                    style={[styles.optionRow, selectedToppings.some((t) => t.name === topping.name) && styles.optionRowActive]}
                    onPress={() => toggleTopping(topping)}
                  >
                    <View style={styles.checkbox}>
                      {selectedToppings.some((t) => t.name === topping.name) && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </View>
                    <Text style={styles.optionLabel}>{topping.name}</Text>
                    <Text style={styles.optionPrice}>
                      {topping.price > 0 ? `+$${topping.price.toFixed(2)}` : 'Free'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Extras/Substitutions */}
            {item.customizations?.extras && (
              <View style={styles.optionGroup}>
                <Text style={styles.optionTitle}>Extras & Substitutions</Text>
                {item.customizations.extras.map((extra) => (
                  <TouchableOpacity
                    key={extra.name}
                    style={[styles.optionRow, selectedExtras.some((e) => e.name === extra.name) && styles.optionRowActive]}
                    onPress={() => toggleExtra(extra)}
                  >
                    <View style={styles.checkbox}>
                      {selectedExtras.some((e) => e.name === extra.name) && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </View>
                    <Text style={styles.optionLabel}>{extra.name}</Text>
                    <Text style={styles.optionPrice}>
                      {extra.price > 0 ? `+$${extra.price.toFixed(2)}` : extra.price < 0 ? `-$${Math.abs(extra.price).toFixed(2)}` : 'Free'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      {/* Bottom Bar - fixed outside ScrollView */}
      <View style={styles.bottomBar}>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Text style={styles.qtyBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <TrillButton
          title={addedToCart ? '✓ Added!' : `Add to Cart · $${totalPrice.toFixed(2)}`}
          variant="primary"
          size="medium"
          onPress={handleAddToCart}
          style={{ flex: 1 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollArea: {
    flex: 1,
  },
  imageContainer: {
    height: 300,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    position: 'relative',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: SPACING.md,
    left: SPACING.md,
    backgroundColor: COLORS.error,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.sm,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.caption,
    fontWeight: '800',
  },
  favoriteBtn: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    width: 40,
    height: 40,
    backgroundColor: COLORS.overlay,
    borderRadius: RADII.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 20,
  },
  infoSection: {
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  name: {
    fontSize: FONT_SIZES.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rating: { color: COLORS.primary, fontWeight: '700' },
  dot: { color: COLORS.textMuted },
  calories: { color: COLORS.textSecondary },
  awardTag: { color: COLORS.primary, fontWeight: '600' },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    marginTop: SPACING.md,
  },
  tab: {
    paddingVertical: SPACING.md,
    marginRight: SPACING.lg,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  descriptionSection: {
    padding: SPACING.lg,
  },
  descriptionText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  includes: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
  },
  includesTitle: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  includeItem: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  customizeSection: {
    padding: SPACING.lg,
  },
  optionGroup: {
    marginBottom: SPACING.xl,
  },
  optionTitle: {
    fontSize: FONT_SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  sizeOptions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  sizeOption: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: 'center',
  },
  sizeOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '10',
  },
  sizeName: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  sizeNameActive: {
    color: COLORS.primary,
  },
  sizePrice: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  sizePriceActive: {
    color: COLORS.primary,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  optionRowActive: {
    backgroundColor: COLORS.surface,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  optionLabel: {
    flex: 1,
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textPrimary,
  },
  optionPrice: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
  },
  bottomBar: {
    padding: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  qtyBtnText: {
    fontSize: 20,
    color: COLORS.textPrimary,
  },
  qtyText: {
    fontSize: FONT_SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
    minWidth: 20,
    textAlign: 'center',
  },
});
