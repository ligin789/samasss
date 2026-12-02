import React, { ReactNode } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { colors, dimensions, radius, shadows } from '../../theme';
import { AppText } from './AppText';

interface IconButtonProps {
  icon: ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  shape?: 'circle' | 'rounded';
  background?: string;
  badgeCount?: number;
  showDot?: boolean;
  dotColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  size = dimensions.iconButton,
  shape = 'circle',
  background = colors.surface,
  badgeCount,
  showDot = false,
  dotColor = colors.primary,
  style,
}: IconButtonProps) {
  const hasBadge = badgeCount !== undefined && badgeCount > 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: shape === 'circle' ? size / 2 : radius.md,
          backgroundColor: background,
        },
        background !== 'transparent' && styles.shadow,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon}
      {hasBadge ? (
        <View style={styles.badge}>
          <AppText
            variant="captionMedium"
            color={colors.textOnPrimary}
            style={styles.badgeText}
          >
            {badgeCount}
          </AppText>
        </View>
      ) : null}
      {!hasBadge && showDot ? (
        <View style={[styles.dot, { backgroundColor: dotColor }]} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    boxShadow: shadows.soft,
  },
  pressed: {
    opacity: 0.7,
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  badgeText: {
    fontSize: 10,
    lineHeight: 13,
  },
  dot: {
    position: 'absolute',
    top: 7,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.surface,
  },
});
