// import type { PropsWithChildren } from 'react';
// import { View, StyleSheet, type ViewProps } from 'react-native';

// export const Card = ({ children, style, ...rest }: PropsWithChildren<ViewProps>) => (
//   <View {...rest} style={[styles.card, style]}> {children} </View>
// );

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#ffffff',
//     borderRadius: 12,
//     padding: 12,
//     shadowColor: '#000',
//     shadowOpacity: 0.06,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 3,
//   },
// });

// export default Card;
import React, { PropsWithChildren } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

export const Card: React.FC<PropsWithChildren<{ style?: ViewStyle }>> = ({ children, style }) => {
  return <View style={[styles.card, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
});
