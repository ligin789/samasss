import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CalendarDays, Car, Check, Clock, Info } from 'lucide-react-native';
import { AppButton, AppText } from '../../../components/common';
import { colors, fonts, radius, shadows, spacing } from '../../../theme';

interface DelayAlertCardProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onChange: () => void;
  onInfo: () => void;
}

export function DelayAlertCard({
  title,
  message,
  onConfirm,
  onChange,
  onInfo,
}: DelayAlertCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="More info"
        onPress={onInfo}
        style={styles.corner}
      >
        <Info size={18} color={colors.textOnPrimary} />
      </Pressable>
      <View style={styles.body}>
        <View style={styles.iconBox}>
          <Car
            size={40}
            color={colors.primary}
            fill={colors.primary}
            strokeWidth={1.4}
          />
          <View style={styles.clockBadge}>
            <Clock size={18} color={colors.textOnPrimary} strokeWidth={2.4} />
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.text}>
          <AppText style={styles.title}>{title}</AppText>
          <AppText
            variant="body"
            color={colors.textPrimary}
            style={styles.message}
          >
            {message}
          </AppText>
        </View>
      </View>
      <View style={styles.actions}>
        <AppButton
          label="OK"
          shape="pill"
          height={44}
          onPress={onConfirm}
          leftIcon={
            <Check size={18} color={colors.textOnPrimary} strokeWidth={2.4} />
          }
          style={styles.action}
        />
        <AppButton
          label="Change"
          variant="outline"
          shape="pill"
          height={44}
          onPress={onChange}
          leftIcon={<CalendarDays size={18} color={colors.primary} />}
          style={styles.action}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.97)',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  corner: {
    position: 'absolute',
    top: -18,
    right: -18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#B79AF2',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    padding: 10,
    paddingBottom: 12,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 66,
    height: 66,
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  clockBadge: {
    position: 'absolute',
    top: 6,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F59A23',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  divider: {
    width: 1,
    alignSelf: 'stretch',
    marginVertical: spacing.sm,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.md,
  },
  text: {
    flex: 1,
    paddingRight: spacing.lg,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  message: {
    marginTop: spacing.xs,
    fontSize: 13,
    lineHeight: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  action: {
    flex: 1,
  },
});
