import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Leaf, Zap } from 'lucide-react-native';
import { AppText, Chip, Rating } from '../../components/common';
import {
  ProductBottomBar,
  ProductHero,
  ProductLayout,
} from '../../components/product';
import { carsById, evCar, legIdForItem } from '../../data/catalog';
import { findAirport, findLeg, flightLegs } from '../../data/itinerary';
import { defaultPickupTime } from '../../data/schedule';
import { formatPrice } from '../../utils/format';
import { useAddToCart } from '../../hooks/useAddToCart';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../theme';
import {
  BenefitList,
  SpecHighlights,
  VehicleDetails,
} from './components/CarSpecs';
import { BookRideSheet, RideBooking } from './components/BookRideSheet';
import { formatBookingDate, rentalDays } from './components/bookingDates';

type Props = NativeStackScreenProps<RootStackParamList, 'CarDetail'>;

export function CarDetailScreen({ navigation, route }: Props) {
  const car = carsById[route.params.productId] ?? evCar;
  const addToCart = useAddToCart();
  const [booking, setBooking] = useState<RideBooking | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const shouldOpenBooking = route.params.openBooking ?? false;

  // A modal opened mid-transition draws over the previous screen, so wait for the push to finish.
  useEffect(() => {
    if (!shouldOpenBooking) {
      return;
    }
    return navigation.addListener('transitionEnd', event => {
      if (!event.data.closing) {
        setIsBookingOpen(true);
      }
    });
  }, [navigation, shouldOpenBooking]);

  // Defaults come from the leg the rental belongs to: its arrival airport and STA + 15 min.
  const leg =
    findLeg(legIdForItem(car.id) ?? '') ?? flightLegs[flightLegs.length - 1];
  const arrivalAirport = findAirport(leg.to);
  const pickupLocation = arrivalAirport?.label ?? leg.to;
  const pickupTime = useMemo(() => defaultPickupTime(leg).getTime(), [leg]);

  // "Book This Car" on the screen opens the pickup/return sheet; its own "Book This Car" confirms.
  const handleConfirmBooking = (ride: RideBooking) => {
    setBooking(ride);
    setIsBookingOpen(false);
    const days = rentalDays(ride.pickupTime, ride.returnTime);
    const dayLabel = `${days} ${days === 1 ? 'day' : 'days'}`;
    addToCart({
      productId: car.id,
      title: car.title,
      priceLabel:
        car.price === null
          ? `${car.priceLabel} · ${dayLabel}`
          : `${formatPrice(car.price)} per day · ${dayLabel}`,
      unitTotal: (car.price ?? 0) * days,
      note: `Pickup ${formatBookingDate(ride.pickupTime)} · ${
        ride.pickupLocation
      }`,
    });
  };

  return (
    <ProductLayout
      hero={<ProductHero productId={car.id} images={car.images} />}
      bottomBar={
        <ProductBottomBar
          price={car.price}
          unitLabel="PER DAY"
          cartLabel="Book This Car"
          cartIcon="none"
          onAddToCart={() => setIsBookingOpen(true)}
        />
      }
    >
      <Chip
        label={car.category ?? 'EV rental'}
        icon={<Zap size={16} color={colors.primary} fill={colors.primary} />}
      />
      <AppText variant="display" style={styles.title}>
        {car.title}
      </AppText>

      {car.rating || car.co2Emission ? (
        <View style={styles.metaRow}>
          {car.rating ? (
            <Rating value={car.rating} reviewCount={car.reviewCount} />
          ) : null}
          {car.rating && car.co2Emission ? (
            <View style={styles.metaDivider} />
          ) : null}
          {car.co2Emission ? (
            <View style={styles.co2}>
              <Leaf size={20} color={colors.success} fill={colors.success} />
              <AppText variant="caption" color={colors.textPrimary}>
                CO₂ Emission: {car.co2Emission}
              </AppText>
            </View>
          ) : null}
        </View>
      ) : null}

      {car.description ? (
        <AppText variant="body" style={styles.description}>
          {car.description}
        </AppText>
      ) : null}

      <View style={styles.pickup}>
        <AppText variant="sectionHeading">Pickup</AppText>
        <AppText variant="body" color={colors.textPrimary}>
          {booking?.pickupLocation ?? pickupLocation}
        </AppText>
        <AppText variant="body">
          {formatBookingDate(booking?.pickupTime ?? pickupTime)} ·{' '}
          {leg.flightNumber} arrives {leg.arrivalTime}
        </AppText>
        <AppText variant="caption" color={colors.primary}>
          {car.priceLabel}
        </AppText>
      </View>

      {car.highlights.length > 0 ? (
        <SpecHighlights highlights={car.highlights} />
      ) : null}

      {car.vehicleDetails.length > 0 ? (
        <>
          <AppText variant="sectionHeading" style={styles.sectionTitle}>
            Vehicle Details
          </AppText>
          <VehicleDetails details={car.vehicleDetails} />
        </>
      ) : null}

      {car.benefits.length > 0 ? (
        <>
          <AppText variant="sectionHeading" style={styles.sectionTitle}>
            Key Benefits
          </AppText>
          <BenefitList benefits={car.benefits} />
        </>
      ) : null}

      {isBookingOpen ? (
        <BookRideSheet
          visible
          initialBooking={booking}
          defaultLocation={pickupLocation}
          defaultPickupTime={pickupTime}
          onClose={() => setIsBookingOpen(false)}
          onConfirm={handleConfirmBooking}
        />
      ) : null}
    </ProductLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  metaDivider: {
    width: 1,
    height: 22,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.lg,
  },
  co2: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  pickup: {
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
});
