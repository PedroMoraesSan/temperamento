import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet, ViewStyle } from "react-native";
import { colors, fonts, radius } from "../theme";

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export default function CartoonButton({
  label,
  onPress,
  color = colors.coral,
  textColor = colors.ink,
  disabled = false,
  style,
}: Props) {
  const [pressed, setPressed] = useState(false);
  const offset = disabled ? 0 : pressed ? 0 : 6;

  return (
    <View style={[{ opacity: disabled ? 0.5 : 1 }, style]}>
      <View style={styles.shadow} pointerEvents="none" />
      <Pressable
        onPress={onPress}
        onPressIn={() => !disabled && setPressed(true)}
        onPressOut={() => setPressed(false)}
        disabled={disabled}
        style={[
          styles.face,
          { backgroundColor: color, transform: [{ translateY: 6 - offset }] },
        ]}
      >
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    position: "absolute",
    top: 6,
    left: 0,
    right: 0,
    bottom: -6,
    backgroundColor: colors.outline,
    borderRadius: radius.pill,
  },
  face: {
    position: "relative",
    zIndex: 1,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.outline,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 20,
    letterSpacing: 0.3,
  },
});
