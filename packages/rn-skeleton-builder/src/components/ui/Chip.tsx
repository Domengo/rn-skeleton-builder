import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

export const Chip = ({ label, selected, onPress, style }: ChipProps) => (
  <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected, style]}>
    <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  selected: { backgroundColor: '#111827' },
  text: { color: '#111827' },
  textSelected: { color: '#fff' },
});

export default Chip;