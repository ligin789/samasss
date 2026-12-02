import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AlignLeft, Bell, Heart, ShoppingCart } from 'lucide-react-native';
import { AppText, IconButton } from '../../../components/common';
import { images } from '../../../data/mockData';
import { colors, fonts, imageFill, spacing } from '../../../theme';

interface HomeHeaderProps {
  /** Lead passenger on the signed-in booking; null when the PNR/last name match no record. */
  firstName: string | null;
  /** Leg headline from the data set; falls back to the default tagline. */
  subtitle?: string;
  notificationCount: number;
  cartCount: number;
  onMenuPress: () => void;
  onNotificationsPress: () => void;
  onFavoritesPress: () => void;
  onCartPress: () => void;
}

export function HomeHeader({
  firstName,
  subtitle,
  notificationCount,
  cartCount,
  onMenuPress,
  onNotificationsPress,
  onFavoritesPress,
  onCartPress,
}: HomeHeaderProps) {
  const iconColor = colors.textOnPrimary;
  return (
    <View>
      <View style={styles.terminal}>
        <Image
          source={images.terminalHeader}
          style={imageFill}
          resizeMode="cover"
        />
      </View>
      <View style={styles.topRow}>
        <IconButton
          accessibilityLabel="Open menu"
          background="transparent"
          icon={<AlignLeft size={30} color={iconColor} strokeWidth={2.2} />}
          onPress={onMenuPress}
        />
        <View style={styles.actions}>
          <IconButton
            accessibilityLabel="Notifications"
            background="transparent"
            icon={<Bell size={24} color={iconColor} />}
            badgeCount={notificationCount}
            onPress={onNotificationsPress}
          />
          <IconButton
            accessibilityLabel="Saved items"
            background="transparent"
            icon={<Heart size={24} color={iconColor} />}
            onPress={onFavoritesPress}
          />
          <IconButton
            accessibilityLabel="Open cart"
            background="transparent"
            icon={<ShoppingCart size={24} color={iconColor} />}
            badgeCount={cartCount}
            onPress={onCartPress}
          />
        </View>
      </View>
      <View style={styles.greeting}>
        <AppText style={styles.hello}>
          {firstName ? `Hello ${firstName}` : 'Hello'}
        </AppText>
        <AppText style={styles.subtitle}>
          {subtitle ?? 'Plan, Relax, and Enjoy Your Journey'}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // The image's edges fade out in its alpha channel so it blends into the header gradient.
  terminal: {
    position: 'absolute',
    right: -spacing.lg,
    top: spacing.xxxl,
    width: '52%',
    aspectRatio: 308 / 157,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: -spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginRight: -spacing.sm,
  },
  greeting: {
    marginTop: spacing.lg,
    gap: spacing.xxs,
  },
  hello: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textOnPrimary,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.textOnPrimary,
  },
});
