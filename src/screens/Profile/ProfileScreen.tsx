import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LogOut, User } from 'lucide-react-native';
import { AppButton, AppText } from '../../components/common';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ScreenHeader } from '../../components/layout/ScreenHeader';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { signedOut } from '../../redux/slices/authSlice';
import { colors, radius, shadows, spacing } from '../../theme';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const { pnr, lastName } = useAppSelector(state => state.auth);
  const savedCount = useAppSelector(state => state.favorites.productIds.length);

  const rows = [
    { label: 'Last name', value: lastName },
    { label: 'Booking reference', value: pnr },
    { label: 'Saved items', value: String(savedCount) },
  ];

  return (
    <ScreenContainer edges={['top', 'bottom']} style={styles.content}>
      <ScreenHeader title="Profile" />
      <View style={styles.card}>
        <View style={styles.avatar}>
          <User size={32} color={colors.primary} />
        </View>
        {rows.map(row => (
          <View key={row.label} style={styles.row}>
            <AppText variant="body">{row.label}</AppText>
            <AppText variant="bodyMedium">{row.value}</AppText>
          </View>
        ))}
      </View>
      <AppButton
        label="Sign Out"
        variant="outline"
        onPress={() => dispatch(signedOut())}
        leftIcon={<LogOut size={18} color={colors.primary} />}
        style={styles.signOut}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    boxShadow: shadows.card,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signOut: {
    marginTop: spacing.xl,
  },
});
