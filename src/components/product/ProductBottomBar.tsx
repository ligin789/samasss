import React, { ReactNode } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShoppingBag, ShoppingCart } from 'lucide-react-native';
import { AppButton, AppText } from '../common';
import { colors, gradients, radius, shadows, spacing } from '../../theme';
import { formatPrice } from '../../utils/format';
import { Currency } from '../../types';

const COMPACT_WIDTH = 380;

interface ProductBottomBarProps {
  /** null when the data has no price; 0 for items included with membership. */
  price: number | null;
  currency?: Currency;
  unitLabel: string;
  /** Omit when the product has no guest/passenger choice (e.g. car rental). */
  guestControl?: ReactNode;
  cartLabel: string;
  cartIcon?: 'cart' | 'bag' | 'none';
  cartIconPosition?: 'left' | 'right';
  /** Width of the cart button relative to the guest control. */
  cartFlex?: number;
  onAddToCart: () => void;
}

export function ProductBottomBar({
  price,
  currency,
  unitLabel,
  guestControl,
  cartLabel,
  cartIcon = 'cart',
  cartIconPosition = 'right',
  cartFlex = 1.25,
  onAddToCart,
}: ProductBottomBarProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  // On narrow phones the label needs the icon's space.
  const showCartIcon = width >= COMPACT_WIDTH && cartIcon !== 'none';
  const Icon = cartIcon === 'cart' ? ShoppingCart : ShoppingBag;
  const iconNode = <Icon size={20} color={colors.textOnPrimary} />;

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom + spacing.md }]}>
      <View style={styles.price}>
        <AppText variant="price">
          {price === null
            ? 'TBC'
            : price === 0
            ? 'Incl.'
            : formatPrice(price, currency)}
        </AppText>
        <AppText variant="caption" style={styles.unit}>
          {unitLabel}
        </AppText>
      </View>
      <View style={styles.divider} />
      {guestControl ? <View style={styles.guest}>{guestControl}</View> : null}
      <AppButton
        label={cartLabel}
        shape="pill"
        onPress={onAddToCart}
        leftIcon={
          showCartIcon && cartIconPosition === 'left' ? iconNode : undefined
        }
        rightIcon={
          showCartIcon && cartIconPosition === 'right' ? iconNode : undefined
        }
        style={[styles.cartButton, { flex: cartFlex }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    boxShadow: '0px -4px 16px rgba(72, 40, 140, 0.08)',
  },
  price: {
    minWidth: 52,
  },
  unit: {
    letterSpacing: 0.4,
    marginTop: -2,
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.sm + 2,
  },
  guest: {
    flex: 1,
    marginRight: spacing.sm,
  },
  cartButton: {
    paddingHorizontal: spacing.md,
    backgroundImage: gradients.primaryDeep,
    boxShadow: shadows.button,
  },
});
