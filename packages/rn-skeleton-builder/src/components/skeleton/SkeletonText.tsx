import React from 'react';
import { View } from 'react-native';
import { Skeleton } from './Skeleton';

export type SkeletonTextProps = {
  lines?: number;
  lineHeight?: number;
  gap?: number;
  width?: number | string;
  lastLineWidth?: number | string;
  radius?: number;
};

export const SkeletonText: React.FC<SkeletonTextProps> = ({
  lines = 3,
  lineHeight = 12,
  gap = 8,
  width = '100%',
  lastLineWidth = '60%',
  radius = 6,
}) => {
  const items = Array.from({ length: lines });
  return (
    <View>
      {items.map((_, i) => (
        <Skeleton
          key={i}
          height={lineHeight}
          radius={radius}
          width={i === lines - 1 ? lastLineWidth : width}
          style={{ marginBottom: i === lines - 1 ? 0 : gap }}
        />
      ))}
    </View>
  );
};
