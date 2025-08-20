import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle } from 'react-native';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  style?: ViewStyle | ViewStyle[];
};

export const Searchbar = ({ value, onChangeText, placeholder, style }: Props) => (
  <View style={[styles.root, style]}>
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
      placeholderTextColor="#9ca3af"
    />
  </View>
);

const styles = StyleSheet.create({
  root: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  input: { height: 36, color: '#111827' },
});

export default Searchbar;