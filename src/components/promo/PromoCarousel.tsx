import React, { useState } from 'react';
import {
  FlatList,
  Image,
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { AppText, PaginationDots } from '../common';
import { PromoBannerData } from '../../data/mockData';
import { itemsById } from '../../data/catalog';
import { formatPrice } from '../../utils/format';
import { useOpenCategory, useOpenItem } from '../services/useOpenItem';
import {
  colors,
  fonts,
  gradients,
  imageFill,
  radius,
  shadows,
  spacing,
} from '../../theme';

interface PromoCarouselProps {
  banners: PromoBannerData[];
  variant: 'split' | 'overlay';
  airportName: string;
}

export function PromoCarousel({
  banners,
  variant,
  airportName,
}: PromoCarouselProps) {
  const openItem = useOpenItem();
  const openCategory = useOpenCategory();
  const [width, setWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleLayout = (event: LayoutChangeEvent) =>
    setWidth(event.nativeEvent.layout.width);
  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width > 0) {
      setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / width));
    }
  };
  const openBanner = (banner: PromoBannerData) => {
    const item = banner.productId ? itemsById[banner.productId] : undefined;
    if (item) {
      openItem(item);
    } else {
      openCategory(banner.legId, banner.categoryId);
    }
  };

  const isSplit = variant === 'split';

  return (
    <View onLayout={handleLayout}>
      <View
        style={[
          styles.frame,
          isSplit ? styles.splitFrame : styles.overlayFrame,
        ]}
      >
        {width > 0 ? (
          <FlatList
            data={banners}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            onMomentumScrollEnd={handleScrollEnd}
            renderItem={({ item }) =>
              isSplit ? (
                <SplitBanner
                  banner={item}
                  width={width}
                  onPress={() => openBanner(item)}
                />
              ) : (
                <OverlayBanner
                  banner={item}
                  width={width}
                  airportName={airportName}
                  onPress={() => openBanner(item)}
                />
              )
            }
          />
        ) : null}
        {isSplit ? (
          <PaginationDots
            count={banners.length}
            activeIndex={activeIndex}
            variant="ring"
            style={styles.innerDots}
          />
        ) : null}
      </View>
      {!isSplit ? (
        <PaginationDots
          count={banners.length}
          activeIndex={activeIndex}
          style={styles.outerDots}
        />
      ) : null}
    </View>
  );
}

interface BannerProps {
  banner: PromoBannerData;
  width: number;
  onPress: () => void;
}

function PriceTag({
  price,
  withArrow,
  compact,
}: {
  price: number;
  withArrow?: boolean;
  /** Small frosted chip used on the split banner. */
  compact?: boolean;
}) {
  if (compact) {
    return (
      <View style={styles.priceChip}>
        <AppText style={styles.priceChipFrom}>FROM</AppText>
        <AppText style={styles.priceChipValue}>{formatPrice(price)}</AppText>
      </View>
    );
  }
  return (
    <View style={[styles.priceTag, withArrow && styles.priceTagRow]}>
      <View>
        <AppText style={styles.priceFrom}>FROM</AppText>
        <AppText style={styles.priceValue}>{formatPrice(price)}</AppText>
      </View>
      {withArrow ? (
        <ArrowRight size={22} color={colors.textOnPrimary} strokeWidth={2.4} />
      ) : null}
    </View>
  );
}

