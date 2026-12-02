import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';
import { ImageOff, Trash2 } from 'lucide-react-native';
import {
  AppText,
  IconButton,
  QuantityStepper,
} from '../../../components/common';
import { CartItem } from '../../../types';
import { colors, fonts, radius, shadows, spacing } from '../../../theme';
import { formatPrice } from '../../../utils/format';

interface CartItemCardProps {
  item: CartItem;
  thumbnail?: ImageSourcePropType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItemCard({
  item,
  thumbnail,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemCardProps) {
  return (
    <View style={styles.card}>
      {thumbnail ? (
        <Image source={thumbnail} style={styles.thumbnail} resizeMode="cover" />
      ) : (
        <View style={[styles.thumbnail, styles.noThumbnail]}>
          <ImageOff size={24} color={colors.primary} strokeWidth={1.4} />
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <AppText variant="subheading" style={styles.title} numberOfLines={2}>
            {item.title}
          </AppText>
          <IconButton
            accessibilityLabel={`Remove ${item.title}`}
            size={32}
            shape="rounded"
            icon={<Trash2 size={18} color={colors.textPrimary} />}
            onPress={onRemove}
          />
        </View>
        <AppText variant="body" color={colors.textSecondary} numberOfLines={1}>
          {item.priceLabel}
        </AppText>
        {item.passengerNames ? (
          <AppText variant="caption" color={colors.primary} numberOfLines={2}>
            For {item.passengerNames.join(', ')}
          </AppText>
        ) : null}
        {item.note ? (
          <AppText variant="caption" color={colors.primary} numberOfLines={2}>
            {item.note}
          </AppText>
        ) : null}
        <View style={styles.footer}>
          {/* Per-guest items can be adjusted here; named-passenger meals and rentals are fixed. */}
          {item.passengerNames || item.note ? (
            <AppText variant="bodyMedium" style={styles.fixedQuantity}>
              {item.passengerNames
                ? `${item.quantity} ${
                    item.quantity === 1 ? 'passenger' : 'passengers'
                  }`
                : `× ${item.quantity}`}
            </AppText>
          ) : (
            <QuantityStepper
              value={item.quantity}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
            />
          )}
          <View style={styles.divider} />
          <AppText style={styles.total}>
            {formatPrice(item.unitTotal * item.quantity, item.currency)}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.md,
    boxShadow: shadows.card,
  },
  thumbnail: {
    width: 88,
    height: 82,
    borderRadius: radius.lg,
  },
  noThumbnail: {
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: spacing.xxs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 14,
    lineHeight: 18,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  fixedQuantity: {
    color: colors.textSecondary,
  },
  divider: {
    width: 1,
    height: 26,
    backgroundColor: colors.divider,
    marginLeft: 'auto',
    marginRight: spacing.lg,
  },
  total: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.textPrimary,
    minWidth: 40,
    textAlign: 'right',
  },
});
