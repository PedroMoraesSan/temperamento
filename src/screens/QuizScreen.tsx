import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { colors, fonts } from "../theme";
import { questions, totalQuestions } from "../data/questions";
import { Answers, Answer } from "../logic/calculate";
import ProgressBar from "../components/ProgressBar";
import CartoonCard from "../components/CartoonCard";
import OptionButton from "../components/OptionButton";

interface Props {
  name: string;
  onFinish: (answers: Answers) => void;
  onExit: () => void;
}

export default function QuizScreen({ name, onFinish, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const q = questions[index];
  const current = answers[q.id];

  const select = (choice: Answer) => {
    const next = { ...answers, [q.id]: choice };
    setAnswers(next);
    setTimeout(() => {
      if (index < totalQuestions - 1) {
        setIndex(index + 1);
      } else {
        onFinish(next);
      }
    }, 180);
  };

  const goBack = () => {
    if (index === 0) onExit();
    else setIndex(index - 1);
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={goBack} hitSlop={12}>
            <Text style={styles.back}>‹ voltar</Text>
          </Pressable>
          <Text style={styles.block}>
            Bloco {q.block} {q.block === 1 ? "🌡️" : "💧"}
          </Text>
        </View>

        <ProgressBar current={index + (current ? 1 : 0)} total={totalQuestions} />

        <CartoonCard color={colors.white} style={styles.qCard}>
          <Text style={styles.qNumber}>Pergunta {q.id}</Text>
          <Text style={styles.qHint}>O que combina mais com você?</Text>
        </CartoonCard>

        <OptionButton
          letter="A"
          text={q.a}
          color={colors.optionA}
          selected={current === "A"}
          onPress={() => select("A")}
        />
        <OptionButton
          letter="B"
          text={q.b}
          color={colors.optionB}
          selected={current === "B"}
          onPress={() => select("B")}
        />

        <Text style={styles.footer}>Vai no instinto, {name.split(" ")[0]}! 💛</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: {
    padding: 24,
    paddingBottom: 60,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  back: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.inkSoft },
  block: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
  qCard: { marginTop: 20, marginBottom: 24, alignItems: "center" },
  qNumber: { fontFamily: fonts.hand, fontSize: 40, color: colors.ink },
  qHint: { fontFamily: fonts.body, fontSize: 16, color: colors.inkSoft, marginTop: 2 },
  footer: {
    fontFamily: fonts.hand,
    fontSize: 26,
    color: colors.inkSoft,
    textAlign: "center",
    marginTop: 12,
  },
});
