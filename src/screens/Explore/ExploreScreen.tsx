import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/common';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { DestinationTile } from '../../components/promo/DestinationCards';
import { findAirport, flightLegs } from '../../data/itinerary';
import {
  destinationCardsForLeg,
  holidayPackagesText,
  legHeadlines,
} from '../../data/mockData';
import { colors, fonts, spacing } from '../../theme';

/** Destination inspiration for both arrival cities on the booking. */
export function ExploreScreen() {
  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Explore" subtitle={holidayPackagesText} />
        {flightLegs.map(leg => {
          const cards = destinationCardsForLeg(leg.id);
          if (cards.length === 0) {
            return null;
          }
          const city = findAirport(leg.to)?.city ?? leg.to;
          return (
            <View key={leg.id} style={styles.section}>
              <AppText style={styles.legLabel}>
                {leg.from} → {leg.to} · {leg.flightNumber}
              </AppText>
              <AppText variant="sectionHeading">
                {legHeadlines[leg.id] ?? `Discover ${city}`}
              </AppText>
              <View style={styles.cards}>
                {cards.map(card => (
                  <DestinationTile key={card.id} card={card} wide />
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  section: {
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  legLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.textMuted,
  },
  cards: {
    gap: spacing.md,
    marginTop: spacing.xs,
  },
});
