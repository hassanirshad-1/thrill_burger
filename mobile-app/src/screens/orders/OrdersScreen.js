import React, { useState } from 'react';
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

const ACTIVE_ORDERS = [
  {
    id: 'TRILL-8921',
    status: 'preparing',
    items: ['Double Trill Burger', 'Trill Fries (Large)', 'Fountain Drink'],
    total: 22.97,
    date: '2024-01-15',
    estimatedReady: '18:50',
    location: 'Montrose (Flagship)',
    deliveryType: 'pickup',
  },
];

const ORDER_HISTORY = [
  {
    id: 'TRILL-8845',
    status: 'completed',
    items: ['Trill Burger Combo', 'Trill Milkshake'],
    total: 22.98,
    date: '2024-01-12',
    completedAt: '2024-01-12T12:35:00',
    location: 'Spring',
    deliveryType: 'pickup',
  },
  {
    id: 'TRILL-8752',
    status: 'completed',
    items: ['Bun B Signature', 'Loaded Trill Fries', 'Fountain Drink (Large)'],
    total: 31.47,
    date: '2024-01-08',
    completedAt: '2024-01-08T19:25:00',
    location: 'Montrose (Flagship)',
    deliveryType: 'pickup',
  },
  {
    id: 'TRILL-8623',
    status: 'completed',
    items: ['Double Trill Combo', 'Trill Milkshake (Chocolate)'],
    total: 27.48,
    date: '2024-01-05',
    completedAt: '2024-01-05T13:55:00',
    location: 'Missouri City',
    deliveryType: 'delivery',
  },
];

const STATUS_STEPS = [
  { key: 'confirmed', label: 'Confirmed', emoji: '✅' },
  { key: 'preparing', label: 'Preparing', emoji: '👨‍🍳' },
  { key: 'ready', label: 'Ready', emoji: '📦' },
  { key: 'completed', label: 'Completed', emoji: '🎉' },
];

