import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText, FeatureIcon } from '../common';
import { CatalogItem } from '../../types';
import { colors, radius, shadows, spacing } from '../../theme';

const fallbackIcon: Record<CatalogItem['kind'], string> = {
  lounge: 'lounge',
  meal: 'dining',
  car: 'evCar',
  hotel: 'hotel',
  experience: 'castle',
  playZone: 'kid',
};

export function itemSubtitle(item: CatalogItem): string {
  switch (item.kind) {
    case 'lounge':
      return `${item.operator} · ${item.location}`;
    case 'meal':
      return item.serviceLabel
        ? `${item.provider} · ${item.serviceLabel}`
        : item.provider;
    default:
      if (item.kind === 'experience') {
        return item.supplier;
      }
      return item.kind === 'car'
        ? item.airportCode
        : item.location ?? item.airportCode;
  }
}

interface ItemCardProps {
  item: CatalogItem;
  variant?: 'row' | 'card';
  onPress: () => void;
}

export function ItemCard({ item, variant = 'row', onPress }: ItemCardProps) {
  const isCard = variant === 'card';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${item.title}, ${item.priceLabel}`}
      onPress={onPress}
      style={[styles.base, isCard ? styles.card : styles.row]}
    >
      <View style={isCard ? styles.cardThumb : styles.rowThumb}>
        {item.thumbnail ? (
          <Image
            source={item.thumbnail}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <FeatureIcon name={fallbackIcon[item.kind]} size={28} />
        )}
      </View>
      <View style={[styles.text, isCard && styles.cardText]}>
        <AppText variant="bodyMedium" numberOfLines={2}>
          {item.title}
        </AppText>
        <AppText variant="caption" numberOfLines={isCard ? 1 : 2}>
          {itemSubtitle(item)}
        </AppText>
        <AppText variant="captionMedium" color={colors.primary}>
          {item.priceLabel}
        </AppText>
      </View>
      {!isCard ? <ChevronRight size={20} color={colors.textSecondary} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    boxShadow: shadows.soft,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  card: {
    width: 168,
  },
  rowThumb: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardThumb: {
    width: '100%',
    height: 96,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
  cardText: {
    padding: spacing.sm,
  },
});
