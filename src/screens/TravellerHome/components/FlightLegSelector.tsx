import React from 'react';
import { StyleSheet, View } from 'react-native';
import { PaginationDots } from '../../../components/common';
import { FlightLegCard } from '../../../components/trip/FlightLegCard';
import { FlightLeg } from '../../../types';
import { spacing } from '../../../theme';

interface FlightLegSelectorProps {
  legs: FlightLeg[];
  selectedLegId: string;
  onSelect: (legId: string) => void;
  onOpenSelected: () => void;
}

export function FlightLegSelector({
  legs,
  selectedLegId,
  onSelect,
  onOpenSelected,
}: FlightLegSelectorProps) {
  const activeIndex = Math.max(
    0,
    legs.findIndex(leg => leg.id === selectedLegId),
  );
  return (
    <View>
      <View style={styles.row}>
        {legs.map(leg => {
          const isSelected = leg.id === selectedLegId;
          return (
            <FlightLegCard
              key={leg.id}
              leg={leg}
              selected={isSelected}
              onPress={() => (isSelected ? onOpenSelected() : onSelect(leg.id))}
              style={isSelected ? styles.selected : styles.unselected}
            />
          );
        })}
      </View>
      <PaginationDots
        count={legs.length}
        activeIndex={activeIndex}
        style={styles.dots}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  selected: {
    flex: 1.4,
  },
  unselected: {
    flex: 1,
    transform: [{ scale: 0.96 }],
  },
  dots: {
    marginTop: spacing.lg,
  },
});
