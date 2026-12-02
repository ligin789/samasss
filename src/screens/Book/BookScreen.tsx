import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { FlightLegCard } from '../../components/trip/FlightLegCard';
import { flightLegs } from '../../data/mockData';
import { useOpenAirportHub } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { legSelected } from '../../redux/slices/tripSlice';
import { spacing } from '../../theme';

export function BookScreen() {
  const dispatch = useAppDispatch();
  const openAirportHub = useOpenAirportHub();
  const pnr = useAppSelector(state => state.auth.pnr);
  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader title="Your Trip" subtitle={`Booking reference ${pnr}`} />
        <View style={styles.list}>
          {flightLegs.map(leg => (
            <FlightLegCard
              key={leg.id}
              leg={leg}
              selected={leg.id === selectedLegId}
              onPress={() => {
                dispatch(legSelected(leg.id));
                openAirportHub();
              }}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  list: {
    gap: spacing.lg,
  },
});
