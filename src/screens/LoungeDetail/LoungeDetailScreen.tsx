import React from 'react';
import {
  Alert,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ChevronRight,
  Clock,
  Info,
  MapPin,
  Plane,
  Sofa,
} from 'lucide-react-native';
import {
  AppText,
  Chip,
  FeatureIcon,
  OptionSheet,
} from '../../components/common';
import {
  GuestButton,
  guestOptions,
  ProductBottomBar,
  ProductHero,
  ProductLayout,
  useGuestPicker,
  useLoungeCart,
} from '../../components/product';
import { facilityIcon } from '../../components/product/facilityIcon';
import { loungesById, silverKrisLounge } from '../../data/catalog';
import { booking } from '../../data/itinerary';
import { RootStackParamList } from '../../navigation/types';
import { colors, fonts, radius, spacing } from '../../theme';
import { formatPrice } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'LoungeDetail'>;

export function LoungeDetailScreen({ route }: Props) {
  const lounge = loungesById[route.params.productId] ?? silverKrisLounge;
  // Defaults to everyone on the booking (2 adults + 2 accompanied children).
  const guestPicker = useGuestPicker(booking.passengers.length);
  const addLoungeToCart = useLoungeCart(lounge);
  const guests = guestPicker.guests ?? 1;
  const isPaid = lounge.access === 'Pay-to-use' && !!lounge.price;

  const openMap = () =>
    Linking.openURL(
      `https://maps.google.com/?q=${encodeURIComponent(
        `${lounge.title} ${lounge.location} ${lounge.airportLabel}`,
      )}`,
    ).catch(() => Alert.alert('Unable to open maps'));

  return (
    <ProductLayout
      hero={
        <ProductHero
          productId={lounge.id}
          images={lounge.images}
          heightRatio={0.71}
        />
      }
      bottomBar={
        <ProductBottomBar
          price={lounge.price}
          unitLabel={isPaid ? 'PER PERSON' : 'MEMBERSHIP'}
          guestControl={
            <GuestButton
              guests={guestPicker.guests}
              variant="soft"
              showChevron
              onPress={guestPicker.open}
            />
          }
          cartLabel={
            isPaid
              ? `${formatPrice((lounge.price ?? 0) * guests)} Add to Cart`
              : 'Add to Cart'
          }
          cartFlex={1.6}
          onAddToCart={() => addLoungeToCart(guests)}
        />
      }
    >
      <View style={styles.titleRow}>
        <AppText variant="display" style={styles.title}>
          {lounge.title}
        </AppText>
        {lounge.logo ? (
          <Image
            source={lounge.logo}
            style={styles.logo}
            resizeMode="contain"
          />
        ) : null}
      </View>

      <View style={styles.metaRow}>
        <Chip
          label={lounge.access}
          icon={<Sofa size={16} color={colors.primary} />}
        />
        <AppText variant="body" style={styles.operator} numberOfLines={1}>
          {lounge.operator} · {lounge.code}
        </AppText>
      </View>

      <AppText variant="subheading" style={styles.priceLabel}>
        {lounge.priceLabel}
      </AppText>
      {isPaid ? (
        <AppText variant="body" style={styles.breakdown}>
          {guests} {guests === 1 ? 'guest' : 'guests'} ×{' '}
          {formatPrice(lounge.price ?? 0)} ={' '}
          {formatPrice((lounge.price ?? 0) * guests)}
        </AppText>
      ) : null}

      <View style={styles.hours}>
        <Clock size={18} color={colors.primaryDark} />
        <AppText variant="body" color={colors.textPrimary}>
          {lounge.hours.join(' / ')}
        </AppText>
      </View>

      <AppText variant="sectionHeading" style={styles.sectionTitle}>
        Facilities
      </AppText>
      <View style={styles.facilities}>
        {lounge.facilities.map(facility => (
          <View key={facility} style={styles.facility}>
            <View style={styles.facilityIcon}>
              <FeatureIcon
                name={facilityIcon(facility)}
                size={20}
                strokeWidth={1.6}
              />
            </View>
            <AppText
              variant="body"
              color={colors.textPrimary}
              style={styles.facilityText}
            >
              {facility}
            </AppText>
          </View>
        ))}
      </View>

      {lounge.note ? (
        <View style={styles.note}>
          <Info size={18} color={colors.primary} />
          <AppText variant="body" style={styles.noteText}>
            {lounge.note}
          </AppText>
        </View>
      ) : null}

      {lounge.gallery.length > 0 ? (
        <View style={styles.gallery}>
          {lounge.gallery.map((photo, index) => (
            <Image
              key={index}
              source={photo}
              style={[
                styles.galleryImage,
                index === 0 && styles.galleryImageWide,
              ]}
              resizeMode="cover"
              resizeMethod="scale"
            />
          ))}
        </View>
      ) : null}

      <View style={styles.location}>
        <Plane size={20} color={colors.primaryDark} strokeWidth={1.8} />
        <AppText
          variant="body"
          color={colors.textPrimary}
          style={styles.locationText}
          numberOfLines={2}
        >
          {lounge.location} • {lounge.airportLabel}
        </AppText>
        <Pressable
          accessibilityRole="link"
          onPress={openMap}
          style={styles.mapLink}
        >
          <MapPin size={16} color={colors.primary} />
          <AppText variant="caption" color={colors.primary}>
            View on Map
          </AppText>
          <ChevronRight size={14} color={colors.primary} />
        </Pressable>
      </View>

      <OptionSheet
        visible={guestPicker.isOpen}
        title="Number of guests"
        options={guestOptions}
        selectedValue={guestPicker.guests ?? undefined}
        onSelect={guestPicker.setGuests}
        onClose={guestPicker.close}
      />
    </ProductLayout>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  title: {
    flex: 1,
  },
  logo: {
    width: 72,
    height: 70,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  operator: {
    flexShrink: 1,
  },
  priceLabel: {
    marginTop: spacing.md,
    color: colors.primary,
  },
  breakdown: {
    marginTop: spacing.xxs,
  },
  hours: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  facilities: {
    gap: spacing.sm,
  },
  facility: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  facilityIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primaryTint,
    borderWidth: 1,
    borderColor: '#EEE7FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  facilityText: {
    flex: 1,
  },
  note: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryTint,
  },
  noteText: {
    flex: 1,
  },
  gallery: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xl,
    marginHorizontal: -spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: '#F4F2F8',
  },
  galleryImage: {
    flex: 1,
    height: 88,
    borderRadius: radius.md,
  },
  galleryImageWide: {
    flex: 1.35,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginHorizontal: -spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: '#F1ECFB',
  },
  locationText: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
  mapLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
