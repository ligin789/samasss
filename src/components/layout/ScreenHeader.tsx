import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { AppText, IconButton } from '../common';
import { useAppNavigation } from '../../navigation/types';
import { colors, spacing } from '../../theme';

export function ScreenHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const navigation = useAppNavigation();
  return (
    <View style={styles.header}>
      <IconButton
        accessibilityLabel="Go back"
        shape="rounded"
        icon={<ChevronLeft size={24} color={colors.textPrimary} />}
        onPress={navigation.goBack}
      />
      <View style={styles.text}>
        <AppText variant="screenTitle">{title}</AppText>
        {subtitle ? <AppText variant="body">{subtitle}</AppText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  text: {
    flex: 1,
    gap: spacing.xxs,
  },
});
