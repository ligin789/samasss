import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ChevronDown,
  ChevronRight,
  ConciergeBell,
  MapPin,
  Martini,
  Sofa,
  Star,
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
import { loungesById, silverKrisLounge } from '../../data/catalog';
import { images } from '../../data/mockData';
import { facilityIcon } from '../../components/product/facilityIcon';
import { RootStackParamList } from '../../navigation/types';
import { colors, fonts, radius, spacing } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'LoungeAmenities'>;

// This layout uses a cloche for dining and a cocktail glass for beverages.
const listIconOverrides: Record<string, React.ReactNode> = {
  dining: <ConciergeBell size={26} color={colors.primary} strokeWidth={1.6} />,
  beverages: <Martini size={26} color={colors.primary} strokeWidth={1.6} />,
};

export function LoungeAmenitiesScreen({ route }: Props) {
  const lounge = loungesById[route.params.productId] ?? silverKrisLounge;
  const guestPicker = useGuestPicker(null);
  const addLoungeToCart = useLoungeCart(lounge);
  const [expandedAmenity, setExpandedAmenity] = useState<string | null>(null);

  const handleAddToCart = () => {
    if (guestPicker.guests) {
      addLoungeToCart(guestPicker.guests);
    } else {
      guestPicker.open();
    }
  };

  return (
    <ProductLayout
      hero={
        <ProductHero
          productId={lounge.id}
          images={lounge.images}
          heightRatio={0.64}
          saveStyle="bookmark"
        />
      }
      bottomBar={
        <ProductBottomBar
          price={lounge.price}
          unitLabel="FOR ONE"
          guestControl={
            <GuestButton
              guests={guestPicker.guests}
              showIcon
              onPress={guestPicker.open}
            />
          }
          cartLabel="Add to Cart"
          cartIcon="bag"
          cartIconPosition="left"
          cartFlex={1}
          onAddToCart={handleAddToCart}
        />
      }
    >
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Image
            source={images.sqLogoMark}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        <AppText style={styles.title}>{lounge.title}</AppText>
        {lounge.rating ? (
          <View style={styles.ratingBox}>
            <View style={styles.ratingValue}>
              <Star size={18} color={colors.star} fill={colors.star} />
              <AppText style={styles.ratingNumber}>
                {lounge.rating.toFixed(1)}
              </AppText>
            </View>
            <AppText style={styles.ratingCount}>
              ({lounge.reviewCount} Reviews)
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.metaRow}>
        <Chip
          label={lounge.access}
          icon={<Sofa size={18} color={colors.primary} />}
        />
        <View style={styles.metaDivider} />
        <View style={styles.airport}>
          <MapPin size={20} color={colors.textSecondary} />
          <AppText variant="body" color={colors.textSecondary}>
            {lounge.airportLabel}
          </AppText>
        </View>
      </View>

      <AppText variant="body" style={styles.description}>
        {lounge.location} · {lounge.hours.join(' / ')}
      </AppText>

      <View style={styles.list}>
        {lounge.facilities.map(facility => (
          <AmenityRow
            key={facility}
            label={facility}
            priceLabel={lounge.priceLabel}
            expanded={expandedAmenity === facility}
            onPress={() =>
              setExpandedAmenity(current =>
                current === facility ? null : facility,
              )
            }
          />
        ))}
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

interface AmenityRowProps {
  label: string;
  priceLabel: string;
  expanded: boolean;
  onPress: () => void;
}

function AmenityRow({ label, priceLabel, expanded, onPress }: AmenityRowProps) {
  const icon = listIconOverrides[facilityIcon(label)];
  const Chevron = expanded ? ChevronDown : ChevronRight;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded }}
      onPress={onPress}
      style={styles.row}
    >
      <View style={styles.rowIcon}>
        {icon ?? (
          <FeatureIcon name={facilityIcon(label)} size={26} strokeWidth={1.6} />
        )}
      </View>
      <View style={styles.rowText}>
        <AppText variant="subheading" style={styles.rowTitle}>
          {label}
        </AppText>
        {expanded ? (
          <AppText
            variant="caption"
            color={colors.primary}
            style={styles.included}
          >
            {priceLabel}
          </AppText>
        ) : null}
      </View>
      <Chevron size={22} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  logoBox: {
    width: 54,
    height: 54,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 38,
    height: 38,
  },
  title: {
    flex: 1,
    fontFamily: fonts.semiBold,
    fontSize: 19,
    lineHeight: 24,
    color: colors.textPrimary,
  },
  ratingBox: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
  },
  ratingValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ratingNumber: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  ratingCount: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 13,
    color: colors.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  metaDivider: {
    width: 1,
    height: 22,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  airport: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
    marginTop: spacing.md,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  list: {
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  rowIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 16,
  },
  included: {
    marginTop: spacing.xs,
  },
});
