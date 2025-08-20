import React, { PropsWithChildren } from 'react';
import { Pressable, Text, StyleSheet, ViewStyle } from 'react-native';

export const Button: React.FC<
  PropsWithChildren<{ onPress?: () => void; style?: ViewStyle; disabled?: boolean }>
> = ({ children, onPress, style, disabled }) => {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={styles.label}>{children}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 },
  label: { fontWeight: '600' },
});
