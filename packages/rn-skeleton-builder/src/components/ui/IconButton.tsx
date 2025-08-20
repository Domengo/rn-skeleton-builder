import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';

export type IconButtonProps = {
  onPress?: () => void;
  children: React.ReactNode; // pass lucide-react-native icon here
  style?: ViewStyle | ViewStyle[];
};

export const IconButton = ({ onPress, children, style }: IconButtonProps) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.root, pressed && styles.pressed, style] }>
    {children}
  </Pressable>
);

const styles = StyleSheet.create({
  root: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9fafb',
  },
  pressed: { opacity: 0.8 },
});

export default IconButton;