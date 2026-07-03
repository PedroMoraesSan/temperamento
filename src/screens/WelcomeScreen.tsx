import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import { colors, fonts, radius } from "../theme";
import CartoonCard from "../components/CartoonCard";
import CartoonButton from "../components/CartoonButton";

interface Props {
  onStart: (name: string) => void;
}

const instructions = [
  "Responda pelo seu instinto — como você agiria pela sua natureza.",
  "Em cada pergunta, escolha o que parecer mais natural pra você.",
  "São 33 perguntas rápidas, com opção A ou B. Sem certo ou errado!",
];

export default function WelcomeScreen({ onStart }: Props) {
  const [name, setName] = useState("");
  const canStart = name.trim().length >= 2;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.emoji}>🧭</Text>
      <Text style={styles.title}>Saiba seu Temperamento</Text>
      <Text style={styles.subtitle}>
        Um testinho leve e divertido pra descobrir o seu jeitinho de ser
      </Text>

      <CartoonCard color={colors.bgAlt} style={styles.card}>
        {instructions.map((line, i) => (
          <View key={i} style={styles.line}>
            <Text style={styles.dot}>{["🌟", "🎯", "✨"][i]}</Text>
            <Text style={styles.lineText}>{line}</Text>
          </View>
        ))}
      </CartoonCard>

      <Text style={styles.label}>Como podemos te chamar?</Text>
      <View style={styles.inputWrap}>
        <View style={styles.inputShadow} pointerEvents="none" />
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Seu nome..."
          placeholderTextColor={colors.inkSoft}
          style={styles.input}
          maxLength={30}
          autoComplete="name"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={() => canStart && onStart(name.trim())}
        />
      </View>

      <CartoonButton
        label="Bora começar! 🚀"
        color={colors.sun}
        onPress={() => onStart(name.trim())}
        disabled={!canStart}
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
  emoji: { fontSize: 56, textAlign: "center" },
  title: {
    fontFamily: fonts.hand,
    fontSize: 52,
    color: colors.ink,
    textAlign: "center",
    lineHeight: 54,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 17,
    color: colors.inkSoft,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 28,
  },
  card: { marginBottom: 28, gap: 14 },
  line: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  dot: { fontSize: 22 },
  lineText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 22,
    color: colors.ink,
  },
  label: {
    fontFamily: fonts.hand,
    fontSize: 30,
    color: colors.ink,
    marginBottom: 10,
  },
  inputWrap: { position: "relative", marginBottom: 28 },
  inputShadow: {
    position: "absolute",
    top: 6,
    left: 0,
    right: 0,
    bottom: -6,
    backgroundColor: colors.outline,
    borderRadius: radius.md,
  },
  input: {
    position: "relative",
    zIndex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 3,
    borderColor: colors.outline,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontFamily: fonts.body,
    fontSize: 18,
    color: colors.ink,
  },
  btn: { alignSelf: "center" },
});
