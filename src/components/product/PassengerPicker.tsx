import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Check, TriangleAlert, Users } from 'lucide-react-native';
import { AppButton, AppText, BottomSheet } from '../common';
import { Passenger } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme';

interface PassengerPickerProps {
  visible: boolean;
  passengers: Passenger[];
  /** Leg whose seat numbers are shown. */
  legId: string;
  selectedIds: string[];
  onClose: () => void;
  onConfirm: (ids: string[]) => void;
}

/** Choose exactly which passengers an order is for. */
export function PassengerPicker({
  visible,
  passengers,
  legId,
  selectedIds,
  onClose,
  onConfirm,
}: PassengerPickerProps) {
  const [draft, setDraft] = useState(selectedIds);

  const toggle = (id: string) =>
    setDraft(current =>
      current.includes(id) ? current.filter(x => x !== id) : [...current, id],
    );

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Users size={22} color={colors.primary} />
        </View>
        <View style={styles.headerText}>
          <AppText variant="screenTitle">Who is this for?</AppText>
          <AppText variant="body">Select each passenger by name</AppText>
        </View>
      </View>

      <View style={styles.list}>
        {passengers.map(passenger => {
          const isSelected = draft.includes(passenger.id);
          return (
            <Pressable
              key={passenger.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={`${passenger.firstName} ${passenger.lastName}`}
              onPress={() => toggle(passenger.id)}
              style={[styles.row, isSelected && styles.rowSelected]}
            >
              <View style={styles.avatar}>
                <AppText style={styles.initials}>
                  {passenger.firstName[0]}
                  {passenger.lastName[0]}
                </AppText>
              </View>
              <View style={styles.info}>
                <AppText variant="subheading" style={styles.name}>
                  {passenger.firstName} {passenger.lastName}
                </AppText>
                <AppText variant="caption">
                  {passenger.type} · {passenger.age} · Seat{' '}
                  {passenger.seats[legId] ?? '—'} · {passenger.meal}
                </AppText>
                {passenger.allergyAlert ? (
                  <View style={styles.alert}>
                    <TriangleAlert size={12} color={colors.error} />
                    <AppText style={styles.alertText}>
                      Allergy alert on file
                    </AppText>
                  </View>
                ) : null}
              </View>
              <View style={[styles.check, isSelected && styles.checkOn]}>
                {isSelected ? (
                  <Check
                    size={14}
                    color={colors.textOnPrimary}
                    strokeWidth={3}
                  />
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <AppButton
        label={
          draft.length
            ? `Confirm ${draft.length} ${
                draft.length === 1 ? 'passenger' : 'passengers'
              }`
            : 'Select at least one passenger'
        }
        shape="pill"
        height={50}
        disabled={draft.length === 0}
        onPress={() => onConfirm(draft)}
        style={styles.confirm}
      />
    </BottomSheet>
  );
}

/** "Rohan", "Rohan & Anya", "3 passengers". */
export function passengerSummary(names: string[]) {
  if (names.length === 0) {
    return 'Select Passengers';
  }
  if (names.length <= 2) {
    return names.join(' & ');
  }
  return `${names.length} Passengers`;
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: spacing.xxs,
  },
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  rowSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryTint,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.primary,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
  },
  alert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  alertText: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    color: colors.error,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  confirm: {
    marginTop: spacing.xl,
  },
});
