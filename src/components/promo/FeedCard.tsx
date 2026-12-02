import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { ArrowRight, MapPin, Play } from 'lucide-react-native';
import { AppText } from '../common';
import {
  colors,
  fonts,
  gradients,
  imageFill,
  radius,
  shadows,
  spacing,
} from '../../theme';

interface FeedCardProps {
  title: string;
  image: ImageSourcePropType;
  variant: 'split' | 'overlay';
  tag?: string;
  locationLabel?: string;
  ctaLabel?: string;
  onPress: () => void;
}

export function FeedCard({
  title,
  image,
  variant,
  tag,
  locationLabel,
  ctaLabel,
  onPress,
}: FeedCardProps) {
  if (variant === 'overlay') {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={[styles.card, styles.overlayCard]}
      >
        <Image source={image} style={imageFill} resizeMode="cover" />
        <View style={[StyleSheet.absoluteFill, styles.bottomFade]} />
        <View style={styles.overlayContent}>
          {tag ? (
            <View style={styles.tag}>
              <AppText variant="captionMedium" color={colors.textOnPrimary}>
                {tag}
              </AppText>
            </View>
          ) : null}
          <AppText style={styles.title} numberOfLines={2}>
            {title}
          </AppText>
        </View>
        <View style={styles.playButton}>
          <Play size={18} color={colors.primary} fill={colors.primary} />
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.card, styles.splitCard]}
    >
      <Image source={image} style={styles.splitImage} resizeMode="cover" />
      <View style={[StyleSheet.absoluteFill, styles.purpleFade]} />
      <View style={styles.splitContent}>
        {locationLabel ? (
          <View style={styles.location}>
            <MapPin
              size={13}
              color={colors.textOnPrimary}
              fill={colors.textOnPrimary}
            />
            <AppText variant="captionMedium" color={colors.textOnPrimary}>
              {locationLabel}
            </AppText>
          </View>
        ) : null}
        <AppText style={styles.title} numberOfLines={3}>
          {title}
        </AppText>
        {ctaLabel ? (
          <View style={styles.cta}>
            <AppText variant="bodyMedium" style={styles.ctaLabel}>
              {ctaLabel}
            </AppText>
            <ArrowRight
              size={16}
              color={colors.textPrimary}
              strokeWidth={2.4}
            />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  overlayCard: {
    height: 128,
  },
  splitCard: {
    height: 158,
    backgroundColor: '#3A1672',
  },
  bottomFade: {
    backgroundImage:
      'linear-gradient(180deg, rgba(20, 10, 40, 0) 30%, rgba(20, 10, 40, 0.75) 100%)',
  },
  purpleFade: {
    backgroundImage: gradients.purplePanel,
  },
  overlayContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    paddingRight: spacing.lg + 48,
    gap: spacing.xs + 2,
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.textOnPrimary,
  },
  playButton: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  splitImage: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: '60%',
    height: '100%',
  },
  splitContent: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    width: '62%',
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  ctaLabel: {
    fontFamily: fonts.semiBold,
  },
});
