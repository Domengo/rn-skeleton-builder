// import React, { useMemo, useRef, useEffect } from "react";
// import { View, StyleSheet, PanResponder, Animated } from "react-native";

// type Props = {
//     value: number;
//     onChange: (v: number) => void;
//     min?: number;
//     max?: number;
//     step?: number;
//     width?: number;
//     trackHeight?: number;
//     thumbSize?: number;
//     activeTrackColor?: string;
//     inactiveTrackColor?: string;
// };

// export default function CustomSlider({
//     value,
//     onChange,
//     min = 0,
//     max = 100,
//     step = 1,
//     width = 240,
//     trackHeight = 6,
//     thumbSize = 20,
//     activeTrackColor = "#111827",
//     inactiveTrackColor = "#e5e7eb",
// }: Props) {
//     const clamped = (n: number) => Math.min(max, Math.max(min, n));
//     const range = max - min;
//     const trackWidth = width - thumbSize; // usable travel distance

//     const animatedValue = useRef(new Animated.Value(0)).current;

//     const panResponder = useRef(
//         PanResponder.create({
//             onStartShouldSetPanResponder: () => true,
//             onMoveShouldSetPanResponder: () => true,
//             onPanResponderGrant: (evt, gesture) => {
//                 const x = gesture.x0;
//                 const localX = Math.min(
//                     width - thumbSize / 2,
//                     Math.max(thumbSize / 2, x - (evt.target as any)?.x || 0),
//                 );
//                 const pct = (localX - thumbSize / 2) / trackWidth;
//                 const next = clamped(min + pct * range);
//                 onChange(Math.round(next / step) * step);
//             },
//             onPanResponderMove: (_, g) => {
//                 const dx = g.dx;
//                 animatedValue.extractOffset();
//                 animatedValue.setValue(dx);
//             },
//             onPanResponderRelease: () => {
//                 animatedValue.flattenOffset();
//                 animatedValue.stopAnimation((tx) => {
//                     const pct = Math.min(1, Math.max(0, tx / trackWidth));
//                     const next = clamped(min + pct * range);
//                     onChange(Math.round(next / step) * step);
//                 });
//             },
//         }),
//     ).current;

//     // sync external value -> position
//     useEffect(() => {
//         const pct = (clamped(value) - min) / range;
//         const tx = pct * trackWidth;
//         Animated.timing(animatedValue, {
//             toValue: tx,
//             duration: 0,
//             useNativeDriver: true,
//         }).start();
//     }, [value, min, range, trackWidth, animatedValue]);

//     const containerStyle = useMemo(
//         () => ({ width, height: Math.max(thumbSize, trackHeight) }),
//         [width, trackHeight, thumbSize],
//     );

//     return (
//         <View
//             style={[styles.container, containerStyle]}
//             {...panResponder.panHandlers}
//         >
//             {/* Inactive track */}
//             <View
//                 style={[
//                     styles.track,
//                     {
//                         width: trackWidth,
//                         height: trackHeight,
//                         backgroundColor: inactiveTrackColor,
//                         marginLeft: thumbSize / 2,
//                     },
//                 ]}
//             />

//             {/* Active track */}
//             <Animated.View
//                 style={[
//                     styles.track,
//                     {
//                         height: trackHeight,
//                         backgroundColor: activeTrackColor,
//                         marginLeft: thumbSize / 2,
//                         width: animatedValue.interpolate({
//                             inputRange: [0, trackWidth],
//                             outputRange: [0, trackWidth],
//                             extrapolate: "clamp",
//                         }),
//                     },
//                 ]}
//             />

