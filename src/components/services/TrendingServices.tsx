import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SectionHeader } from '../common';
import {
  legServices,
  serviceCategories,
  servicesByLeg,
  trendingForLeg,
} from '../../data/catalog';
import { useAppNavigation } from '../../navigation/types';
import { useAppSelector } from '../../redux/hooks';
import { spacing } from '../../theme';
import { ItemCard } from './ItemCard';
import { ServiceTile } from './ServiceTile';
import { useOpenCategory, useOpenItem } from './useOpenItem';

/** Tiles per row: the most categories any leg has, so every leg uses the same tile size. */
const TILE_SLOTS = Math.max(
  4,
  ...Object.values(servicesByLeg).map(services => services.length),
);

interface LegServiceTilesProps {
  variant: 'tile' | 'icon';
  actionLabel: string;
  actionIcon: 'arrow' | 'chevron';
}

/** Category tiles for the selected leg, from the "services by leg" mapping. */
export function LegServiceTiles({
  variant,
  actionLabel,
  actionIcon,
}: LegServiceTilesProps) {
  const navigation = useAppNavigation();
  const openCategory = useOpenCategory();
  const legId = useAppSelector(state => state.trip.selectedLegId);
  const services = legServices(legId);

  return (
    <View>
      <SectionHeader
        title="Services for this leg"
        actionLabel={actionLabel}
        actionIcon={actionIcon}
        onActionPress={() => navigation.navigate('Services')}
      />
      <View style={[styles.row, variant === 'icon' && styles.iconRow]}>
        {services.map(service => (
          <ServiceTile
            key={service.categoryId}
            service={serviceCategories[service.categoryId]}
            variant={variant}
            onPress={() => openCategory(legId, service.categoryId)}
          />
        ))}
        {/* Empty slots keep tiles the same size whether a leg has 2 or 4 categories. */}
        {Array.from(
          { length: Math.max(0, TILE_SLOTS - services.length) },
          (_, index) => (
            <View key={`slot-${index}`} style={styles.emptySlot} />
          ),
        )}
      </View>
    </View>
  );
}

/** Trending for the selected leg: built only from the leg's catalog items. */
export function TrendingItems() {
  const openItem = useOpenItem();
  const legId = useAppSelector(state => state.trip.selectedLegId);
  const items = trendingForLeg(legId);

  return (
    <View>
      <SectionHeader title="Trending for this leg" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.trending}
        style={styles.trendingScroll}
      >
        {items.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            variant="card"
            onPress={() => openItem(item)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconRow: {
    gap: spacing.md,
  },
  emptySlot: {
    flex: 1,
  },
  trendingScroll: {
    marginHorizontal: -spacing.lg,
  },
  trending: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
});
