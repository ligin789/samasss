import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Bell, Plane, User } from 'lucide-react-native';
import { AppText, IconButton } from '../../../components/common';
import { images } from '../../../data/mockData';
import { Airport, FlightLeg } from '../../../types';
import { colors, fonts, spacing } from '../../../theme';

interface HubHeaderProps {
  airport: Airport;
  leg: FlightLeg;
  hasNotification: boolean;
  onNotificationsPress: () => void;
  onProfilePress: () => void;
}

/** Shows the airport for the passenger's active leg. The airport is not user-selectable. */
export function HubHeader({
  airport,
  leg,
  hasNotification,
  onNotificationsPress,
  onProfilePress,
}: HubHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.airport}>
        {airport.code === 'SIN' ? (
          <Image
            source={images.changiLogo}
            style={styles.logo}
            resizeMode="contain"
          />
        ) : (
          <View style={[styles.logo, styles.logoFallback]}>
            <Plane size={22} color={colors.textOnPrimary} />
          </View>
        )}
        <View style={styles.text}>
          <AppText style={styles.name} numberOfLines={1}>
            {airport.name}
          </AppText>
          <AppText style={styles.city} numberOfLines={1}>
            {airport.city} ({airport.code}) · {leg.flightNumber} to {leg.to}
          </AppText>
        </View>
      </View>
      <View style={styles.actions}>
        <IconButton
          accessibilityLabel="Notifications"
          size={44}
          background="rgba(255, 255, 255, 0.18)"
          icon={<Bell size={22} color={colors.textOnPrimary} />}
          showDot={hasNotification}
          dotColor={colors.badge}
          onPress={onNotificationsPress}
        />
        <IconButton
          accessibilityLabel="Profile"
          size={44}
          icon={<User size={22} color={colors.primary} />}
          onPress={onProfilePress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  airport: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexShrink: 1,
  },
  logo: {
    width: 46,
    height: 34,
    borderRadius: 6,
  },
  logoFallback: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flexShrink: 1,
  },
  name: {
    fontFamily: fonts.semiBold,
    fontSize: 18,
    lineHeight: 23,
    color: colors.textOnPrimary,
  },
  city: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 20,
    color: colors.textOnPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
