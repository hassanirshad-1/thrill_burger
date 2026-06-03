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
import TrillButton from '../../components/TrillButton';

const STATUS_STEPS = [
  { id: 'placed', label: 'Order Placed', emoji: '📝', time: '12:30 PM' },
  { id: 'preparing', label: 'Preparing', emoji: '🍳', time: '12:35 PM' },
  { id: 'ready', label: 'Ready', emoji: '🍔', time: '12:45 PM' },
  { id: 'completed', label: 'Completed', emoji: '✅', time: '12:50 PM' },
];

export default function OrderDetailsScreen({ route, navigation }) {
  const { order } = route.params;

  // Mock status for now
  const currentStatus = order.status === 'completed' ? 'completed' : 'preparing';
  const activeStepIndex = STATUS_STEPS.findIndex(s => s.id === currentStatus);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollArea}>
        {/* Order Info Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.orderId}>{order.id}</Text>
            <Text style={styles.orderDate}>{order.date} · {order.items.length} items</Text>
          </View>
          <View style={[styles.statusBadge, order.status === 'completed' ? styles.statusCompleted : styles.statusActive]}>
            <Text style={styles.statusText}>{order.status.toUpperCase()}</Text>
          </View>
        </View>

        {/* Tracking Section */}
        {order.status !== 'completed' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Track Your Order</Text>
            <View style={styles.trackingCard}>
              {STATUS_STEPS.map((step, i) => {
                const isPast = i < activeStepIndex;
                const isCurrent = i === activeStepIndex;
                return (
                  <View key={step.id} style={styles.stepRow}>
                    <View style={styles.stepLeft}>
                      <View style={[
                        styles.stepDot,
                        isPast && styles.stepDotPast,
                        isCurrent && styles.stepDotCurrent
                      ]}>
                        {isPast ? <Text style={styles.stepCheck}>✓</Text> : null}
                      </View>
                      {i < STATUS_STEPS.length - 1 && (
                        <View style={[styles.stepLine, isPast && styles.stepLinePast]} />
                      )}
                    </View>
                    <View style={styles.stepRight}>
                      <Text style={[styles.stepLabel, (isPast || isCurrent) && styles.stepLabelActive]}>
                        {step.emoji} {step.label}
                      </Text>
                      {(isPast || isCurrent) && <Text style={styles.stepTime}>{step.time}</Text>}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Items Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Items Ordered</Text>
          <View style={styles.itemsCard}>
            {order.items.map((item, i) => (
              <View key={i} style={styles.itemRow}>
                <View style={styles.itemQty}>
                  <Text style={styles.itemQtyText}>{item.quantity}x</Text>
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  {item.customizations?.length > 0 && (
                    <Text style={styles.itemCustoms}>{item.customizations.join(', ')}</Text>
                  )}
                </View>
                <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${order.total.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tax</Text>
              <Text style={styles.summaryValue}>$2.45</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${(order.total + 2.45).toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Location Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pickup Location</Text>
          <View style={styles.locationCard}>
            <Text style={styles.locName}>Flagship Montrose</Text>
            <Text style={styles.locAddr}>4416 Montrose Blvd, Houston, TX 77006</Text>
            <TrillButton
              title="Get Directions"
              variant="secondary"
              size="small"
              onPress={() => {}}
              style={{ marginTop: SPACING.md }}
            />
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Reorder Button */}
      {order.status === 'completed' && (
        <View style={styles.footer}>
          <TrillButton
            title="Reorder Items"
            variant="primary"
            size="large"
            onPress={() => {}}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollArea: { flex: 1 },
  header: { padding: SPACING.lg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', borderBottomWidth: 1, borderBottomColor: COLORS.cardBorder },
  orderId: { fontSize: FONT_SIZES.h5, fontWeight: '900', color: COLORS.textPrimary },
  orderDate: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4 },
  statusActive: { backgroundColor: COLORS.primary + '20' },
  statusCompleted: { backgroundColor: COLORS.success + '20' },
  statusText: { fontSize: 10, fontWeight: '800', color: COLORS.primary },
  section: { paddingHorizontal: SPACING.md, marginTop: SPACING.lg },
  sectionTitle: { fontSize: FONT_SIZES.bodySmall, fontWeight: '800', color: COLORS.primary, marginBottom: SPACING.md, textTransform: 'uppercase', letterSpacing: 1 },
  trackingCard: { backgroundColor: COLORS.surface, padding: SPACING.lg, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder },
  stepRow: { flexDirection: 'row', minHeight: 60 },
  stepLeft: { width: 30, alignItems: 'center' },
  stepDot: { width: 20, height: 20, borderRadius: 10, backgroundColor: COLORS.background, borderWidth: 2, borderColor: COLORS.cardBorder, zIndex: 1 },
  stepDotPast: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  stepDotCurrent: { borderColor: COLORS.primary, backgroundColor: COLORS.background },
  stepCheck: { color: COLORS.black, fontSize: 12, fontWeight: 'bold', textAlign: 'center', lineHeight: 16 },
  stepLine: { position: 'absolute', top: 20, bottom: 0, width: 2, backgroundColor: COLORS.cardBorder },
  stepLinePast: { backgroundColor: COLORS.primary },
  stepRight: { flex: 1, paddingLeft: SPACING.md, paddingTop: 2 },
  stepLabel: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textMuted, fontWeight: '600' },
  stepLabelActive: { color: COLORS.textPrimary, fontWeight: '700' },
  stepTime: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  itemsCard: { backgroundColor: COLORS.surface, padding: SPACING.lg, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder },
  itemRow: { flexDirection: 'row', marginBottom: SPACING.md },
  itemQty: { width: 30 },
  itemQtyText: { fontSize: FONT_SIZES.caption, fontWeight: '800', color: COLORS.primary },
  itemInfo: { flex: 1 },
  itemName: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  itemCustoms: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  itemPrice: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textSecondary, fontWeight: '600' },
  divider: { height: 1, backgroundColor: COLORS.cardBorder, marginVertical: SPACING.md },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs },
  summaryLabel: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary },
  summaryValue: { fontSize: FONT_SIZES.caption, color: COLORS.textPrimary, fontWeight: '600' },
  totalRow: { marginTop: SPACING.sm, paddingTop: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.cardBorder },
  totalLabel: { fontSize: FONT_SIZES.bodySmall, fontWeight: '800', color: COLORS.textPrimary },
  totalValue: { fontSize: FONT_SIZES.body, fontWeight: '900', color: COLORS.primary },
  locationCard: { backgroundColor: COLORS.surface, padding: SPACING.lg, borderRadius: RADII.lg, borderWidth: 1, borderColor: COLORS.cardBorder },
  locName: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  locAddr: { fontSize: FONT_SIZES.caption, color: COLORS.textSecondary, marginTop: 2 },
  footer: { padding: SPACING.lg, backgroundColor: COLORS.background, borderTopWidth: 1, borderTopColor: COLORS.cardBorder },
});
