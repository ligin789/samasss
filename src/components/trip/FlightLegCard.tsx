import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { CalendarDays, Plane } from 'lucide-react-native';
import { AppText } from '../common';
import { parseScheduleTime } from '../../data/schedule';
import { FlightLeg } from '../../types';
import {
  colors,
  fonts,
  gradients,
  radius,
  shadows,
  spacing,
} from '../../theme';

interface FlightLegCardProps {
  leg: FlightLeg;
  selected: boolean;
  onPress: () => void;
  variant?: 'home' | 'cart';
  priceBadge?: string;
  style?: StyleProp<ViewStyle>;
}

function RouteLine({ color }: { color: string }) {
  return (
    <View style={styles.routeLine}>
      <View style={[styles.dash, { backgroundColor: color }]} />
      <Plane size={20} color={color} fill={color} style={styles.plane} />
      <View style={[styles.dash, { backgroundColor: color }]} />
    </View>
  );
}

/** "04:55(+1)" -> { time: "04:55", dayOffset: 1 }. */
function splitArrival(value: string) {
  const { hours, minutes, dayOffset } = parseScheduleTime(value);
  const pad = (n: number) => String(n).padStart(2, '0');
  return { time: `${pad(hours)}:${pad(minutes)}`, dayOffset };
}

export function FlightLegCard({
  leg,
  selected,
  onPress,
  variant = 'home',
  priceBadge,
  style,
}: FlightLegCardProps) {
  const isCart = variant === 'cart';
  const highlight = isCart && selected;
  // Cart cards and the unselected home card use the smaller type scale.
  const compact = isCart || !selected;
  const textColor = highlight ? colors.textOnPrimary : colors.textPrimary;
  const arrival = splitArrival(leg.arrivalTime);
  const subColor = highlight ? 'rgba(255,255,255,0.85)' : colors.textSecondary;

  const dateLabel = (
    <View style={styles.dateRow}>
      {!isCart ? (
        <CalendarDays size={compact ? 12 : 14} color={colors.textSecondary} />
      ) : null}
      <AppText
        variant={compact ? 'caption' : 'bodyMedium'}
        color={isCart ? subColor : colors.textPrimary}
        numberOfLines={1}
      >
        {leg.date}
      </AppText>
    </View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`Flight ${leg.flightNumber} ${leg.from} to ${leg.to}`}
      onPress={onPress}
      style={[
        styles.card,
        isCart ? styles.cartCard : styles.homeCard,
        !isCart && !selected && styles.homeCardInactive,
        highlight && styles.cartCardSelected,
        style,
      ]}
    >
      {!isCart && selected ? <View style={styles.accentBar} /> : null}

      <View style={styles.topRow}>
        {isCart ? (
          <AppText variant="caption" color={subColor}>
            {leg.flightNumber}
          </AppText>
        ) : (
          <View style={styles.flightChip}>
            <AppText variant="captionMedium">{leg.flightNumber}</AppText>
          </View>
        )}
        {!isCart && leg.status && selected ? (
          <View style={styles.statusBadge}>
            <AppText variant="captionMedium" color={colors.textOnPrimary}>
              {leg.status}
            </AppText>
          </View>
        ) : null}
        {/* Compact cards are too narrow for date + both times in one row, so the date moves up here. */}
        {compact ? dateLabel : null}
      </View>

      <View style={styles.routeRow}>
        <AppText
          style={[
            styles.code,
            compact && styles.codeCart,
            { color: textColor },
          ]}
        >
          {leg.from}
        </AppText>
        {isCart ? (
          <Plane
            size={18}
            color={textColor}
            fill={textColor}
            style={styles.plane}
          />
        ) : (
          <RouteLine color={selected ? colors.primary : colors.primaryBright} />
        )}
        <AppText
          style={[
            styles.code,
            compact && styles.codeCart,
            { color: textColor },
          ]}
        >
          {leg.to}
        </AppText>
      </View>

      <View style={styles.timeRow}>
        <AppText
          variant={compact ? 'caption' : 'bodyMedium'}
          color={isCart ? subColor : colors.textPrimary}
          style={!compact && styles.time}
        >
          {leg.departureTime}
        </AppText>
        {compact ? null : dateLabel}
        <View style={styles.arrival}>
          <AppText
            variant={compact ? 'caption' : 'bodyMedium'}
            color={isCart ? subColor : colors.textPrimary}
            style={!compact && styles.time}
          >
            {arrival.time}
          </AppText>
          {arrival.dayOffset ? (
            <AppText
              style={[
                styles.dayOffset,
                { color: isCart ? subColor : colors.primary },
              ]}
              accessibilityLabel={`plus ${arrival.dayOffset} day`}
            >
              +{arrival.dayOffset}
            </AppText>
          ) : null}
        </View>
      </View>

      {priceBadge ? (
        <View
          style={[styles.priceBadge, highlight && styles.priceBadgeSelected]}
        >
          <AppText
            variant="captionMedium"
            color={colors.primary}
            style={styles.priceText}
          >
            {priceBadge}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    paddingHorizontal: spacing.lg + 2,
    paddingVertical: spacing.md + 2,
    overflow: 'visible',
  },
  homeCard: {
    backgroundColor: colors.surface,
    boxShadow: shadows.card,
  },
  homeCardInactive: {
    paddingHorizontal: spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  cartCard: {
    backgroundColor: colors.surface,
    boxShadow: shadows.card,
    paddingTop: spacing.lg,
  },
  cartCardSelected: {
    backgroundImage: gradients.selectedLeg,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: '38%',
    width: 5,
    height: 44,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: colors.primary,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 22,
  },
  flightChip: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  statusBadge: {
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  code: {
    fontFamily: fonts.semiBold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.textPrimary,
  },
  codeCart: {
    fontSize: 19,
    lineHeight: 24,
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dash: {
    width: 6,
    height: 2,
    borderRadius: 1,
  },
  plane: {
    transform: [{ rotate: '45deg' }],
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  time: {
    fontSize: 14,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flexShrink: 1,
  },
  arrival: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  // Superscript-style day offset, kept inside the card's content area.
  dayOffset: {
    marginLeft: 1,
    marginTop: -2,
    fontFamily: fonts.bold,
    fontSize: 9,
    lineHeight: 11,
  },
  priceBadge: {
    position: 'absolute',
    top: -12,
    right: spacing.lg,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  priceBadgeSelected: {
    backgroundColor: '#EDE3FF',
  },
  priceText: {
    fontFamily: fonts.bold,
    fontSize: 13,
  },
});
