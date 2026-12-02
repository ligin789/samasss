import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  PixelRatio,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bell,
  Bookmark,
  ChevronLeft,
  Heart,
  ImageOff,
  ShoppingBag,
  ShoppingCart,
} from 'lucide-react-native';
import { AppText, IconButton, PaginationDots } from '../common';
import { selectNotificationCount } from '../../data/notifications';
import { useAppNavigation } from '../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { selectCartCount } from '../../redux/slices/cartSlice';
import { favoriteToggled } from '../../redux/slices/favoritesSlice';
import { colors, spacing } from '../../theme';

interface ProductHeroProps {
  productId: string;
  images: ImageSourcePropType[];
  /** Hero height as a fraction of screen width, taken from the design. */
  heightRatio?: number;
  saveStyle?: 'heart' | 'bookmark';
}

export function ProductHero({
  productId,
  images,
  heightRatio = 0.64,
  saveStyle = 'heart',
}: ProductHeroProps) {
  const navigation = useAppNavigation();
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const height = width * heightRatio;

  const cartCount = useAppSelector(selectCartCount);
  const isSaved = useAppSelector(state =>
    state.favorites.productIds.includes(productId),
  );
  const delayAlertActive = useAppSelector(
    state => selectNotificationCount(state) > 0,
  );

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) =>
    setActiveIndex(Math.round(event.nativeEvent.contentOffset.x / width));

  const SaveIcon = saveStyle === 'heart' ? Heart : Bookmark;
  const CartIcon = saveStyle === 'heart' ? ShoppingCart : ShoppingBag;
  const iconColor = colors.textPrimary;

  return (
    <View style={{ height }}>
      {images.length > 0 ? (
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => String(index)}
          onMomentumScrollEnd={handleScrollEnd}
          renderItem={({ item }) => (
            <HeroImage source={item} width={width} height={height} />
          )}
        />
      ) : (
        <View style={[styles.noImage, { width, height }]}>
          <ImageOff size={36} color={colors.primary} strokeWidth={1.4} />
          <AppText variant="caption">No photos available yet</AppText>
        </View>
      )}

      <View style={[styles.actions, { top: insets.top + spacing.sm }]}>
        <IconButton
          accessibilityLabel="Go back"
          icon={<ChevronLeft size={24} color={iconColor} strokeWidth={2.2} />}
          onPress={navigation.goBack}
        />
        <View style={styles.rightActions}>
          <IconButton
            accessibilityLabel="Notifications"
            icon={<Bell size={20} color={iconColor} />}
            showDot={delayAlertActive}
            onPress={() => navigation.navigate('Notifications')}
          />
          <IconButton
            accessibilityLabel={isSaved ? 'Remove from saved' : 'Save'}
            icon={
              <SaveIcon
                size={20}
                color={isSaved ? colors.primary : iconColor}
                fill={isSaved ? colors.primary : 'transparent'}
              />
            }
            onPress={() => dispatch(favoriteToggled(productId))}
          />
          <IconButton
            accessibilityLabel="Open cart"
            icon={<CartIcon size={20} color={iconColor} />}
            badgeCount={cartCount}
            onPress={() => navigation.navigate('Cart')}
          />
        </View>
      </View>

      <PaginationDots
        count={images.length}
        activeIndex={activeIndex}
        variant="ring"
        style={styles.dots}
      />
    </View>
  );
}

/**
 * One carousel slide. Explicit pixel size + resizeMode "cover" (RN's object-fit: cover), and
 * resizeMethod "scale" so Android does not downsample the bitmap before display.
 * In development, warns when the source is narrower than the slide's physical pixels,
 * which means the photo is being upscaled and will look soft.
 */
function HeroImage({
  source,
  width,
  height,
}: {
  source: ImageSourcePropType;
  width: number;
  height: number;
}) {
  if (__DEV__) {
    const asset = Image.resolveAssetSource(source);
    const neededWidth = PixelRatio.getPixelSizeForLayoutSize(width);
    if (asset?.width && asset.width < neededWidth) {
      console.warn(
        `[ProductHero] ${asset.uri} is ${asset.width}px wide but is shown at ${neededWidth}px; replace it with a higher-resolution photo.`,
      );
    }
  }
  return (
    <Image
      source={source}
      style={{ width, height }}
      resizeMode="cover"
      resizeMethod="scale"
    />
  );
}

const styles = StyleSheet.create({
  noImage: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primarySoft,
  },
  actions: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rightActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  dots: {
    position: 'absolute',
    bottom: spacing.xxxl + spacing.sm,
    left: 0,
    right: 0,
  },
});
