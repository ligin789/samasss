import React, { ReactNode, useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { colors, dimensions, radius, spacing, typography } from '../../theme';
import { AppText } from './AppText';

interface AppInputProps extends TextInputProps {
  label?: string;
  leftIcon?: ReactNode;
  error?: string;
}

export function AppInput({
  label,
  leftIcon,
  error,
  onFocus,
  onBlur,
  style,
  ...rest
}: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View
        style={[
          styles.field,
          isFocused && styles.fieldFocused,
          error ? styles.fieldError : null,
        ]}
      >
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}
        <TextInput
          {...rest}
          placeholderTextColor={colors.textMuted}
          onFocus={event => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, style]}
        />
      </View>
      {error ? (
        <AppText variant="caption" color={colors.error} style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    marginLeft: spacing.xxs,
  },
  field: {
    height: dimensions.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
  },
  fieldFocused: {
    borderColor: colors.borderStrong,
    boxShadow: '0px 0px 0px 3px rgba(157, 43, 255, 0.10)',
  },
  fieldError: {
    borderColor: colors.error,
  },
  icon: {
    width: 32,
    marginRight: spacing.md,
    alignItems: 'center',
  },
  input: {
    ...typography.input,
    flex: 1,
    paddingVertical: 0,
  },
  error: {
    marginLeft: spacing.xxs,
  },
});
