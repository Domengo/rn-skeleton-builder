import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
  return (
    <View style={styles.box}>
      <Text style={styles.code}>{code}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#0B1220',
    borderRadius: 8,
    padding: 12,
    maxHeight: 520,
  },
  code: {
    color: '#D1D5DB',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace',
    fontSize: 12,
  },
});
