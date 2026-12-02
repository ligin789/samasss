import React, { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {
  colors,
  dimensions,
  gradients,
  radius,
  shadows,
  spacing,
} from '../../theme';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'outline' | 'soft' | 'light';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  shape?: 'rounded' | 'pill';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  height?: number;
  style?: StyleProp<ViewStyle>;
}

const labelColors: Record<ButtonVariant, string> = {
  primary: colors.textOnPrimary,
  outline: colors.primary,
  soft: colors.primary,
  light: colors.primaryDark,
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  shape = 'rounded',
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  height = dimensions.buttonHeight,
  style,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        { height, borderRadius: shape === 'pill' ? radius.pill : radius.md },
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={labelColors[variant]} />
      ) : (
        <View style={styles.content}>
          {leftIcon}
          <AppText
            variant="button"
            color={labelColors[variant]}
            numberOfLines={1}
            style={styles.label}
          >
            {label}
          </AppText>
          {rightIcon}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    maxWidth: '100%',
  },
  label: {
    flexShrink: 1,
  },
  disabled: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.85,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundImage: gradients.primaryButton,
    boxShadow: shadows.button,
  },
  outline: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  soft: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  light: {
    backgroundColor: colors.surface,
    boxShadow: shadows.soft,
  },
});
