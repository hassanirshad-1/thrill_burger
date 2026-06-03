import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, FONT_SIZES, SPACING, RADII } from '../theme';

export default function CartItemRow({ item, index, onUpdateQuantity, onRemove }) {
  return (
    <View style={styles.container}>
      <View style={styles.itemInfo}>
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>
            {item.category === 'burgers-only' ? '🍔' :
             item.category === 'combos' ? '🍽️' :
             item.category === 'sides' ? '🍟' :
             item.category === 'drinks' ? '🥤' :
             item.category === 'kids' ? '🧒' : '🍔'}
          </Text>
        </View>
        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>
          {item.customizations && item.customizations.length > 0 && (
            <Text style={styles.customizations} numberOfLines={1}>
              {item.customizations.join(', ')}
            </Text>
          )}
          <Text style={styles.price}>${(item.price * item.quantity).toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => onUpdateQuantity(item.quantity - 1)}
        >
          <Text style={styles.qtyBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qty}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => onUpdateQuantity(item.quantity + 1)}
        >
          <Text style={styles.qtyBtnText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(index)}>
          <Text style={styles.removeText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.md,
    marginVertical: 4,
    padding: SPACING.md,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  itemInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emojiContainer: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 20,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  customizations: {
    fontSize: FONT_SIZES.caption,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  price: {
    fontSize: FONT_SIZES.bodySmall,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  qtyBtnText: {
    fontSize: 18,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  qty: {
    fontSize: FONT_SIZES.body,
    fontWeight: '700',
    color: COLORS.textPrimary,
    minWidth: 20,
    textAlign: 'center',
  },
  removeBtn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeText: {
    fontSize: 16,
  },
});
