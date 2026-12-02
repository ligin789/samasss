import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { ChevronDown, Users } from 'lucide-react-native';
import { AppText } from '../common';
import { colors, dimensions, fonts, radius, spacing } from '../../theme';

interface GuestButtonProps {
  guests: number | null;
  onPress: () => void;
  variant?: 'outline' | 'soft';
  showIcon?: boolean;
  showChevron?: boolean;
  /** Overrides the "N Guests" text, e.g. passenger names. */
  label?: string;
}

export function guestLabel(guests: number) {
  return `${guests} ${guests === 1 ? 'Guest' : 'Guests'}`;
}

export function GuestButton({
  guests,
  onPress,
  variant = 'outline',
  showIcon = false,
  showChevron = false,
  label: labelOverride,
}: GuestButtonProps) {
  const label =
    labelOverride ?? (guests ? guestLabel(guests) : 'Select Guests');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'outline' ? styles.outline : styles.soft,
      ]}
    >
      {showIcon ? <Users size={16} color={colors.primary} /> : null}
      <AppText
        style={styles.label}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
      >
        {label}
      </AppText>
      {showChevron ? <ChevronDown size={16} color={colors.primary} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: dimensions.buttonHeight,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.xs + 2,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  soft: {
    borderWidth: 1,
    borderColor: '#E3D3F7',
    backgroundColor: '#F7F0FC',
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.primary,
    flexShrink: 1,
  },
});