function SplitBanner({ banner, width, onPress }: BannerProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${banner.title.replace('\n', ' ')}. ${
        banner.ctaLabel
      }`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.banner,
        { width },
        styles.splitBackground,
        pressed && styles.bannerPressed,
      ]}
    >
      {/* Full-bleed photo with a soft indigo fade, instead of a hard half/half split. */}
      <Image source={banner.image} style={imageFill} resizeMode="cover" />
      <View style={[StyleSheet.absoluteFill, styles.splitFade]} />
      <View style={[StyleSheet.absoluteFill, styles.splitVignette]} />

      {/* Badge at the top; title and description anchored bottom-left. The whole card is tappable. */}
      <View style={styles.splitContent}>
        {banner.badge ? (
          <View style={styles.badge}>
            <Sparkles size={12} color="#FFD27A" fill="#FFD27A" />
            <AppText style={styles.badgeLabel}>
              {banner.badge.toUpperCase()}
            </AppText>
          </View>
        ) : (
          <View />
        )}
        <View style={styles.splitText}>
          <AppText style={styles.splitTitle} numberOfLines={2}>
            {banner.title}
          </AppText>
          <AppText style={styles.splitDescription} numberOfLines={2}>
            {banner.description}
          </AppText>
        </View>
      </View>

      <View style={styles.arrowButton}>
        <ArrowRight size={18} color={colors.primaryDark} strokeWidth={2.4} />
      </View>

      {banner.priceFrom !== null ? (
        <View style={styles.splitPrice}>
          <PriceTag price={banner.priceFrom} compact />
        </View>
      ) : null}
    </Pressable>
  );
}

function OverlayBanner({
  banner,
  width,
  airportName,
  onPress,
}: BannerProps & { airportName: string }) {
  const description = banner.description.replace('{airport}', airportName);
  return (
    <Pressable onPress={onPress} style={[styles.banner, { width }]}>
      <Image source={banner.image} style={imageFill} resizeMode="cover" />
      <View style={[StyleSheet.absoluteFill, styles.darkFade]} />
      <View style={styles.overlayContent}>
        <AppText style={styles.overlayTitle}>{banner.title}</AppText>
        <AppText style={styles.overlayDescription} numberOfLines={2}>
          {description}
        </AppText>
      </View>
      {banner.priceFrom !== null ? (
        <View style={styles.overlayPrice}>
          <PriceTag price={banner.priceFrom} withArrow />
        </View>
      ) : null}
    </Pressable>
  );
}

const ARROW_SIZE = 36;

const styles = StyleSheet.create({
  frame: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  splitFrame: {
    height: 184,
  },
  overlayFrame: {
    height: 156,
    borderWidth: 1,
    borderColor: colors.surface,
  },
  banner: {
    height: '100%',
    overflow: 'hidden',
  },
  splitBackground: {
    backgroundColor: '#1C0F45',
  },
  splitFade: {
    backgroundImage: gradients.bannerFade,
  },
  splitVignette: {
    backgroundImage: gradients.bannerVignette,
  },
  darkFade: {
    backgroundImage: gradients.darkPanel,
  },
  splitContent: {
    flex: 1,
    justifyContent: 'space-between',
    width: '62%',
    paddingLeft: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  splitText: {
    gap: 6,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    marginBottom: spacing.xs,
  },
  badgeLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 0.8,
    color: colors.textOnPrimary,
  },
  splitTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.2,
    color: colors.textOnPrimary,
  },
  splitDescription: {
    fontFamily: fonts.regular,
    fontSize: 12.5,
    lineHeight: 17,
    color: 'rgba(255, 255, 255, 0.78)',
  },
  bannerPressed: {
    opacity: 0.92,
  },
  arrowButton: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: ARROW_SIZE,
    height: ARROW_SIZE,
    borderRadius: ARROW_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    boxShadow: '0 4px 12px rgba(20, 10, 50, 0.25)',
  },
  splitPrice: {
    position: 'absolute',
    right: spacing.md,
    top: spacing.md,
  },
  priceChip: {
    alignItems: 'flex-end',
    backgroundColor: 'rgba(20, 10, 50, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
  },
  priceChipFrom: {
    fontFamily: fonts.medium,
    fontSize: 9,
    lineHeight: 11,
    letterSpacing: 0.8,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  priceChipValue: {
    fontFamily: fonts.bold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.textOnPrimary,
  },
  priceTag: {
    backgroundImage: gradients.pricePill,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 2,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  priceTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    borderTopLeftRadius: radius.xxl,
  },
  priceFrom: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 13,
    color: colors.textOnPrimary,
  },
  priceValue: {
    fontFamily: fonts.bold,
    fontSize: 24,
    lineHeight: 28,
    color: colors.textOnPrimary,
  },
  // Sits just left of the arrow, vertically centred on it.
  innerDots: {
    position: 'absolute',
    bottom: spacing.lg + (ARROW_SIZE - 8) / 2,
    right: spacing.lg + ARROW_SIZE + spacing.md,
  },
  overlayContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.xs,
  },
  overlayTitle: {
    fontFamily: fonts.bold,
    fontSize: 21,
    lineHeight: 25,
    color: colors.textOnPrimary,
  },
  overlayDescription: {
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 14,
    color: colors.textOnPrimary,
  },
  overlayPrice: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
  },
  outerDots: {
    marginTop: spacing.md,
  },
});
