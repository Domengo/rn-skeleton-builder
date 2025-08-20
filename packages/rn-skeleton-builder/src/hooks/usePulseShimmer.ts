import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

if (typeof (globalThis as any).global === 'undefined') {
  (window as any).global = globalThis;
}


export function usePulseShimmer(duration = 1200, min = 0.6, max = 1) {
  const opacity = useRef(new Animated.Value(min)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: max,
          duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: min,
          duration,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [duration, max, min, opacity]);

  return opacity;
}
