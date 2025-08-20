import React from 'react';
import { Skeleton } from './Skeleton';

export type SkeletonAvatarProps = {
  size?: number;
};

export const SkeletonAvatar: React.FC<SkeletonAvatarProps> = ({ size = 48 }) => {
  return <Skeleton width={size} height={size} radius={size / 2} />;
};
