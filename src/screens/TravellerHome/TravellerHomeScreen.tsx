import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OptionSheet } from '../../components/common';
import { DestinationCards } from '../../components/promo/DestinationCards';
import { PromoCarousel } from '../../components/promo/PromoCarousel';
import {
  LegServiceTiles,
  TrendingItems,
} from '../../components/services/TrendingServices';
import {
  airports,
  findLeg,
  flightLegs,
  leadPassengerFirstName,
} from '../../data/itinerary';
import { bannersForLeg, legHeadlines } from '../../data/mockData';
import { selectNotificationCount } from '../../data/notifications';
import { useAppNavigation, useOpenAirportHub } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { signedOut } from '../../redux/slices/authSlice';
import { selectCartCount } from '../../redux/slices/cartSlice';
import { legSelected } from '../../redux/slices/tripSlice';
import { colors, gradients, spacing } from '../../theme';
import { FlightLegSelector } from './components/FlightLegSelector';
import { HomeHeader } from './components/HomeHeader';

type MenuAction = 'hub' | 'trip' | 'profile' | 'signOut';

const menuOptions: { label: string; value: MenuAction }[] = [
  { label: 'Airport Hub', value: 'hub' },
  { label: 'Your Trip', value: 'trip' },
  { label: 'Profile', value: 'profile' },
  { label: 'Sign Out', value: 'signOut' },
];

export function TravellerHomeScreen() {
  const navigation = useAppNavigation();
  const openAirportHub = useOpenAirportHub();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);
  const cartCount = useAppSelector(selectCartCount);
  const notificationCount = useAppSelector(selectNotificationCount);
  const { pnr, lastName } = useAppSelector(state => state.auth);
  const firstName = leadPassengerFirstName(pnr, lastName);

  // Content follows the selected leg; the feed shows its departure airport.
  const leg = findLeg(selectedLegId) ?? flightLegs[0];
  const airport = airports.find(a => a.code === leg.from) ?? airports[0];

  const handleMenuAction = (action: MenuAction) => {
    if (action === 'hub') {
      openAirportHub();
    } else if (action === 'trip') {
      navigation.navigate('Trip');
    } else if (action === 'profile') {
      navigation.navigate('Profile');
    } else {
      dispatch(signedOut());
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + spacing.sm,
            paddingBottom: insets.bottom + spacing.xxxl,
          },
        ]}
      >
        <View style={[styles.headerBackground, { height: insets.top + 330 }]} />
        <HomeHeader
          firstName={firstName}
          subtitle={legHeadlines[selectedLegId]}
          notificationCount={notificationCount}
          cartCount={cartCount}
          onMenuPress={() => setIsMenuOpen(true)}
          onNotificationsPress={() => navigation.navigate('Notifications')}
          onFavoritesPress={() => navigation.navigate('Profile')}
          onCartPress={() => navigation.navigate('Cart')}
        />

        <View style={styles.legs}>
          <FlightLegSelector
            legs={flightLegs}
            selectedLegId={selectedLegId}
            onSelect={legId => dispatch(legSelected(legId))}
            onOpenSelected={openAirportHub}
          />
        </View>

        <View style={styles.section}>
          <PromoCarousel
            key={selectedLegId}
            banners={bannersForLeg(selectedLegId)}
            variant="split"
            airportName={airport.name}
          />
        </View>

        <View style={styles.section}>
          <LegServiceTiles
            variant="tile"
            actionLabel="View All"
            actionIcon="chevron"
          />
        </View>

        <View style={styles.section}>
          <TrendingItems />
        </View>

        <View style={styles.section}>
          <DestinationCards />
        </View>
      </ScrollView>

      <OptionSheet
        visible={isMenuOpen}
        title="Menu"
        options={menuOptions}
        onSelect={handleMenuAction}
        onClose={() => setIsMenuOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundImage: gradients.homeHeader,
  },
  legs: {
    marginTop: spacing.lg,
  },
  section: {
    marginTop: spacing.xxl,
  },
});
