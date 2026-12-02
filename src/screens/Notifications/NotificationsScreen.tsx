import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import {
  BellOff,
  Clock,
  DoorOpen,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
} from 'lucide-react-native';
import { AppText, EmptyState } from '../../components/common';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { evCar } from '../../data/catalog';
import { findAirport, findLeg, flightLegs } from '../../data/itinerary';
import { delayAlert } from '../../data/mockData';
import { flightUpdates, selectShowDelayAlert } from '../../data/notifications';
import { useAppNavigation } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import {
  delayAlertDismissed,
  legSelected,
  notificationsSeen,
} from '../../redux/slices/tripSlice';
import { colors, fonts, radius, shadows, spacing } from '../../theme';
import { DelayAlertCard } from '../AirportHub/components/DelayAlertCard';

/** Notifications for the passenger's active leg. No airport/station selection. */
export function NotificationsScreen() {
  const navigation = useAppNavigation();
  const dispatch = useAppDispatch();
  const selectedLegId = useAppSelector(state => state.trip.selectedLegId);
  const showDelay = useAppSelector(selectShowDelayAlert);
  const leg = findLeg(selectedLegId) ?? flightLegs[0];
  const from = findAirport(leg.from);
  const to = findAirport(leg.to);
  const updates = flightUpdates(leg);

  // Viewing a leg's notifications clears its bell badge.
  useEffect(() => {
    dispatch(notificationsSeen(leg.id));
  }, [dispatch, leg.id]);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <ScreenHeader
          title="Notifications"
          subtitle={`${leg.flightNumber} · ${leg.from} → ${leg.to}`}
        />

        {/* Switch between the two flights on the booking; the rest of the app follows. */}
        <View style={styles.legTabs}>
          {flightLegs.map(item => {
            const active = item.id === leg.id;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => dispatch(legSelected(item.id))}
                style={[styles.legTab, active && styles.legTabActive]}
              >
                <AppText
                  style={[styles.legTabText, active && styles.legTabTextActive]}
                >
                  {item.from} → {item.to}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {showDelay ? (
          <>
            <AppText style={styles.sectionLabel}>NEEDS YOUR ATTENTION</AppText>
            <DelayAlertCard
              title={delayAlert.title}
              message={delayAlert.message}
              onConfirm={() => dispatch(delayAlertDismissed())}
              onChange={() =>
                navigation.navigate('CarDetail', {
                  productId: evCar.id,
                  openBooking: true,
                })
              }
              onInfo={() =>
                navigation.navigate('CarDetail', { productId: evCar.id })
              }
            />
          </>
        ) : null}

        {updates.length > 0 ? (
          <>
            <AppText style={styles.sectionLabel}>FLIGHT UPDATES</AppText>
            <View style={styles.updates}>
              {updates.map(update => (
                <View key={update.id} style={styles.update}>
                  <View
                    style={[
                      styles.updateIcon,
                      update.kind === 'delay' && styles.updateIconWarn,
                    ]}
                  >
                    {update.kind === 'gate' ? (
                      <DoorOpen size={18} color={colors.primary} />
                    ) : (
                      <Clock size={18} color="#C9772B" />
                    )}
                  </View>
                  <View style={styles.updateText}>
                    <AppText variant="subheading" style={styles.updateTitle}>
                      {update.title}
                    </AppText>
                    <AppText variant="body">{update.message}</AppText>
                  </View>
                </View>
              ))}
            </View>
          </>
        ) : null}

        <AppText style={styles.sectionLabel}>YOUR FLIGHT</AppText>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircle}>
              <Plane size={20} color={colors.primary} />
            </View>
            <View style={styles.cardHeaderText}>
              <AppText variant="subheading">
                {leg.flightNumber} flight details
              </AppText>
              <AppText variant="caption">
                {leg.date} · Aircraft {leg.aircraft}
              </AppText>
            </View>
          </View>
          <InfoRow
            icon={<PlaneTakeoff size={18} color={colors.primaryDark} />}
            label="Departs"
            value={`${leg.estimatedDeparture ?? leg.departureTime} · ${
              from?.label ?? leg.from
            }`}
          />
          <InfoRow
            icon={<PlaneLanding size={18} color={colors.primaryDark} />}
            label="Arrives"
            value={`${leg.estimatedArrival ?? leg.arrivalTime} · ${
              to?.label ?? leg.to
            }`}
          />
          {leg.arrivalGate || leg.arrivalTerminal ? (
            <InfoRow
              icon={<DoorOpen size={18} color={colors.primaryDark} />}
              label="Arrival"
              value={[
                leg.arrivalTerminal && `Terminal ${leg.arrivalTerminal}`,
                leg.arrivalGate && `Gate ${leg.arrivalGate}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            />
          ) : null}
        </View>

        {!showDelay && updates.length === 0 ? (
          <EmptyState
            icon={<BellOff size={28} color={colors.primary} />}
            title="No alerts for this flight"
            message="We'll let you know here if anything changes."
          />
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      {icon}
      <AppText variant="caption" style={styles.infoLabel}>
        {label}
      </AppText>
      <AppText variant="bodyMedium" style={styles.infoValue} numberOfLines={2}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  legTabs: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    marginBottom: spacing.md,
  },
  legTab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  legTabActive: {
    backgroundColor: colors.surface,
    boxShadow: shadows.soft,
  },
  legTabText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  legTabTextActive: {
    fontFamily: fonts.semiBold,
    color: colors.primary,
  },
  sectionLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    letterSpacing: 0.8,
    color: colors.textMuted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider,
    boxShadow: shadows.soft,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  cardHeaderText: {
    flex: 1,
    gap: 2,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoLabel: {
    width: 56,
  },
  infoValue: {
    flex: 1,
  },
  updates: {
    gap: spacing.sm,
  },
  update: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  updateIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateIconWarn: {
    backgroundColor: colors.warmSoft,
  },
  updateText: {
    flex: 1,
    gap: 2,
  },
  updateTitle: {
    fontSize: 15,
  },
});
