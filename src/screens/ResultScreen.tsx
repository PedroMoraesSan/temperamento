import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { colors, fonts } from "../theme";
import { Result } from "../logic/calculate";
import { temperaments, finalMessage } from "../data/temperaments";
import CartoonCard from "../components/CartoonCard";
import CartoonButton from "../components/CartoonButton";

interface Props {
  name: string;
  result: Result;
  onRestart: () => void;
}

export default function ResultScreen({ name, result, onRestart }: Props) {
  const t = temperaments[result.key];
  const firstName = name.split(" ")[0];

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.intro}>{firstName}, seu temperamento é...</Text>

      <CartoonCard color={t.color} shadowOffset={10} style={styles.hero}>
        <Text style={styles.heroEmoji}>{t.emoji}</Text>
        <Text style={styles.heroName}>{t.name}</Text>
        <Text style={styles.heroTag}>{t.tagline}</Text>
      </CartoonCard>

      <CartoonCard color={colors.white} style={styles.section}>
        <Text style={styles.sectionTitle}>💪 Seus pontos fortes</Text>
        {t.strengths.map((s, i) => (
          <Text key={i} style={styles.item}>
            • {s}
          </Text>
        ))}
      </CartoonCard>

      <CartoonCard color={colors.white} style={styles.section}>
        <Text style={styles.sectionTitle}>🌱 Pontos de atenção</Text>
        {t.weaknesses.map((s, i) => (
          <Text key={i} style={styles.item}>
            • {s}
          </Text>
        ))}
      </CartoonCard>

      <CartoonCard color={colors.bgAlt} style={styles.msgCard}>
        <Text style={styles.msg}>{finalMessage}</Text>
      </CartoonCard>

      <CartoonButton
        label="Fazer de novo 🔄"
        color={colors.mint}
        onPress={onRestart}
        style={styles.btn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 40,
    paddingBottom: 60,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  intro: {
    fontFamily: fonts.hand,
    fontSize: 34,
    color: colors.inkSoft,
    textAlign: "center",
    marginBottom: 16,
  },
  hero: { alignItems: "center", marginBottom: 28, paddingVertical: 28 },
  heroEmoji: { fontSize: 64 },
  heroName: { fontFamily: fonts.hand, fontSize: 64, color: colors.ink, lineHeight: 66 },
  heroTag: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: colors.ink,
    textAlign: "center",
    marginTop: 4,
  },
  section: { marginBottom: 20 },
  sectionTitle: {
    fontFamily: fonts.hand,
    fontSize: 32,
    color: colors.ink,
    marginBottom: 10,
  },
  item: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.ink,
  },
  msgCard: { marginBottom: 28 },
  msg: {
    fontFamily: fonts.hand,
    fontSize: 30,
    lineHeight: 34,
    color: colors.ink,
    textAlign: "center",
  },
  btn: { alignSelf: "center" },
});
