import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';

interface RatingProps {
  value: number;
  reviewCount?: string;
}

export function Rating({ value, reviewCount }: RatingProps) {
  return (
    <View style={styles.row}>
      <Star size={20} color={colors.star} fill={colors.star} />
      <AppText variant="subheading" style={styles.value}>
        {value.toFixed(1)}
      </AppText>
      {reviewCount ? (
        <AppText variant="body" color={colors.textSecondary}>
          ({reviewCount} Reviews)
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  value: {
    fontSize: 16,
  },
});
