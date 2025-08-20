import React from 'react';
import { Skeleton } from './Skeleton';

export type SkeletonButtonProps = {
  width?: number | string;
  height?: number;
  radius?: number;
};

export const SkeletonButton: React.FC<SkeletonButtonProps> = ({
  width = 120,
  height = 36,
  radius = 8,
}) => <Skeleton width={width} height={height} radius={radius} />;
