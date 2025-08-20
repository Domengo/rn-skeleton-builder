// import React from 'react';
// import { View, StyleSheet, ViewStyle, Text } from 'react-native';

// export type SkeletonProps = {
//   width?: number | string;
//   height?: number | string;
//   radius?: number;
//   shimmer?: boolean;
//   style?: ViewStyle | ViewStyle[];
// };

// export const Skeleton = ({ width = '100%', height = 16, radius = 8, shimmer = true, style }: SkeletonProps) => {
//   return (
//     <View style={[styles.base, { width, height, borderRadius: radius }, shimmer && styles.shimmer, style]} />
//   );
// };

// export const SkeletonText = ({ lines = 3, gap = 8, width = '100%' }: { lines?: number; gap?: number; width?: number | string }) => (
//   <View>
//     {Array.from({ length: lines }).map((_, i) => (
//       <Skeleton key={i} height={14} width={i === lines - 1 ? (typeof width === 'number' ? width * 0.7 : '70%') : width} style={{ marginBottom: i === lines - 1 ? 0 : gap }} />
//     ))}
//   </View>
// );

// export const SkeletonCircle = ({ size = 48, style }: { size?: number; style?: ViewStyle | ViewStyle[] }) => (

import React from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';
import { usePulseShimmer } from '../../hooks/usePulseShimmer';

export type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  radius?: number;
  style?: ViewStyle;
  shimmer?: boolean;
  shimmerDuration?: number;
  bg?: string;
};

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 12,
  radius = 8,
  style,
  shimmer = true,
  shimmerDuration = 1200,
  bg = '#E5E7EB', // neutral-200-ish
}) => {
  const opacity = usePulseShimmer(shimmerDuration);

  const Base = (
    <View
      style={[
        styles.base,
        { 
          width: typeof width === 'number' ? width : width === 'auto' ? 'auto' : undefined,
          height: typeof height === 'number' ? height : height === 'auto' ? 'auto' : undefined,
          borderRadius: radius,
          backgroundColor: bg
        },
        style,
      ]}
    />
  );

  if (!shimmer) return Base;

  return (
    <Animated.View style={{ opacity }}>
      {Base}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
