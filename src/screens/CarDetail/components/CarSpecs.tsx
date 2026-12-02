import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { AppText, FeatureIcon } from '../../../components/common';
import { CarProduct } from '../../../types';
import { colors, fonts, radius, shadows, spacing } from '../../../theme';

export function SpecHighlights({
  highlights,
}: {
  highlights: CarProduct['highlights'];
}) {
  return (
    <View style={styles.highlightRow}>
      {highlights.map(item => (
        <View key={item.label} style={styles.highlight}>
          <FeatureIcon name={item.icon} size={26} strokeWidth={1.6} />
          <View style={styles.highlightText}>
            <AppText style={styles.highlightValue}>{item.value}</AppText>
            <AppText style={styles.highlightLabel}>{item.label}</AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

export function VehicleDetails({
  details,
}: {
  details: CarProduct['vehicleDetails'];
}) {
  return (
    <View style={styles.detailsCard}>
      {details.map((item, index) => (
        <View
          key={item.label}
          style={[styles.detail, index > 0 && styles.detailDivider]}
        >
          <FeatureIcon name={item.icon} size={20} strokeWidth={1.7} />
          <AppText
            style={styles.detailLabel}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {item.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}

export function BenefitList({ benefits }: { benefits: string[] }) {
  return (
    <View style={styles.benefits}>
      {benefits.map(benefit => (
        <View key={benefit} style={styles.benefit}>
          <ShieldCheck
            size={24}
            color={colors.textOnPrimary}
            fill={colors.primary}
            strokeWidth={2}
          />
          <AppText
            variant="body"
            color={colors.textPrimary}
            style={styles.benefitText}
          >
            {benefit}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  highlightRow: {
    flexDirection: 'row',
    gap: spacing.sm + 2,
  },
  highlight: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#F6F0FE',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  highlightText: {
    flexShrink: 1,
  },
  highlightValue: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 15,
    color: colors.textPrimary,
  },
  highlightLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 15,
    color: colors.textPrimary,
  },
  detailsCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingVertical: spacing.md,
    boxShadow: shadows.soft,
  },
  detail: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: 2,
  },
  detailDivider: {
    borderLeftWidth: 1,
    borderLeftColor: colors.divider,
  },
  detailLabel: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 13,
    color: colors.textPrimary,
  },
  benefits: {
    gap: spacing.sm,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: '#F7F5FB',
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 1,
  },
  benefitText: {
    fontSize: 15,
  },
});
