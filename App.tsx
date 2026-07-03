import React, { useState } from "react";
import { View, StyleSheet, ActivityIndicator, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import {
  useFonts as useCaveat,
  Caveat_400Regular,
  Caveat_700Bold,
} from "@expo-google-fonts/caveat";
import {
  useFonts as useNunito,
  Nunito_600SemiBold,
  Nunito_800ExtraBold,
} from "@expo-google-fonts/nunito";

import { colors } from "./src/theme";
import { Answers, Result, calculateResult } from "./src/logic/calculate";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import QuizScreen from "./src/screens/QuizScreen";
import ResultScreen from "./src/screens/ResultScreen";

type Stage = "welcome" | "quiz" | "result";

export default function App() {
  const [caveatLoaded] = useCaveat({ Caveat_400Regular, Caveat_700Bold });
  const [nunitoLoaded] = useNunito({ Nunito_600SemiBold, Nunito_800ExtraBold });

  const [stage, setStage] = useState<Stage>("welcome");
  const [name, setName] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const fontsReady = caveatLoaded && nunitoLoaded;

  const start = (userName: string) => {
    setName(userName);
    setStage("quiz");
  };

  const finish = (answers: Answers) => {
    setResult(calculateResult(answers));
    setStage("result");
  };

  const restart = () => {
    setResult(null);
    setName("");
    setStage("welcome");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.root}>
        {!fontsReady ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color={colors.coral} />
          </View>
        ) : stage === "welcome" ? (
          <WelcomeScreen onStart={start} />
        ) : stage === "quiz" ? (
          <QuizScreen name={name} onFinish={finish} onExit={restart} />
        ) : result ? (
          <ResultScreen name={name} result={result} onRestart={restart} />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  root: { flex: 1, backgroundColor: colors.bg },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
});
