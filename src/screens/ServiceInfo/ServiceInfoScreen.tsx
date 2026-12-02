import React from 'react';
import { Alert, Linking, StyleSheet, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, Navigation, Smile, Sparkles } from 'lucide-react-native';
import { AppButton, AppText, Chip } from '../../components/common';
import { ProductHero, ProductLayout } from '../../components/product';
import { itemsById, kidsPlayZone } from '../../data/catalog';
import { findAirport } from '../../data/itinerary';
import { RootStackParamList } from '../../navigation/types';
import { colors, radius, shadows, spacing } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceInfo'>;

/** Free, non-bookable services (Kids Play Zone): information and directions only. */
export function ServiceInfoScreen({ route }: Props) {
  const insets = useSafeAreaInsets();
  const found = itemsById[route.params.productId];
  const service =
    found && (found.kind === 'playZone' || found.kind === 'hotel')
      ? found
      : kidsPlayZone;
  const airport = findAirport(service.airportCode);

  const openMap = () =>
    Linking.openURL(
      `https://maps.google.com/?q=${encodeURIComponent(
        `${service.title} ${service.location ?? ''} ${airport?.name ?? ''}`,
      )}`,
    ).catch(() => Alert.alert('Unable to open maps'));

  return (
    <ProductLayout
      hero={
        <ProductHero
          productId={service.id}
          images={service.images}
          heightRatio={0.6}
        />
      }
      bottomBar={
        <View
          style={[styles.bar, { paddingBottom: insets.bottom + spacing.md }]}
        >
          <AppButton
            label="Get Directions"
            shape="pill"
            height={50}
            onPress={openMap}
            leftIcon={<Navigation size={18} color={colors.textOnPrimary} />}
          />
        </View>
      }
    >
      <Chip
        label={airport ? `${airport.city} (${airport.code})` : 'Airport'}
        icon={<Smile size={16} color={colors.primary} />}
      />
      <AppText variant="display" style={styles.title}>
        {service.title}
      </AppText>
      {service.location ? (
        <View style={styles.locationRow}>
          <MapPin size={18} color={colors.primary} />
          <AppText variant="bodyMedium" style={styles.locationText}>
            {service.location}
          </AppText>
        </View>
      ) : null}
      {service.description ? (
        <AppText variant="body" style={styles.description}>
          {service.description}
        </AppText>
      ) : null}

      {service.details?.length ? (
        <View style={styles.card}>
          {service.details.map((row, index) => (
            <View
              key={row.label}
              style={[styles.detailRow, index > 0 && styles.detailRowDivider]}
            >
              <AppText variant="body">{row.label}</AppText>
              <AppText variant="bodyMedium" style={styles.detailValue}>
                {row.value}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      {service.nearby?.length ? (
        <>
          <AppText variant="sectionHeading" style={styles.sectionTitle}>
            More for kids in {airport?.code ?? 'the terminal'} T1
          </AppText>
          {service.nearby.map(spot => (
            <View key={spot.title} style={styles.nearby}>
              <View style={styles.nearbyIcon}>
                <Sparkles size={18} color={colors.primary} />
              </View>
              <View style={styles.nearbyText}>
                <AppText variant="subheading" style={styles.nearbyTitle}>
                  {spot.title}
                </AppText>
                <AppText variant="body">{spot.text}</AppText>
              </View>
            </View>
          ))}
        </>
      ) : null}

      {service.sourceNote ? (
        <AppText variant="caption" style={styles.source}>
          {service.sourceNote}
        </AppText>
      ) : null}
    </ProductLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: spacing.md,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  locationText: {
    flex: 1,
    color: colors.primary,
  },
  description: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  card: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    backgroundColor: '#FBFAFD',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  detailRowDivider: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  detailValue: {
    flexShrink: 1,
    textAlign: 'right',
  },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  nearby: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryTint,
  },
  nearbyIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearbyText: {
    flex: 1,
    gap: 2,
  },
  nearbyTitle: {
    fontSize: 15,
  },
  source: {
    marginTop: spacing.lg,
  },
  bar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    boxShadow: shadows.soft,
  },
});
