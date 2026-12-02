import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, SectionHeader } from '../common';
import {
  DestinationCard,
  destinationCardsForLeg,
  holidayPackagesText,
} from '../../data/mockData';
import { findAirport, findLeg, flightLegs } from '../../data/itinerary';
import { useAppNavigation } from '../../navigation/types';
import { useAppSelector } from '../../redux/hooks';
import { colors, fonts, radius, shadows, spacing } from '../../theme';

/** Destination inspiration for the selected leg's arrival city. */
export function DestinationCards() {
  const navigation = useAppNavigation();
  const legId = useAppSelector(state => state.trip.selectedLegId);
  const leg = findLeg(legId) ?? flightLegs[0];
  const city = findAirport(leg.to)?.city ?? leg.to;
  const cards = destinationCardsForLeg(leg.id);
  if (cards.length === 0) {
    return null;
  }

  return (
    <View>
      <SectionHeader
        title={`Explore ${city}`}
        actionLabel="See All"
        actionIcon="chevron"
        onActionPress={() => navigation.navigate('Explore')}
      />
      <AppText variant="body" style={styles.subtitle}>
        {holidayPackagesText}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.row}
      >
        {cards.map(card => (
          <DestinationTile
            key={card.id}
            card={card}
            onPress={() => navigation.navigate('Explore')}
          />
        ))}
      </ScrollView>
    </View>
  );
}

export function DestinationTile({
  card,
  onPress,
  wide = false,
}: {
  card: DestinationCard;
  onPress?: () => void;
  wide?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={card.title}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.card, wide && styles.cardWide]}
    >
      <Image
        source={card.image}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <View style={[StyleSheet.absoluteFill, styles.fade]} />
      <AppText style={styles.title} numberOfLines={2}>
        {card.title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
  },
  scroll: {
    marginHorizontal: -spacing.lg,
  },
  row: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xs,
  },
  card: {
    width: 220,
    height: 150,
    borderRadius: radius.xl,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: spacing.md,
    backgroundColor: colors.primarySoft,
    boxShadow: shadows.soft,
  },
  cardWide: {
    width: '100%',
    height: 190,
  },
  fade: {
    backgroundImage:
      'linear-gradient(180deg, rgba(20, 10, 50, 0) 40%, rgba(20, 10, 50, 0.75) 100%)',
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textOnPrimary,
  },
});
