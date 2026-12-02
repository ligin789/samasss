import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing } from 'react-native';

/** Progress values (0 → 1) for the staged login entrance: sky, logo mark, wordmark, card. */
export function useLoginEntrance() {
  const sky = useRef(new Animated.Value(0)).current;
  const mark = useRef(new Animated.Value(0)).current;
  const wordmark = useRef(new Animated.Value(0)).current;
  const card = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const values = [sky, mark, wordmark, card];
    let animation: Animated.CompositeAnimation | undefined;
    let isMounted = true;

    AccessibilityInfo.isReduceMotionEnabled().then(reduceMotion => {
      if (!isMounted) {
        return;
      }
      if (reduceMotion) {
        values.forEach(value => value.setValue(1));
        return;
      }
      const ease = Easing.out(Easing.cubic);
      animation = Animated.parallel([
        Animated.timing(sky, {
          toValue: 1,
          duration: 1400,
          easing: ease,
          useNativeDriver: true,
        }),
        Animated.stagger(280, [
          Animated.spring(mark, {
            toValue: 1,
            friction: 6,
            tension: 50,
            useNativeDriver: true,
          }),
          Animated.timing(wordmark, {
            toValue: 1,
            duration: 550,
            easing: ease,
            useNativeDriver: true,
          }),
          Animated.timing(card, {
            toValue: 1,
            duration: 600,
            easing: ease,
            useNativeDriver: true,
          }),
        ]),
      ]);
      animation.start();
    });

    return () => {
      isMounted = false;
      animation?.stop();
    };
  }, [sky, mark, wordmark, card]);

  return { sky, mark, wordmark, card };
}
