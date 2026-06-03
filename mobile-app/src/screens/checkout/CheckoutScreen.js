import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII, SHADOWS } from '../../theme';
import TrillButton from '../../components/TrillButton';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function CheckoutScreen({ navigation }) {
  const { user, isLoggedIn } = useAuth();
  const {
    items,
    subtotal,
    tax,
    deliveryFee,
    discount,
    total,
    deliveryType,
    clearCart,
  } = useCart();

  const [selectedAddress, setSelectedAddress] = useState(
    user?.addresses?.find((a) => a.isDefault)?.id || null
  );
  const [selectedPayment, setSelectedPayment] = useState(
    user?.paymentMethods?.find((p) => p.isDefault)?.id || null
  );
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isLoggedIn) {
    return (
      <View style={styles.authRequired}>
        <Text style={styles.authEmoji}>🔒</Text>
        <Text style={styles.authTitle}>Sign in to Checkout</Text>
        <Text style={styles.authText}>Please log in or create an account to place your order.</Text>
        <TrillButton
          title="Sign In"
          variant="primary"
          size="medium"
          onPress={() => navigation.navigate('AccountTab', { screen: 'LoginScreen' })}
          style={{ marginTop: SPACING.lg }}
        />
      </View>
    );
  }

  const handlePlaceOrder = () => {
    if (!selectedAddress && deliveryType === 'delivery') {
      Alert.alert('Address Required', 'Please select a delivery address.');
      return;
    }
    if (!selectedPayment) {
      Alert.alert('Payment Required', 'Please select a payment method.');
      return;
    }

    setIsPlacingOrder(true);
    setTimeout(() => {
      setIsPlacingOrder(false);
      setOrderPlaced(true);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <View style={styles.successContainer}>
        <Text style={styles.successEmoji}>🎉</Text>
        <Text style={styles.successTitle}>Order Placed!</Text>
        <Text style={styles.successText}>
          Your Trill order is being prepared. We'll notify you when it's ready!
        </Text>
        <View style={styles.orderNumberCard}>
          <Text style={styles.orderNumberLabel}>Order #</Text>
          <Text style={styles.orderNumber}>TRILL-{Math.floor(Math.random() * 10000)}</Text>
        </View>
        <Text style={styles.estTime}>Estimated ready in 15-20 minutes</Text>
        <TrillButton
          title="View Order Status"
          variant="secondary"
          size="medium"
          onPress={() => {
            clearCart();
            navigation.navigate('OrdersTab');
          }}
          style={{ marginTop: SPACING.lg }}
        />
        <TrillButton
          title="Back to Home"
          variant="ghost"
          size="small"
          onPress={() => {
            clearCart();
            navigation.navigate('HomeTab');
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollArea}>
        {/* Order Type Info */}
        <View style={styles.section}>
          <View style={styles.orderTypeBanner}>
            <Text style={styles.orderTypeEmoji}>{deliveryType === 'delivery' ? '🚚' : '🚶'}</Text>
            <View>
              <Text style={styles.orderTypeTitle}>
                {deliveryType === 'delivery' ? 'Delivery Order' : 'Pickup Order'}
              </Text>
              <Text style={styles.orderTypeSub}>
                {deliveryType === 'delivery' ? 'Delivering to your address' : 'Pickup from Flagship Montrose'}
              </Text>
            </View>
          </View>
        </View>

        {/* Address Selection */}
        {deliveryType === 'delivery' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            {user?.addresses?.map((addr) => (
              <TouchableOpacity
                key={addr.id}
                style={[styles.addressCard, selectedAddress === addr.id && styles.selectedCard]}
                onPress={() => setSelectedAddress(addr.id)}
              >
                <View style={[styles.radio, selectedAddress === addr.id && styles.radioSelected]} />
                <View style={styles.addressInfo}>
                  <Text style={styles.addressLabel}>{addr.label}</Text>
                  <Text style={styles.addressText}>{addr.street}, {addr.city}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.addBtn}>
              <Text style={styles.addBtnText}>+ Add New Address</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Payment Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {user?.paymentMethods?.map((pm) => (
            <TouchableOpacity
              key={pm.id}
              style={[styles.paymentCard, selectedPayment === pm.id && styles.selectedCard]}
              onPress={() => setSelectedPayment(pm.id)}
            >
              <View style={[styles.radio, selectedPayment === pm.id && styles.radioSelected]} />
              <View style={styles.paymentInfo}>
                <Text style={styles.paymentText}>
                  {pm.type.toUpperCase()} •••• {pm.last4}
                </Text>
                <Text style={styles.paymentExpiry}>Expires {pm.expiry}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add New Payment</Text>
          </TouchableOpacity>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryCard}>
            {items.map((item, i) => (
              <View key={i} style={styles.itemRow}>
                <Text style={styles.itemQty}>{item.quantity}x</Text>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.divider} />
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
              <View style={styles.summaryRow}>
                <Text style={styles.discountLabel}>Discount</Text>
                <Text style={styles.discountValue}>-${discount.toFixed(2)}</Text>
              </View>
            )}
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.footer}>
        <TrillButton
          title={isPlacingOrder ? 'Processing...' : `Place Order · $${total.toFixed(2)}`}
          variant="primary"
          size="large"
          onPress={handlePlaceOrder}
          disabled={isPlacingOrder}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollArea: { flex: 1 },
  authRequired: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.xl },
  authEmoji: { fontSize: 64, marginBottom: SPACING.md },
  authTitle: { fontSize: FONT_SIZES.h3, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  authText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, textAlign: 'center' },
  section: { paddingHorizontal: SPACING.md, marginTop: SPACING.lg },
  sectionTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '800', color: COLORS.primary, marginBottom: SPACING.md, textTransform: 'uppercase', letterSpacing: 1 },
  orderTypeBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.cardBorder, gap: SPACING.md },
  orderTypeEmoji: { fontSize: 32 },
  orderTypeTitle: { fontSize: FONT_SIZES.body, fontWeight: '700', color: COLORS.textPrimary },
  orderTypeSub: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  addressCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.cardBorder, marginBottom: SPACING.sm },
  paymentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, padding: SPACING.md, borderRadius: RADII.md, borderWidth: 1, borderColor: COLORS.cardBorder, marginBottom: SPACING.sm },
  selectedCard: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '10' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: COLORS.cardBorder, marginRight: SPACING.md },
  radioSelected: { borderColor: COLORS.primary, borderWidth: 6 },
  addressInfo: { flex: 1 },
  addressLabel: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  addressText: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  paymentInfo: { flex: 1 },
  paymentText: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  paymentExpiry: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  addBtn: { paddingVertical: SPACING.sm },
  addBtnText: { fontSize: FONT_SIZES.caption, color: COLORS.primary, fontWeight: '600' },
  summaryCard: { backgroundColor: COLORS.surface, padding: SPACING.lg, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder },
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.sm, gap: SPACING.sm },
  itemQty: { fontSize: FONT_SIZES.caption, fontWeight: '700', color: COLORS.primary, width: 25 },
  itemName: { flex: 1, fontSize: FONT_SIZES.caption, color: COLORS.textPrimary },
  itemPrice: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.cardBorder, marginVertical: SPACING.md },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  summaryLabel: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary },
  summaryValue: { fontSize: FONT_SIZES.caption, color: COLORS.textPrimary, fontWeight: '600' },
  discountLabel: { fontSize: FONT_SIZES.caption, color: COLORS.success, fontWeight: '600' },
  discountValue: { fontSize: FONT_SIZES.caption, color: COLORS.success, fontWeight: '700' },
  totalRow: { marginTop: SPACING.md, paddingTop: SPACING.md, borderTopWidth: 1, borderTopColor: COLORS.cardBorder },
  totalLabel: { fontSize: FONT_SIZES.body, fontWeight: '800', color: COLORS.textPrimary },
  totalValue: { fontSize: FONT_SIZES.h4, fontWeight: '900', color: COLORS.primary },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: SPACING.lg, paddingBottom: 34, backgroundColor: COLORS.background, borderTopWidth: 1, borderTopColor: COLORS.cardBorder, ...SHADOWS.large },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.xxl, backgroundColor: COLORS.background },
  successEmoji: { fontSize: 80, marginBottom: SPACING.lg },
  successTitle: { fontSize: FONT_SIZES.h2, fontWeight: '900', color: COLORS.primary, marginBottom: SPACING.md },
  successText: { fontSize: FONT_SIZES.body, color: COLORS.textSecondary, textAlign: 'center', marginBottom: SPACING.xl, lineHeight: 24 },
  orderNumberCard: { backgroundColor: COLORS.surface, padding: SPACING.lg, borderRadius: RADII.md, alignItems: 'center', borderWidth: 1, borderColor: COLORS.cardBorder, width: '100%', marginBottom: SPACING.lg },
  orderNumberLabel: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 4 },
  orderNumber: { fontSize: FONT_SIZES.h3, fontWeight: '800', color: COLORS.textPrimary },
  estTime: { fontSize: FONT_SIZES.bodySmall, color: COLORS.success, fontWeight: '700', marginBottom: SPACING.xl },
});
