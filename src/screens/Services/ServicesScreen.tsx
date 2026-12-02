import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { ServiceTile } from '../../components/services/ServiceTile';
import { useOpenCategory } from '../../components/services/useOpenItem';
import { legServices, serviceCategories } from '../../data/catalog';
import { findLeg } from '../../data/itinerary';
import { useAppSelector } from '../../redux/hooks';
import { spacing } from '../../theme';

const COLUMNS = 3;

export function ServicesScreen() {
  const openCategory = useOpenCategory();
  const legId = useAppSelector(state => state.trip.selectedLegId);
  const leg = findLeg(legId);
  const services = legServices(legId);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <FlatList
        data={services}
        numColumns={COLUMNS}
        keyExtractor={item => item.categoryId}
        contentContainerStyle={styles.content}
        columnWrapperStyle={styles.columns}
        ListHeaderComponent={
          <ScreenHeader
            title="Services"
            subtitle={
              leg
                ? `Everything available on ${leg.flightNumber} · ${leg.from}–${leg.to}`
                : 'Everything available for this leg'
            }
          />
        }
        renderItem={({ item, index }) => {
          const fillerCount =
            index === services.length - 1
              ? (COLUMNS - (services.length % COLUMNS)) % COLUMNS
              : 0;
          return (
            <>
              <ServiceTile
                service={serviceCategories[item.categoryId]}
                onPress={() => openCategory(legId, item.categoryId)}
              />
              {fillerCount > 0 ? (
                <View style={[styles.filler, { flex: fillerCount }]} />
              ) : null}
            </>
          );
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  columns: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  filler: {
    flex: 1,
  },
});
