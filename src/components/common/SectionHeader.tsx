import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowRight, ChevronRight } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  actionIcon?: 'arrow' | 'chevron';
  onActionPress?: () => void;
}

export function SectionHeader({
  title,
  actionLabel,
  actionIcon = 'arrow',
  onActionPress,
}: SectionHeaderProps) {
  const Icon = actionIcon === 'arrow' ? ArrowRight : ChevronRight;
  return (
    <View style={styles.row}>
      <AppText variant="sectionHeading" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      {actionLabel && onActionPress ? (
        <Pressable
          accessibilityRole="button"
          onPress={onActionPress}
          hitSlop={8}
          style={styles.action}
        >
          <AppText variant="bodyMedium" color={colors.primary}>
            {actionLabel}
          </AppText>
          <Icon size={16} color={colors.primary} strokeWidth={2.4} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: {
    flex: 1,
    marginRight: spacing.sm,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
