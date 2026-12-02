import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowRight,
  ChevronLeft,
  ShoppingCart,
  Trash2,
} from 'lucide-react-native';
import { AppText, EmptyState, IconButton } from '../../components/common';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { FlightLegCard } from '../../components/trip/FlightLegCard';
import { flightLegs, productThumbnails } from '../../data/mockData';
import { useAppNavigation } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  cartCleared,
  itemRemoved,
  quantityDecreased,
  quantityIncreased,
  selectCartItems,
} from '../../redux/slices/cartSlice';
import { legSelected } from '../../redux/slices/tripSlice';
import {
  colors,
  fonts,
  gradients,
  radius,
  shadows,
  spacing,
} from '../../theme';
import { formatTotals } from '../../utils/format';
import { CartItemCard } from './components/CartItemCard';

export function CartScreen() {
  const navigation = useAppNavigation();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const items = useAppSelector(selectCartItems);
  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);
  const pnr = useAppSelector(state => state.auth.pnr);

  const legItems = items.filter(item => item.legId === selectedLegId);

  const confirmClear = () =>
    Alert.alert(
      'Clear cart?',
      'This removes every item from both flight legs.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => dispatch(cartCleared()),
        },
      ],
    );

  // Payments are not connected yet; this confirms the demo order locally and shows the summary.
  const handleCheckout = () => {
    const order = {
      reference: `AV-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      pnr,
      items,
      totalLabel: formatTotals(items),
      placedAt: Date.now(),
    };
    navigation.replace('BookingConfirmation', { order });
    dispatch(cartCleared());
  };

  return (
    <ScreenContainer edges={['top']}>
      <View style={styles.header}>
        <IconButton
          accessibilityLabel="Go back"
          shape="rounded"
          icon={<ChevronLeft size={24} color={colors.textPrimary} />}
          onPress={navigation.goBack}
        />
        <AppText variant="screenTitle">Your Cart</AppText>
        <IconButton
          accessibilityLabel="Cart items"
          shape="rounded"
          icon={<ShoppingCart size={22} color={colors.textPrimary} />}
          badgeCount={items.length}
          onPress={() => undefined}
        />
      </View>

      <FlatList
        data={legItems}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: 120 + insets.bottom },
        ]}
        ItemSeparatorComponent={ItemSpacer}
        ListHeaderComponent={
          <View>
            <View style={styles.legs}>
              {flightLegs.map(leg => (
                <FlightLegCard
                  key={leg.id}
                  leg={leg}
                  variant="cart"
                  selected={leg.id === selectedLegId}
                  priceBadge={formatTotals(
                    items.filter(item => item.legId === leg.id),
                  )}
                  onPress={() => dispatch(legSelected(leg.id))}
                  style={styles.leg}
                />
              ))}
            </View>
            <View style={styles.itemsHeader}>
              <AppText variant="screenTitle" style={styles.itemsTitle}>
                Items ({legItems.length})
              </AppText>
              {items.length > 0 ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={confirmClear}
                  style={styles.clearButton}
                >
                  <Trash2 size={16} color={colors.primary} />
                  <AppText variant="bodyMedium" color={colors.primary}>
                    Clear Cart
                  </AppText>
                </Pressable>
              ) : null}
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon={<ShoppingCart size={32} color={colors.primary} />}
            title="Nothing for this leg yet"
            message="Add lounges, meals or rides for this flight and they will show up here."
            actionLabel="Browse services"
            onActionPress={() => navigation.navigate('Services')}
          />
        }
        renderItem={({ item }) => (
          <CartItemCard
            item={item}
            thumbnail={productThumbnails[item.productId]}
            onIncrease={() => dispatch(quantityIncreased(item.id))}
            onDecrease={() => dispatch(quantityDecreased(item.id))}
            onRemove={() => dispatch(itemRemoved(item.id))}
          />
        )}
      />

      <View style={[styles.footer, { bottom: insets.bottom + spacing.md }]}>
        <View style={styles.totalBlock}>
          <AppText variant="body" color={colors.textOnPrimary}>
            Total Amount
          </AppText>
          <AppText
            style={styles.totalValue}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            {formatTotals(items)}
          </AppText>
        </View>
        <View style={styles.footerDivider} />
        <Pressable
          accessibilityRole="button"
          disabled={items.length === 0}
          onPress={handleCheckout}
          style={[
            styles.checkout,
            items.length === 0 && styles.checkoutDisabled,
          ]}
        >
          <AppText style={styles.checkoutLabel}>Check Out</AppText>
          <ArrowRight size={22} color={colors.primary} strokeWidth={2.4} />
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

function ItemSpacer() {
  return <View style={styles.spacer} />;
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg + 2,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  list: {
    paddingHorizontal: spacing.sm + 2,
  },
  legs: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  leg: {
    flex: 1,
  },
  itemsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  itemsTitle: {
    fontSize: 20,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
  },
  spacer: {
    height: spacing.md,
  },
  footer: {
    position: 'absolute',
    left: spacing.sm + 2,
    right: spacing.sm + 2,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md + 2,
    backgroundImage: gradients.cartFooter,
    boxShadow: shadows.floating,
  },
  totalBlock: {
    flex: 1,
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.textOnPrimary,
  },
  footerDivider: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginHorizontal: spacing.lg,
  },
  checkout: {
    flex: 1.3,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  checkoutDisabled: {
    opacity: 0.7,
  },
  checkoutLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    color: colors.primary,
  },
});
