import Slider from "@react-native-community/slider";
import * as LocalAuthentication from "expo-local-authentication";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { HeraHeader } from "@/components/HeraHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { SafetyBanner } from "@/components/ui/SafetyBanner";
import { Screen } from "@/components/ui/Screen";
import { epdsQuestions, moodOptions, moodTags } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

const groundingSteps = [
  "Name 5 things you can see.",
  "Name 4 things you can feel.",
  "Name 3 things you can hear.",
  "Name 2 things you can smell or remember.",
  "Say 1 kind sentence to yourself.",
];

export default function CareScreen() {
  const state = useAppStore();
  const mood = moodOptions[Math.round(state.moodValue)] ?? moodOptions[5];
  const [breathing, setBreathing] = useState(false);
  const [seconds, setSeconds] = useState(120);
  const [grounding, setGrounding] = useState(0);
  const [thought, setThought] = useState("");
  const [friend, setFriend] = useState("");

  useEffect(() => {
    if (!breathing) return;
    const interval = setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(interval);
  }, [breathing]);

  useEffect(() => {
    if (seconds === 0) setBreathing(false);
  }, [seconds]);

  const insight = useMemo(() => {
    if (!state.moodCheckins.length) return "Your first check-in will start a soft trend view. No pressure to be consistent.";
    const recent = state.moodCheckins.slice(-5);
    const avg = recent.reduce((sum, item) => sum + item.value, 0) / recent.length;
    if (avg <= 3) return "You have logged more heavy moments recently. Extra support may feel helpful tonight.";
    if (avg <= 5) return "Your recent check-ins look mixed. A short grounding exercise could help you notice what you need.";
    return "You have had some steadier moments. Saving what helped can make future hard days easier.";
  }, [state.moodCheckins]);

  async function openJournal() {
    if (state.privacy.journalLock) {
      const result = await LocalAuthentication.authenticateAsync({ promptMessage: "Unlock your Hera journal" });
      if (!result.success) return;
    }
    router.push("/modals/journal-entry");
  }

  function saveReframe() {
    const copy = `I am having the thought that "${thought || "I am failing"}." A softer truth could be: ${friend || "I am overwhelmed, not broken."} I can need support and still be a loving mother.`;
    state.saveJournal(copy, "cbt");
    Alert.alert("Saved privately", "Your softer reflection was saved to your journal.");
  }

  function toggleBreathing() {
    if (breathing) {
      setBreathing(false);
      return;
    }
    if (seconds === 0) setSeconds(120);
    setBreathing(true);
  }

  const epdsIndex = state.epds.current;
  const epdsQuestion = epdsQuestions[epdsIndex];

  return (
    <Screen>
      <HeraHeader subtitle="Your private care space" />
      {state.safetyEscalation ? <SafetyBanner body={state.safetyEscalation} /> : null}

      <Card variant="hero" style={styles.hero}>
        <Text style={styles.kicker}>✦ Today in Care</Text>
        <Text style={styles.title}>How is your heart today, {state.profile.name}?</Text>
        <Text style={styles.body}>You can check in privately. Nothing is shared unless you choose to share it.</Text>
      </Card>

      <Card style={[styles.moodCard, { backgroundColor: mood.colors[1] }]}>
        <Text style={styles.kicker}>Daily mood check-in</Text>
        <View style={styles.moodRow}>
          <Text style={styles.emoji}>{mood.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.moodName}>{mood.label}</Text>
            <Text style={styles.body}>{mood.tone}</Text>
          </View>
        </View>
        <Slider
          minimumValue={0}
          maximumValue={8}
          step={1}
          value={state.moodValue}
          onValueChange={state.setMoodValue}
          minimumTrackTintColor={colors.rose400}
          maximumTrackTintColor={colors.lavender}
          thumbTintColor={colors.rose500}
        />
        <View style={styles.chips}>{moodTags.map((tag) => <Chip key={tag} label={tag} selected={state.selectedMoodTags.includes(tag)} onPress={() => state.toggleMoodTag(tag)} />)}</View>
        <View style={styles.row}>
          <Button label="Save check-in" onPress={state.saveMood} style={{ flex: 1 }} />
          <Button label="2-min reset" variant="secondary" onPress={toggleBreathing} style={{ flex: 1 }} />
        </View>
      </Card>

      <Card variant="notice">
        <Text style={styles.kicker}>Your week in feelings</Text>
        <Text style={styles.body}>{insight}</Text>
        <View style={styles.historyRow}>
          {state.moodCheckins.slice(-7).map((item) => (
            <View key={item.id} style={styles.historyDot}>
              <Text>{item.emoji}</Text>
              <Text style={styles.small}>{item.label}</Text>
            </View>
          ))}
        </View>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.kicker}>EPDS-style screening</Text>
        <Text style={styles.sectionTitle}>A gentle wellbeing check</Text>
        <Text style={styles.body}>Placeholder screening wording only. Production must use approved/licensed official EPDS wording. This is not a diagnosis.</Text>
        {state.epds.completed ? (
          <>
            <Text style={styles.result}>{state.epds.score}/30 · {state.epds.band}</Text>
            <Button label="Retake screening" variant="secondary" onPress={state.resetEpds} />
          </>
        ) : (
          <>
            <Text style={styles.question}>{epdsQuestion.text}</Text>
            <View style={styles.stack}>
              {epdsQuestion.options.map((option, score) => (
                <Pressable key={option} style={styles.option} onPress={() => state.answerEpds(epdsIndex, score, epdsQuestion.safety)}>
                  <Text style={styles.optionText}>{option}</Text>
                  <Text style={styles.small}>Score {score}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}
      </Card>

      <SectionHeader title="Gentle tools" subtitle="Small exercises for hard moments." />
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Breathe with me</Text>
        <Text style={styles.timer}>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</Text>
        <View style={styles.row}>
          <Button label={breathing ? "Pause" : "Start"} onPress={toggleBreathing} style={{ flex: 1 }} />
          <Button label="Reset" variant="ghost" onPress={() => { setBreathing(false); setSeconds(120); }} style={{ flex: 1 }} />
        </View>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Grounding</Text>
        <Text style={styles.body}>{groundingSteps[grounding]}</Text>
        <View style={styles.row}>
          <Button label="Back" variant="secondary" disabled={grounding === 0} onPress={() => setGrounding(Math.max(0, grounding - 1))} style={{ flex: 1 }} />
          <Button label={grounding === groundingSteps.length - 1 ? "Finish" : "Next"} onPress={() => setGrounding(grounding === groundingSteps.length - 1 ? 0 : grounding + 1)} style={{ flex: 1 }} />
        </View>
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Private journal</Text>
        <Text style={styles.body}>{state.journalEntries.length ? `${state.journalEntries.length} private entries saved on this device.` : "Text or voice-style reflections, private by default."}</Text>
        <Button label="Open journal" variant="secondary" onPress={openJournal} />
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Soften a thought</Text>
        <TextInput placeholder="What thought feels heaviest?" value={thought} onChangeText={setThought} style={styles.input} multiline />
        <TextInput placeholder="What would you say to another mother?" value={friend} onChangeText={setFriend} style={styles.input} multiline />
        <Button label="Generate and save reflection" onPress={saveReframe} />
      </Card>

      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Sleep support</Text>
        <Text style={styles.body}>If sleep is not possible, horizontal rest still counts: eyes closed, one hand on chest, no productivity.</Text>
        <Button label="Show helplines" variant="secondary" onPress={() => router.push("/modals/immediate-support")} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  moodCard: { gap: spacing.md },
  moodRow: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  emoji: { fontSize: 34, width: 62, height: 62, textAlign: "center", lineHeight: 62, backgroundColor: colors.white, borderRadius: 22 },
  moodName: { ...typography.h2, color: colors.cocoa },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  row: { flexDirection: "row", gap: spacing.sm },
  stack: { gap: spacing.sm },
  historyRow: { flexDirection: "row", gap: spacing.xs, flexWrap: "wrap" },
  historyDot: { alignItems: "center", padding: spacing.xs, borderRadius: spacing.radiusMd, backgroundColor: colors.white, minWidth: 54 },
  small: { ...typography.small, color: colors.mauve },
  result: { ...typography.h2, color: colors.rose700 },
  question: { ...typography.h3, color: colors.cocoa },
  option: { padding: spacing.md, borderRadius: spacing.radiusLg, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line },
  optionText: { ...typography.body, color: colors.cocoa, fontWeight: "800" },
  timer: { fontFamily: "Georgia", fontSize: 42, color: colors.cocoa, textAlign: "center" },
  input: { minHeight: 78, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, padding: spacing.md, color: colors.cocoa, textAlignVertical: "top" },
});
