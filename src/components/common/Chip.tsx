import React, { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { AppText } from './AppText';

export type ChipTone = 'purple' | 'green' | 'warm' | 'dark';

interface ChipProps {
  label: string;
  icon?: ReactNode;
  tone?: ChipTone;
  style?: StyleProp<ViewStyle>;
}

const toneStyles: Record<ChipTone, { backgroundColor: string; color: string }> =
  {
    purple: { backgroundColor: colors.primarySoft, color: colors.primary },
    green: { backgroundColor: colors.successSoft, color: colors.textPrimary },
    warm: { backgroundColor: colors.warmSoft, color: colors.textPrimary },
    dark: {
      backgroundColor: 'rgba(255, 255, 255, 0.92)',
      color: colors.textPrimary,
    },
  };

export function Chip({ label, icon, tone = 'purple', style }: ChipProps) {
  const toneStyle = toneStyles[tone];
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: toneStyle.backgroundColor },
        style,
      ]}
    >
      {icon}
      <AppText variant="bodyMedium" color={toneStyle.color} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
  },
});
