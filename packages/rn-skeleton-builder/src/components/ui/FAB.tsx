import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  onPress?: () => void;
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
};

export const FAB = ({ onPress, children, style }: Props) => (
  <Pressable onPress={onPress} style={[styles.root, style]}> {children} </Pressable>
);

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
});

export default FAB;