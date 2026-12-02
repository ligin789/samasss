import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, spacing } from '../../theme';

interface PaginationDotsProps {
  count: number;
  activeIndex: number;
  variant?: 'filled' | 'ring';
  style?: StyleProp<ViewStyle>;
}

export function PaginationDots({
  count,
  activeIndex,
  variant = 'filled',
  style,
}: PaginationDotsProps) {
  if (count < 2) {
    return null;
  }
  return (
    <View style={[styles.row, style]}>
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;
        return (
          <View
            key={index}
            style={[
              styles.dot,
              variant === 'ring' ? styles.ring : styles.filled,
              isActive &&
                (variant === 'ring' ? styles.ringActive : styles.filledActive),
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  filled: {
    backgroundColor: '#D4CDE6',
  },
  filledActive: {
    backgroundColor: colors.primary,
  },
  ring: {
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  ringActive: {
    backgroundColor: colors.primary,
    borderColor: colors.surface,
  },
});
