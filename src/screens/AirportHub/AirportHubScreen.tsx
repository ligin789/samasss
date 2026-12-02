import React from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DestinationCards } from '../../components/promo/DestinationCards';
import { PromoCarousel } from '../../components/promo/PromoCarousel';
import {
  LegServiceTiles,
  TrendingItems,
} from '../../components/services/TrendingServices';
import { evCar } from '../../data/catalog';
import { airports, findLeg, flightLegs } from '../../data/itinerary';
import { bannersForLeg, delayAlert } from '../../data/mockData';
import {
  selectNotificationCount,
  selectShowDelayAlert,
} from '../../data/notifications';
import { useAppNavigation } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { delayAlertDismissed } from '../../redux/slices/tripSlice';
import { colors, gradients, spacing } from '../../theme';
import { DelayAlertCard } from './components/DelayAlertCard';
import { HubHeader } from './components/HubHeader';

export function AirportHubScreen() {
  const navigation = useAppNavigation();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);
  const showDelayAlert = useAppSelector(selectShowDelayAlert);
  const hasNotification = useAppSelector(
    state => selectNotificationCount(state) > 0,
  );

  // The hub follows the active leg: the airport the passenger departs from.
  const leg = findLeg(selectedLegId) ?? flightLegs[0];
  const airport = airports.find(a => a.code === leg.from) ?? airports[0];

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.md,
            paddingBottom: insets.bottom + spacing.xxxl,
          },
        ]}
      >
        <View style={[styles.headerBackground, { height: insets.top + 260 }]} />
        <HubHeader
          airport={airport}
          leg={leg}
          hasNotification={hasNotification}
          onNotificationsPress={() => navigation.navigate('Notifications')}
          onProfilePress={() => navigation.navigate('Profile')}
        />

        {showDelayAlert ? (
          <View style={styles.alert}>
            <DelayAlertCard
              title={delayAlert.title}
              message={delayAlert.message}
              onConfirm={() => dispatch(delayAlertDismissed())}
              onChange={() =>
                navigation.navigate('CarDetail', {
                  productId: evCar.id,
                  openBooking: true,
                })
              }
              onInfo={() => Alert.alert('Booking updated', delayAlert.message)}
            />
          </View>
        ) : null}

        <View style={styles.section}>
          <PromoCarousel
            key={selectedLegId}
            banners={bannersForLeg(selectedLegId)}
            variant="overlay"
            airportName={airport.name}
          />
        </View>

        <View style={styles.section}>
          <LegServiceTiles
            variant="icon"
            actionLabel="See All"
            actionIcon="arrow"
          />
        </View>

        <View style={styles.section}>
          <TrendingItems />
        </View>

        <View style={styles.section}>
          <DestinationCards />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundImage: gradients.hubHeader,
  },
  alert: {
    marginTop: spacing.xl,
  },
  section: {
    marginTop: spacing.xl,
  },
});
