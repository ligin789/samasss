import React, { useEffect } from 'react';
import {
  BackHandler,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Check, ImageOff, Info, Plane } from 'lucide-react-native';
import { AppButton, AppText } from '../../components/common';
import { productThumbnails } from '../../data/catalog';
import { flightLegs } from '../../data/itinerary';
import { RootStackParamList } from '../../navigation/types';
import { CartItem } from '../../types';
import {
  colors,
  fonts,
  gradients,
  radius,
  shadows,
  spacing,
} from '../../theme';
import { formatPrice } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingConfirmation'>;

const MONTHS = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');

function formatPlacedAt(timestamp: number) {
  const d = new Date(timestamp);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

/** Shown after checkout: what was booked, grouped by flight. */
export function BookingConfirmationScreen({ navigation, route }: Props) {
  const { order } = route.params;
  const insets = useSafeAreaInsets();
  const goHome = () => navigation.popTo('TravellerHome');

  // Hardware back returns home rather than to the (now empty) cart.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      navigation.popTo('TravellerHome');
      return true;
    });
    return () => sub.remove();
  }, [navigation]);

  const legs = flightLegs
    .map(leg => ({
      leg,
      items: order.items.filter(item => item.legId === leg.id),
    }))
    .filter(group => group.items.length > 0);
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        <View style={[styles.hero, { paddingTop: insets.top + spacing.xxl }]}>
          <View style={styles.checkRing}>
            <View style={styles.checkCircle}>
              <Check size={34} color={colors.primary} strokeWidth={3} />
            </View>
          </View>
          <AppText style={styles.heroTitle}>Booking confirmed</AppText>
          <AppText style={styles.heroSubtitle}>
            Your services are added to booking {order.pnr}
          </AppText>
        </View>

        <View style={styles.body}>
          <View style={styles.summaryCard}>
            <SummaryRow label="Order reference" value={order.reference} />
            <SummaryRow label="Booking (PNR)" value={order.pnr} />
            <SummaryRow label="Placed" value={formatPlacedAt(order.placedAt)} />
            <View style={styles.summaryDivider} />
            <View style={styles.totalRow}>
              <AppText variant="body">
                Total · {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </AppText>
              <AppText style={styles.totalValue}>{order.totalLabel}</AppText>
            </View>
          </View>

          {legs.map(({ leg, items }) => (
            <View key={leg.id} style={styles.legSection}>
              <View style={styles.legHeader}>
                <View style={styles.legIcon}>
                  <Plane size={16} color={colors.primary} />
                </View>
                <AppText variant="subheading" style={styles.legTitle}>
                  {leg.from} → {leg.to}
                </AppText>
                <AppText variant="caption">
                  {leg.flightNumber} · {leg.date}
                </AppText>
              </View>
              <View style={styles.itemsCard}>
                {items.map((item, index) => (
                  <OrderItemRow
                    key={item.id}
                    item={item}
                    isLast={index === items.length - 1}
                  />
                ))}
              </View>
            </View>
          ))}

          <View style={styles.notice}>
            <Info size={18} color={colors.primary} />
            <AppText variant="caption" style={styles.noticeText}>
              Demo booking: no payment was taken. Meal requests and allergy
              alerts are shared with crew and catering for your flight.
            </AppText>
          </View>
        </View>
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}
      >
        <AppButton
          label="View Trip"
          variant="outline"
          shape="pill"
          height={50}
          onPress={() => {
            navigation.popTo('TravellerHome');
            navigation.navigate('Trip');
          }}
          style={styles.footerButton}
        />
        <AppButton
          label="Back to Home"
          shape="pill"
          height={50}
          onPress={goHome}
          style={styles.footerButton}
        />
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.summaryRow}>
      <AppText variant="body">{label}</AppText>
      <AppText variant="bodyMedium" color={colors.textPrimary}>
        {value}
      </AppText>
    </View>
  );
}

function OrderItemRow({ item, isLast }: { item: CartItem; isLast: boolean }) {
  const thumbnail = productThumbnails[item.productId];
  const detail = item.passengerNames
    ? `For ${item.passengerNames.join(', ')}`
    : item.note ?? `${item.quantity} × ${item.priceLabel}`;
  return (
    <View style={[styles.itemRow, !isLast && styles.itemRowDivider]}>
      {thumbnail ? (
        <Image source={thumbnail} style={styles.thumb} resizeMode="cover" />
      ) : (
        <View style={[styles.thumb, styles.thumbEmpty]}>
          <ImageOff size={18} color={colors.primary} strokeWidth={1.4} />
        </View>
      )}
      <View style={styles.itemText}>
        <AppText variant="bodyMedium" numberOfLines={2}>
          {item.title}
        </AppText>
        <AppText variant="caption" numberOfLines={2}>
          {detail}
        </AppText>
      </View>
      <AppText style={styles.itemPrice}>
        {formatPrice(item.unitTotal * item.quantity, item.currency)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl + spacing.xl,
    backgroundImage: gradients.cartFooter,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
  },
  checkRing: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  checkCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textOnPrimary,
  },
  heroSubtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  body: {
    paddingHorizontal: spacing.lg,
    marginTop: -spacing.xxxl,
  },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.sm,
    boxShadow: shadows.card,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: spacing.xs,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalValue: {
    fontFamily: fonts.bold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.primary,
  },
  legSection: {
    marginTop: spacing.xl,
  },
  legHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  legIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legTitle: {
    flex: 1,
  },
  itemsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  itemRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  thumb: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
  },
  thumbEmpty: {
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    flex: 1,
    gap: 2,
  },
  itemPrice: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  notice: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xl,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryTint,
  },
  noticeText: {
    flex: 1,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  footerButton: {
    flex: 1,
  },
});
