import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { images } from '../../../data/mockData';
import { imageFill } from '../../../theme';

// Logo layers are placed at their positions on the 738 × 668 design artwork.
const ARTWORK_WIDTH = 738;
const MARK_FRAME = { left: 166, top: 110, width: 408, height: 142 };
const WORDMARK_FRAME = { left: 166, top: 252, width: 408, height: 102 };

interface AnimatedHeroProps {
  width: number;
  height: number;
  sky: Animated.Value;
  mark: Animated.Value;
  wordmark: Animated.Value;
}

function scaledFrame(frame: typeof MARK_FRAME, scale: number) {
  return {
    position: 'absolute' as const,
    left: frame.left * scale,
    top: frame.top * scale,
    width: frame.width * scale,
    height: frame.height * scale,
  };
}

export function AnimatedHero({
  width,
  height,
  sky,
  mark,
  wordmark,
}: AnimatedHeroProps) {
  const scale = width / ARTWORK_WIDTH;

  const skyStyle = {
    transform: [
      {
        scale: sky.interpolate({ inputRange: [0, 1], outputRange: [1.08, 1] }),
      },
    ],
  };
  const markStyle = {
    opacity: mark.interpolate({
      inputRange: [0, 0.6],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    }),
    transform: [
      {
        translateY: mark.interpolate({
          inputRange: [0, 1],
          outputRange: [28, 0],
        }),
      },
      {
        scale: mark.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }),
      },
    ],
  };
  const wordmarkStyle = {
    opacity: wordmark,
    transform: [
      {
        translateY: wordmark.interpolate({
          inputRange: [0, 1],
          outputRange: [14, 0],
        }),
      },
    ],
  };

  return (
    <View style={[styles.hero, { height }]}>
      <Animated.Image
        source={images.loginSky}
        style={[imageFill, skyStyle]}
        resizeMode="cover"
      />
      <Animated.Image
        source={images.logoMark}
        style={[scaledFrame(MARK_FRAME, scale), markStyle]}
        resizeMode="contain"
        accessibilityLabel="Air Aviana"
      />
      <Animated.Image
        source={images.logoWordmark}
        style={[scaledFrame(WORDMARK_FRAME, scale), wordmarkStyle]}
        resizeMode="contain"
      />
      <View style={styles.fade} />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    overflow: 'hidden',
  },
  fade: {
    ...imageFill,
    backgroundImage:
      'linear-gradient(180deg, rgba(241, 239, 253, 0) 75%, #F1EFFD 100%)',
  },
});
