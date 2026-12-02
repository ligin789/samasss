import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { colors, radius } from '../../theme';
import { AppText } from './AppText';

interface QuantityStepperProps {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
}

export function QuantityStepper({
  value,
  onIncrease,
  onDecrease,
  min = 1,
}: QuantityStepperProps) {
  const canDecrease = value > min;
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        onPress={onDecrease}
        disabled={!canDecrease}
        hitSlop={6}
        style={styles.button}
      >
        <Minus
          size={16}
          color={canDecrease ? colors.primary : colors.textMuted}
          strokeWidth={2.6}
        />
      </Pressable>
      <AppText variant="bodyMedium" style={styles.value}>
        {value}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        onPress={onIncrease}
        hitSlop={6}
        style={styles.button}
      >
        <Plus size={16} color={colors.primary} strokeWidth={2.6} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 2,
  },
  button: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    minWidth: 30,
    textAlign: 'center',
  },
});
