import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import CartItemRow from '../../components/CartItemRow';
import TrillButton from '../../components/TrillButton';
import { useCart } from '../../context/CartContext';

export default function CartScreen({ navigation }) {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    tax,
    deliveryFee,
    discount,
    total,
    promoCode,
    applyPromo,
    removePromo,
    clearCart,
    deliveryType,
    setDeliveryType,
    specialInstructions,
    setSpecialInstructions,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = () => {
    const code = promoInput.toUpperCase().trim();
    if (code === 'TRILL10') {
      applyPromo(code, subtotal * 0.1);
      setPromoError('');
      setPromoInput('');
    } else if (code === 'FREESHIP') {
      applyPromo(code, 3.99);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptyText}>Add some Trill items to get started!</Text>
        <TrillButton
          title="Browse Menu"
          variant="primary"
          size="medium"
          onPress={() => navigation.navigate('MenuTab')}
          style={{ marginTop: SPACING.lg }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollArea}>
        {/* Delivery/Pickup Toggle */}
        <View style={styles.deliveryToggle}>
          <TouchableOpacity
            style={[styles.deliveryOption, deliveryType === 'pickup' && styles.deliveryOptionActive]}
            onPress={() => setDeliveryType('pickup')}
          >
            <Text style={styles.deliveryEmoji}>🚶</Text>
            <Text style={[styles.deliveryLabel, deliveryType === 'pickup' && styles.deliveryLabelActive]}>
              Pickup
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.deliveryOption, deliveryType === 'delivery' && styles.deliveryOptionActive]}
            onPress={() => setDeliveryType('delivery')}
          >
            <Text style={styles.deliveryEmoji}>🚚</Text>
            <Text style={[styles.deliveryLabel, deliveryType === 'delivery' && styles.deliveryLabelActive]}>
              Delivery
            </Text>
          </TouchableOpacity>
        </View>

        {/* Cart Items */}
        <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>Your Items ({items.length})</Text>
          {items.map((item, index) => (
            <CartItemRow
              key={index}
              item={item}
              onRemove={() => removeItem(index)}
              onUpdateQuantity={(qty) => updateQuantity(index, qty)}
            />
          ))}
        </View>

        {/* Special Instructions */}
        <View style={styles.instructionsSection}>
          <Text style={styles.sectionTitle}>Special Instructions</Text>
          <TextInput
            style={styles.instructionsInput}
            placeholder="Add a note (extra napkins, no onions, etc.)"
            placeholderTextColor={COLORS.textMuted}
            multiline
            value={specialInstructions}
            onChangeText={setSpecialInstructions}
          />
        </View>

        {/* Promo Code */}
        <View style={styles.promoSection}>
          <Text style={styles.sectionTitle}>Promo Code</Text>
          {promoCode ? (
            <View style={styles.promoApplied}>
              <View style={styles.promoAppliedInfo}>
                <Text style={styles.promoAppliedLabel}>Code Applied:</Text>
                <Text style={styles.promoAppliedCode}>{promoCode}</Text>
              </View>
              <TouchableOpacity onPress={removePromo}>
                <Text style={styles.promoRemove}>Remove</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.promoInputContainer}>
              <TextInput
                style={[styles.promoInput, promoError && styles.promoInputError]}
                placeholder="Enter code (e.g. TRILL10)"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="characters"
                value={promoInput}
                onChangeText={setPromoInput}
              />
              <TouchableOpacity style={styles.promoBtn} onPress={handleApplyPromo}>
                <Text style={styles.promoBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>
          )}
          {promoError ? <Text style={styles.errorText}>{promoError}</Text> : null}
        </View>

        {/* Order Summary */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>
          {deliveryType === 'delivery' && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
            </View>
          )}
          {discount > 0 && (
            <View style={[styles.summaryRow, styles.discountRow]}>
              <Text style={styles.discountLabel}>Discount</Text>
              <Text style={styles.discountValue}>-${discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.footer}>
        <TrillButton
          title={`Checkout · $${total.toFixed(2)}`}
          variant="primary"
          size="large"
          onPress={() => navigation.navigate('CheckoutScreen')}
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.background,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: FONT_SIZES.h3,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  deliveryToggle: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    margin: SPACING.md,
    borderRadius: RADII.md,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  deliveryOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADII.sm,
    gap: 8,
  },
  deliveryOptionActive: {
    backgroundColor: COLORS.primary,
  },
  deliveryEmoji: {
    fontSize: 18,
  },
  deliveryLabel: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  deliveryLabelActive: {
    color: COLORS.black,
  },
  itemsSection: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.md,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  instructionsSection: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  instructionsInput: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.bodySmall,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  promoSection: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  promoInputContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  promoInput: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADII.md,
    padding: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.bodySmall,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  promoInputError: {
    borderColor: COLORS.error,
  },
  promoBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoBtnText: {
    color: COLORS.black,
    fontWeight: '700',
    fontSize: FONT_SIZES.bodySmall,
  },
  promoApplied: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.success + '20',
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  promoAppliedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  promoAppliedLabel: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textSecondary,
  },
  promoAppliedCode: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.success,
  },
  promoRemove: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.error,
    fontWeight: '600',
  },
  errorText: {
    color: COLORS.error,
    fontSize: FONT_SIZES.caption,
    marginTop: 4,
    marginLeft: 4,
  },
  summarySection: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    padding: SPACING.lg,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  discountRow: {
    marginTop: 4,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
  },
  discountLabel: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.success,
    fontWeight: '600',
  },
  discountValue: {
    fontSize: FONT_SIZES.bodySmall,
    color: COLORS.success,
    fontWeight: '700',
  },
  totalRow: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 2,
    borderTopColor: COLORS.cardBorder,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: FONT_SIZES.body,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  totalValue: {
    fontSize: FONT_SIZES.h4,
    fontWeight: '900',
    color: COLORS.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    paddingBottom: 34, // Safe area for iPhone home indicator
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    ...SHADOWS.large,
  },
});
