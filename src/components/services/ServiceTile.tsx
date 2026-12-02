import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, FeatureIcon } from '../common';
import { ServiceCategory } from '../../types';
import { colors, fonts, radius, shadows, spacing } from '../../theme';

interface ServiceTileProps {
  service: ServiceCategory;
  variant?: 'tile' | 'icon';
  onPress: () => void;
}

// One palette for every category: white card, soft-purple icon badge, primary-coloured line icon.
const iconBadgeGradient = `linear-gradient(145deg, ${colors.primarySoft} 0%, ${colors.primaryTint} 100%)`;

export function ServiceTile({
  service,
  variant = 'tile',
  onPress,
}: ServiceTileProps) {
  const label = service.label.replace('\n', ' ');

  if (variant === 'icon') {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        style={({ pressed }) => [
          styles.iconContainer,
          pressed && styles.pressed,
        ]}
      >
        <View style={styles.iconBox}>
          <View style={styles.badge}>
            <FeatureIcon
              name={service.icon}
              size={24}
              color={colors.primary}
              strokeWidth={1.7}
            />
          </View>
        </View>
        <AppText
          style={styles.label}
          align="center"
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
        >
          {service.label}
        </AppText>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
    >
      <View style={styles.badge}>
        <FeatureIcon
          name={service.icon}
          size={26}
          color={colors.primary}
          strokeWidth={1.7}
        />
      </View>
      <AppText
        style={styles.label}
        align="center"
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {service.label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.xxs,
    minHeight: 104,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    boxShadow: shadows.soft,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  badge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: iconBadgeGradient,
    borderWidth: 1,
    borderColor: '#E9DEFB',
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 10.5,
    lineHeight: 14,
    letterSpacing: 0.4,
    color: colors.textPrimary,
  },
  iconContainer: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
    boxShadow: shadows.soft,
  },
});