export default function OrdersScreen({ navigation }) {
  const { isLoggedIn } = useAuth();
  const [activeTab, setActiveTab] = useState('active');

  if (!isLoggedIn) {
    return (
      <View style={styles.authRequired}>
        <Text style={styles.authEmoji}>🔒</Text>
        <Text style={styles.authTitle}>Sign in to View Orders</Text>
        <Text style={styles.authText}>Log in to see your active orders and history.</Text>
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

  const getCurrentStepIndex = (status) => {
    return STATUS_STEPS.findIndex((s) => s.key === status);
  };

  return (
    <View style={styles.container}>
      {/* Tab Switcher */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
            Active Orders
          </Text>
          {ACTIVE_ORDERS.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{ACTIVE_ORDERS.length}</Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.activeTab]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
            History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === 'active' ? (
          ACTIVE_ORDERS.length > 0 ? (
            ACTIVE_ORDERS.map((order) => (
              <TouchableOpacity
                key={order.id}
                style={styles.orderCard}
                onPress={() => navigation.navigate('OrderDetailsScreen', { order })}
              >
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>{order.id}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>
                      {STATUS_STEPS.find((s) => s.key === order.status)?.emoji}{' '}
                      {STATUS_STEPS.find((s) => s.key === order.status)?.label}
                    </Text>
                  </View>
                </View>

                {/* Progress Tracker */}
                <View style={styles.progressContainer}>
                  {STATUS_STEPS.map((step, i) => {
                    const currentIndex = getCurrentStepIndex(order.status);
                    const isCompleted = i <= currentIndex;
                    const isCurrent = i === currentIndex;
                    return (
                      <View key={step.key} style={styles.progressStep}>
                        <View style={[
                          styles.progressDot,
                          isCompleted && styles.progressDotCompleted,
                          isCurrent && styles.progressDotCurrent,
                        ]}>
                          <Text style={styles.progressEmoji}>{step.emoji}</Text>
                        </View>
                        {i < STATUS_STEPS.length - 1 && (
                          <View style={[
                            styles.progressLine,
                            i < currentIndex && styles.progressLineCompleted,
                          ]} />
                        )}
                      </View>
                    );
                  })}
                </View>

                <Text style={styles.estTime}>⏰ Ready by {order.estimatedReady}</Text>

                <View style={styles.orderDetails}>
                  <Text style={styles.detailsLabel}>{order.location} · {order.deliveryType.toUpperCase()}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📋</Text>
              <Text style={styles.emptyTitle}>No Active Orders</Text>
              <Text style={styles.emptyText}>Place an order to see it here!</Text>
              <TrillButton
                title="Start Ordering"
                variant="primary"
                size="medium"
                onPress={() => navigation.navigate('MenuTab')}
                style={{ marginTop: SPACING.lg }}
              />
            </View>
          )
        ) : (
          ORDER_HISTORY.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={styles.historyCard}
              activeOpacity={0.7}
              onPress={() => navigation.navigate('OrderDetailsScreen', { order })}
            >
              <View style={styles.historyHeader}>
                <Text style={styles.historyId}>{order.id}</Text>
                <Text style={styles.historyDate}>{order.date}</Text>
              </View>
              <View style={styles.historyFooter}>
                <Text style={styles.historyLocation}>{order.location}</Text>
                <Text style={styles.historyTotal}>${order.total.toFixed(2)}</Text>
              </View>
              <TouchableOpacity style={styles.reorderBtn}>
                <Text style={styles.reorderText}>🔁 Reorder</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}
        <View style={{ height: 80 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  authRequired: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', padding: SPACING.xl },
  authEmoji: { fontSize: 64, marginBottom: SPACING.md },
  authTitle: { fontSize: FONT_SIZES.h3, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  authText: { fontSize: FONT_SIZES.body, color: COLORS.textMuted, textAlign: 'center' },
  tabRow: { flexDirection: 'row', margin: SPACING.md, backgroundColor: COLORS.surface, borderRadius: RADII.md, padding: 4, borderWidth: 1, borderColor: COLORS.cardBorder },
  tab: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: SPACING.sm, borderRadius: RADII.sm, gap: 8 },
  activeTab: { backgroundColor: COLORS.primary },
  tabText: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textSecondary },
  activeTabText: { color: COLORS.black },
  badge: { backgroundColor: COLORS.error, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '800' },
  orderCard: { backgroundColor: COLORS.card, marginHorizontal: SPACING.md, marginBottom: SPACING.md, borderRadius: RADII.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.cardBorder, ...SHADOWS.small },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
  orderId: { fontSize: FONT_SIZES.body, fontWeight: '800', color: COLORS.textPrimary },
  statusBadge: { backgroundColor: COLORS.primary + '20', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  statusText: { fontSize: 10, fontWeight: '800', color: COLORS.primary },
  progressContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.lg, paddingHorizontal: SPACING.xs },
  progressStep: { flex: 1, alignItems: 'center', position: 'relative' },
  progressDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: COLORS.cardBorder, zIndex: 1 },
  progressDotCompleted: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  progressDotCurrent: { borderColor: COLORS.primary, backgroundColor: COLORS.background },
  progressEmoji: { fontSize: 16 },
  progressLine: { position: 'absolute', top: 15, left: '50%', width: '100%', height: 2, backgroundColor: COLORS.cardBorder, zIndex: 0 },
  progressLineCompleted: { backgroundColor: COLORS.primary },
  estTime: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.success, textAlign: 'center', marginBottom: SPACING.md },
  orderDetails: { borderTopWidth: 1, borderTopColor: COLORS.cardBorder, paddingTop: SPACING.md },
  detailsLabel: { fontSize: FONT_SIZES.caption, color: COLORS.textMuted, fontWeight: '600' },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 100 },
  emptyEmoji: { fontSize: 64, marginBottom: SPACING.md },
  emptyTitle: { fontSize: FONT_SIZES.h4, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  emptyText: { fontSize: FONT_SIZES.bodySmall, color: COLORS.textMuted },
  historyCard: { backgroundColor: COLORS.surface, marginHorizontal: SPACING.md, marginBottom: SPACING.sm, borderRadius: RADII.md, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.cardBorder },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.sm },
  historyId: { fontSize: FONT_SIZES.bodySmall, fontWeight: '700', color: COLORS.textPrimary },
  historyDate: { fontSize: 12, color: COLORS.textMuted },
  historyFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.sm },
  historyLocation: { fontSize: 12, color: COLORS.textSecondary },
  historyTotal: { fontSize: FONT_SIZES.bodySmall, fontWeight: '800', color: COLORS.textPrimary },
  reorderBtn: { marginTop: SPACING.sm, alignSelf: 'flex-start' },
  reorderText: { fontSize: 12, color: COLORS.primary, fontWeight: '700' },
});
