import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, fonts, radius } from "../theme";

interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: Props) {
  const pct = Math.max(0, Math.min(1, current / total));
  return (
    <View style={styles.wrap}>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct * 100}%` }]} />
      </View>
      <Text style={styles.label}>
        {current} / {total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", gap: 12 },
  track: {
    flex: 1,
    height: 18,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.outline,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: colors.mint,
  },
  label: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.ink,
    minWidth: 54,
    textAlign: "right",
  },
});
