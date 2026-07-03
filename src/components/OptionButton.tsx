import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { colors, fonts, radius } from "../theme";

interface Props {
  letter: "A" | "B";
  text: string;
  color: string;
  selected: boolean;
  onPress: () => void;
}

export default function OptionButton({ letter, text, color, selected, onPress }: Props) {
  const [pressed, setPressed] = useState(false);
  const lift = pressed ? 2 : 6;

  return (
    <View style={styles.wrap}>
      <View style={styles.shadow} pointerEvents="none" />
      <Pressable
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={[
          styles.face,
          {
            backgroundColor: selected ? color : colors.white,
            transform: [{ translateY: 6 - lift }],
          },
        ]}
      >
        <View style={[styles.badge, { backgroundColor: color }]}>
          <Text style={styles.badgeText}>{letter}</Text>
        </View>
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "relative", marginBottom: 16 },
  shadow: {
    position: "absolute",
    top: 6,
    left: 0,
    right: 0,
    bottom: -6,
    backgroundColor: colors.outline,
    borderRadius: radius.md,
  },
  face: {
    position: "relative",
    zIndex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.outline,
    padding: 14,
    gap: 14,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.outline,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: fonts.bodyBold,
    fontSize: 20,
    color: colors.ink,
  },
  text: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 21,
    color: colors.ink,
  },
});
