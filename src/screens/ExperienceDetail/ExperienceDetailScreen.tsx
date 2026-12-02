import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Building2, Castle, MapPin, Ticket } from 'lucide-react-native';
import { AppText, Chip } from '../../components/common';
import {
  GuestButton,
  PassengerPicker,
  passengerSummary,
  ProductBottomBar,
  ProductHero,
  ProductLayout,
} from '../../components/product';
import { highlandCastle, itemsById, legIdForItem } from '../../data/catalog';
import { booking, findAirport } from '../../data/itinerary';
import { useAddToCart } from '../../hooks/useAddToCart';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, spacing } from '../../theme';
import { formatPrice } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'ExperienceDetail'>;

/** Bookable experiences (Highland Castle tour), priced per person and booked for named passengers. */
export function ExperienceDetailScreen({ route }: Props) {
  const found = itemsById[route.params.productId];
  const experience = found?.kind === 'experience' ? found : highlandCastle;
  const addToCart = useAddToCart();
  const legId = legIdForItem(experience.id) ?? 'leg-2';
  const [selectedIds, setSelectedIds] = useState<string[]>(
    experience.suggestedFor ?? [],
  );
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const selected = booking.passengers.filter(p => selectedIds.includes(p.id));
  const unitPrice = experience.price ?? 0;
  const total = unitPrice * selected.length;
  const airport = findAirport(experience.airportCode);

  const handleAddToCart = () => {
    if (selected.length === 0) {
      setIsPickerOpen(true);
      return;
    }
    addToCart({
      productId: experience.id,
      title: experience.title,
      priceLabel: `${formatPrice(unitPrice, experience.currency)} per person`,
      unitTotal: unitPrice,
      currency: experience.currency,
      quantity: selected.length,
      passengerNames: selected.map(p => `${p.firstName} ${p.lastName}`),
    });
  };

  return (
    <ProductLayout
      hero={
        <ProductHero
          productId={experience.id}
          images={experience.images}
          heightRatio={0.6}
        />
      }
      bottomBar={
        <ProductBottomBar
          price={experience.price}
          currency={experience.currency}
          unitLabel="PER PERSON"
          guestControl={
            <GuestButton
              guests={selected.length || null}
              label={passengerSummary(selected.map(p => p.firstName))}
              variant="soft"
              showIcon
              showChevron
              onPress={() => setIsPickerOpen(true)}
            />
          }
          cartLabel={
            selected.length
              ? `Add to Cart ${formatPrice(total, experience.currency)}`
              : 'Add to Cart'
          }
          cartIconPosition="left"
          cartFlex={1.35}
          onAddToCart={handleAddToCart}
        />
      }
    >
      <Chip
        label={experience.category}
        icon={<Castle size={16} color={colors.primary} />}
      />
      <AppText variant="display" style={styles.title}>
        {experience.title}
      </AppText>
      <AppText variant="subheading" style={styles.price}>
        {experience.priceLabel}
      </AppText>
      {experience.description ? (
        <AppText variant="body" style={styles.description}>
          {experience.description}
        </AppText>
      ) : null}

      <InfoRow
        icon={<Building2 size={20} color={colors.primary} />}
        title="Operated by"
        text={experience.supplier}
      />
      <InfoRow
        icon={<Ticket size={20} color={colors.primary} />}
        title="Included"
        text="Castle entry, transport and local heritage experience"
      />
      <InfoRow
        icon={<MapPin size={20} color={colors.primary} />}
        title="Arriving at"
        text={airport?.label ?? experience.airportCode}
      />

      {isPickerOpen ? (
        <PassengerPicker
          visible
          passengers={booking.passengers}
          legId={legId}
          selectedIds={selectedIds}
          onClose={() => setIsPickerOpen(false)}
          onConfirm={ids => {
            setSelectedIds(ids);
            setIsPickerOpen(false);
          }}
        />
      ) : null}
    </ProductLayout>
  );
}

function InfoRow({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoText}>
        <AppText variant="caption">{title}</AppText>
        <AppText variant="bodyMedium">{text}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.md,
  },
  price: {
    marginTop: spacing.sm,
    color: colors.primary,
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: '#FBFAFD',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    gap: 2,
  },
});
