import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ConciergeBell,
  Leaf,
  Salad,
  Smile,
  NutOff,
  Tag,
  TriangleAlert,
  WheatOff,
} from 'lucide-react-native';
import { AppText, Chip, ChipTone, Rating } from '../../components/common';
import {
  GuestButton,
  PassengerPicker,
  passengerSummary,
  ProductBottomBar,
  ProductHero,
  ProductLayout,
} from '../../components/product';
import { gardenPasta, legIdForItem, mealsById } from '../../data/catalog';
import { booking } from '../../data/itinerary';
import { formatPrice } from '../../utils/format';
import { useAddToCart } from '../../hooks/useAddToCart';
import { RootStackParamList } from '../../navigation/types';
import { MealProduct } from '../../types';
import { colors, radius, spacing } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'MealDetail'>;

const tagIcons: Record<string, React.ReactNode> = {
  leaf: <Leaf size={18} color={colors.success} fill={colors.success} />,
  kid: <Smile size={18} color={colors.primary} />,
  nutFree: <NutOff size={18} color="#C9772B" />,
  cloche: <ConciergeBell size={18} color={colors.primary} />,
};

const toneByTag: Record<MealProduct['tags'][number]['tone'], ChipTone> = {
  green: 'green',
  warm: 'warm',
  purple: 'purple',
};

export function MealDetailScreen({ route }: Props) {
  const meal = mealsById[route.params.productId] ?? gardenPasta;
  const addToCart = useAddToCart();
  const legId = legIdForItem(meal.id) ?? 'leg-2';
  // Preselect passengers whose booked meal preference is this meal.
  const [selectedIds, setSelectedIds] = useState<string[]>(
    meal.suggestedFor ?? [],
  );
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const selected = booking.passengers.filter(p => selectedIds.includes(p.id));
  const names = selected.map(p => p.firstName);
  const unitPrice = meal.price ?? 0;
  const total = unitPrice * selected.length;
  // Only shown when a passenger with an allergy alert is part of this order.
  const allergyPassengers = selected.filter(p => p.allergyAlert);

  const handleAddToCart = () => {
    if (selected.length === 0) {
      setIsPickerOpen(true);
      return;
    }
    addToCart({
      productId: meal.id,
      title: meal.title,
      priceLabel: `${formatPrice(unitPrice)} per meal`,
      unitTotal: unitPrice,
      quantity: selected.length,
      passengerNames: selected.map(p => `${p.firstName} ${p.lastName}`),
    });
  };

  return (
    <ProductLayout
      hero={
        <ProductHero
          productId={meal.id}
          images={meal.images}
          heightRatio={0.83}
        />
      }
      bottomBar={
        <ProductBottomBar
          price={meal.price}
          unitLabel="PER MEAL"
          guestControl={
            <GuestButton
              guests={selected.length || null}
              label={passengerSummary(names)}
              variant="soft"
              showIcon
              showChevron
              onPress={() => setIsPickerOpen(true)}
            />
          }
          cartLabel={
            selected.length
              ? `Add to Cart ${formatPrice(total)}`
              : 'Add to Cart'
          }
          cartIconPosition="left"
          cartFlex={1.35}
          onAddToCart={handleAddToCart}
        />
      }
    >
      <AppText variant="display" style={styles.title}>
        {meal.title}
      </AppText>
      <AppText variant="body" style={styles.subtitle}>
        {[meal.provider, meal.serviceLabel, meal.code]
          .filter(Boolean)
          .join(' · ')}
      </AppText>
      {meal.rating ? (
        <View style={styles.rating}>
          <Rating value={meal.rating} reviewCount={meal.reviewCount} />
        </View>
      ) : null}

      <View style={styles.tags}>
        {meal.tags.map(tag => (
          <Chip
            key={tag.label}
            label={tag.label}
            tone={toneByTag[tag.tone]}
            icon={tagIcons[tag.icon]}
            style={styles.tag}
          />
        ))}
      </View>

      {meal.description ? (
        <AppText variant="body" style={styles.description}>
          {meal.description}
        </AppText>
      ) : (
        <View style={styles.spacer} />
      )}

      {allergyPassengers.map(passenger => (
        <InfoCard
          key={passenger.id}
          icon={
            <TriangleAlert size={24} color={colors.error} strokeWidth={1.6} />
          }
          title={`Allergy alert for ${passenger.firstName}`}
          text={`${
            passenger.firstName
          } is booked on a ${passenger.meal.toLowerCase()}. This alert is shared with check-in, crew and catering.`}
        />
      ))}

      <InfoCard
        icon={<Salad size={24} color={colors.primary} strokeWidth={1.6} />}
        title="Ingredients"
        text={meal.ingredients}
      />
      <InfoCard
        icon={<WheatOff size={24} color={colors.primary} strokeWidth={1.6} />}
        title="Allergens"
        text={meal.allergens}
      />
      {meal.altPriceLabel || meal.crewCode ? (
        <InfoCard
          icon={<Tag size={24} color={colors.primary} strokeWidth={1.6} />}
          title="Pricing and crew code"
          text={[
            meal.altPriceLabel
              ? `${meal.priceLabel} / ${meal.altPriceLabel}`
              : meal.priceLabel,
            meal.crewCode ? `Crew code: ${meal.crewCode}` : '',
          ]
            .filter(Boolean)
            .join('\n')}
        />
      ) : null}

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

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <View style={styles.infoCard}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoText}>
        <AppText variant="subheading" style={styles.infoTitle}>
          {title}
        </AppText>
        <AppText variant="body" color={colors.textSecondary}>
          {text}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 27,
    lineHeight: 33,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  rating: {
    marginTop: spacing.sm,
  },
  spacer: {
    height: spacing.xl,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  tag: {
    paddingVertical: spacing.sm,
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: '#FBFAFD',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    flex: 1,
    gap: spacing.xxs,
  },
  infoTitle: {
    fontSize: 16,
  },
});
