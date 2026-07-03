import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { colors, radius } from "../theme";

interface Props {
  children: React.ReactNode;
  color?: string;
  style?: ViewStyle;
  shadowOffset?: number;
}

export default function CartoonCard({
  children,
  color = colors.white,
  style,
  shadowOffset = 8,
}: Props) {
  return (
    <View style={styles.wrap}>
      <View
        pointerEvents="none"
        style={[
          styles.shadow,
          { top: shadowOffset, left: shadowOffset, bottom: -shadowOffset, right: -shadowOffset },
        ]}
      />
      <View style={[styles.face, { backgroundColor: color }, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "relative" },
  shadow: {
    position: "absolute",
    backgroundColor: colors.outline,
    borderRadius: radius.lg,
  },
  face: {
    position: "relative",
    zIndex: 1,
    borderRadius: radius.lg,
    borderWidth: 3,
    borderColor: colors.outline,
    padding: 20,
  },
});
