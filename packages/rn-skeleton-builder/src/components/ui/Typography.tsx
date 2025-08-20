import { Text as RNText, type TextProps, StyleSheet } from "react-native";

export const Text = ({ style, ...props }: TextProps) => (
	<RNText {...props} style={[styles.text, style]} />
);

const styles = StyleSheet.create({
	text: {
		color: "#1f2937",
	},
});

export default Text;