//             {/* Thumb */}
//             <Animated.View
//                 style={[
//                     styles.thumb,
//                     {
//                         width: thumbSize,
//                         height: thumbSize,
//                         borderRadius: thumbSize / 2,
//                         transform: [{ translateX: animatedValue }],
//                     },
//                 ]}
//             />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         position: "relative",
//         justifyContent: "center",
//     },
//     track: {
//         position: "absolute",
//         borderRadius: 999,
//     },
//     thumb: {
//         position: "absolute",
//         backgroundColor: "#111827",
//     },
// });
import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  PanResponder,
  Animated,
  GestureResponderHandlers,
  LayoutChangeEvent,
} from 'react-native';

export type CustomSliderProps = {
  min?: number;
  max?: number;
  value: number;
  onChange: (v: number) => void;
  width?: number;
  trackHeight?: number;
  thumbSize?: number;
  activeTrackColor?: string;
  inactiveTrackColor?: string;
};

export const CustomSlider: React.FC<CustomSliderProps> = ({
  min = 0,
  max = 100,
  value,
  onChange,
  width = 260,
  trackHeight = 6,
  thumbSize = 20,
  activeTrackColor = '#111827',
  inactiveTrackColor = '#E5E7EB',
}) => {
  const trackWidth = width - thumbSize; // space the thumb can travel
  const x = useRef(new Animated.Value(0)).current;
  const layoutReady = useRef(false);

  const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
  const valueToX = (val: number) => ((val - min) / (max - min)) * trackWidth;
  const xToValue = (px: number) => min + (clamp(px, 0, trackWidth) / trackWidth) * (max - min);

  useEffect(() => {
    if (!layoutReady.current) return;
    Animated.timing(x, {
      toValue: valueToX(value),
      duration: 80,
      useNativeDriver: true,
    }).start();
  }, [value]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (_, gesture) => {
        layoutReady.current = true;
        const localX = clamp(gesture.x0 - gesture.moveX + gesture.dx, 0, trackWidth); // safe init
        x.setOffset(0);
        x.setValue(localX);
        onChange(Math.round(xToValue(localX)));
      },
      onPanResponderMove: (_, gesture) => {
        const nx = clamp(gesture.dx + valueToX(value), 0, trackWidth);
        x.setValue(nx);
        onChange(Math.round(xToValue(nx)));
      },
      onPanResponderRelease: () => {
        x.flattenOffset();
      },
      onPanResponderTerminationRequest: () => false,
    })
  ).current;

  const handleLayout = (_e: LayoutChangeEvent) => {
    layoutReady.current = true;
    x.setValue(valueToX(value));
  };

  const containerStyle = useMemo(
    () => [{ width, height: Math.max(trackHeight, thumbSize) + 8 }],
    [width, trackHeight, thumbSize]
  );

  return (
    <View style={containerStyle} onLayout={handleLayout} {...(panResponder as any).panHandlers}>
      {/* Tracks are centered; shift by thumbSize/2 so thumb center sits on track */}
      <View
        style={[
          styles.track,
          {
            width: trackWidth,
            height: trackHeight,
            backgroundColor: inactiveTrackColor,
            marginLeft: thumbSize / 2,
            top: (Math.max(trackHeight, thumbSize) - trackHeight) / 2,
            borderRadius: trackHeight / 2,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.track,
          {
            height: trackHeight,
            backgroundColor: activeTrackColor,
            marginLeft: thumbSize / 2,
            top: (Math.max(trackHeight, thumbSize) - trackHeight) / 2,
            borderRadius: trackHeight / 2,
            width: x.interpolate({
              inputRange: [0, trackWidth],
              outputRange: [0, trackWidth],
              extrapolate: 'clamp',
            }),
          },
        ]}
      />
      {/* Thumb */}
      <Animated.View
        style={[
          styles.thumb,
          {
            width: thumbSize,
            height: thumbSize,
            borderRadius: thumbSize / 2,
            transform: [{ translateX: x }],
            left: 0,
            top: (Math.max(trackHeight, thumbSize) - thumbSize) / 2,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    position: 'absolute',
  },
  thumb: {
    position: 'absolute',
    backgroundColor: '#111827',
  },
});
