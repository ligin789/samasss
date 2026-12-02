import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import {
  CalendarDays,
  CalendarRange,
  MapPin,
  Navigation,
  Undo2,
} from 'lucide-react-native';
import {
  AppButton,
  AppText,
  BottomSheet,
  OptionSheet,
} from '../../../components/common';
import { colors, radius, shadows, spacing, typography } from '../../../theme';
import {
  buildDateOptions,
  defaultReturnTime,
  formatBookingDate,
} from './bookingDates';

export interface RideBooking {
  pickupLocation: string;
  returnLocation: string;
  pickupTime: number;
  returnTime: number;
}

interface BookRideSheetProps {
  visible: boolean;
  initialBooking: RideBooking | null;
  /** Arrival airport of the leg, e.g. "London Heathrow (LHR)". Prefilled and editable. */
  defaultLocation: string;
  /** Leg STA + 15 minutes, as a timestamp. Prefilled and editable. */
  defaultPickupTime: number;
  onClose: () => void;
  onConfirm: (booking: RideBooking) => void;
}

type DateField = 'pickup' | 'return';

export function BookRideSheet({
  visible,
  initialBooking,
  defaultLocation,
  defaultPickupTime,
  onClose,
  onConfirm,
}: BookRideSheetProps) {
  const dateOptions = useMemo(
    () => buildDateOptions(defaultPickupTime),
    [defaultPickupTime],
  );
  const [pickupLocation, setPickupLocation] = useState(
    initialBooking?.pickupLocation ?? defaultLocation,
  );
  const [returnLocation, setReturnLocation] = useState(
    initialBooking?.returnLocation ?? '',
  );
  const [pickupTime, setPickupTime] = useState(
    initialBooking?.pickupTime ?? defaultPickupTime,
  );
  const [returnTime, setReturnTime] = useState(
    initialBooking?.returnTime ?? defaultReturnTime(defaultPickupTime),
  );
  const [editingDate, setEditingDate] = useState<DateField | null>(null);
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!pickupLocation.trim()) {
      setError('Enter a pickup location.');
      return;
    }
    if (returnTime <= pickupTime) {
      setError('Return time must be after pickup time.');
      return;
    }
    setError('');
    onConfirm({
      pickupLocation: pickupLocation.trim(),
      returnLocation: returnLocation.trim() || pickupLocation.trim(),
      pickupTime,
      returnTime,
    });
  };

  const handleDateSelect = (value: number) => {
    if (editingDate === 'pickup') {
      setPickupTime(value);
    } else {
      setReturnTime(value);
    }
  };

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <CalendarDays size={24} color={colors.primary} />
        </View>
        <AppText variant="screenTitle">Book This Car</AppText>
      </View>

      <BookingRow
        icon={<MapPin size={16} color={colors.primary} />}
        label="Pickup"
        location={pickupLocation}
        locationPlaceholder="Airport Name and city name"
        onLocationChange={setPickupLocation}
        onUseCurrentLocation={() => setPickupLocation(defaultLocation)}
        dateLabel={formatBookingDate(pickupTime)}
        onDatePress={() => setEditingDate('pickup')}
      />
      <BookingRow
        icon={<Undo2 size={16} color={colors.primary} />}
        label="Return"
        location={returnLocation}
        locationPlaceholder="Same as pickup location"
        onLocationChange={setReturnLocation}
        onUseCurrentLocation={() =>
          setReturnLocation(pickupLocation || defaultLocation)
        }
        dateLabel={formatBookingDate(returnTime)}
        onDatePress={() => setEditingDate('return')}
      />

      {error ? (
        <AppText variant="caption" color={colors.error} style={styles.error}>
          {error}
        </AppText>
      ) : null}

      <AppButton
        label="Book This Car"
        shape="pill"
        height={50}
        onPress={handleContinue}
        style={styles.continue}
      />

      <OptionSheet
        visible={editingDate !== null}
        title={editingDate === 'pickup' ? 'Pickup time' : 'Return time'}
        options={dateOptions}
        selectedValue={editingDate === 'pickup' ? pickupTime : returnTime}
        onSelect={handleDateSelect}
        onClose={() => setEditingDate(null)}
      />
    </BottomSheet>
  );
}

interface BookingRowProps {
  icon: React.ReactNode;
  label: string;
  location: string;
  locationPlaceholder: string;
  onLocationChange: (text: string) => void;
  onUseCurrentLocation: () => void;
  dateLabel: string;
  onDatePress: () => void;
}

function BookingRow({
  icon,
  label,
  location,
  locationPlaceholder,
  onLocationChange,
  onUseCurrentLocation,
  dateLabel,
  onDatePress,
}: BookingRowProps) {
  return (
    <View style={styles.bookingRow}>
      <View style={styles.rowLabel}>
        <View style={styles.rowLabelIcon}>{icon}</View>
        <AppText variant="bodyMedium" style={styles.rowLabelText}>
          {label}
        </AppText>
      </View>
      <View style={styles.fieldCard}>
        <View style={styles.fieldLine}>
          <MapPin size={18} color={colors.textPrimary} />
          <TextInput
            value={location}
            onChangeText={onLocationChange}
            placeholder={locationPlaceholder}
            placeholderTextColor={colors.textPrimary}
            style={styles.fieldInput}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Use arrival airport"
            onPress={onUseCurrentLocation}
            hitSlop={8}
          >
            <Navigation
              size={20}
              color={colors.primary}
              fill={colors.primary}
            />
          </Pressable>
        </View>
        <View style={styles.fieldDivider} />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label} time`}
          onPress={onDatePress}
          style={styles.fieldLine}
        >
          <CalendarDays size={18} color={colors.textPrimary} />
          <AppText variant="bodyMedium" style={styles.fieldText}>
            {dateLabel}
          </AppText>
          <CalendarRange size={20} color={colors.primary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.xs,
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
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  rowLabel: {
    width: 84,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingTop: spacing.sm,
  },
  rowLabelIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabelText: {
    fontSize: 15,
  },
  fieldCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    boxShadow: shadows.soft,
  },
  fieldLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    height: 46,
  },
  fieldInput: {
    ...typography.bodyMedium,
    flex: 1,
    paddingVertical: 0,
  },
  fieldText: {
    flex: 1,
  },
  fieldDivider: {
    height: 1,
    backgroundColor: colors.divider,
  },
  error: {
    marginTop: spacing.md,
  },
  continue: {
    marginTop: spacing.xl,
  },
});
