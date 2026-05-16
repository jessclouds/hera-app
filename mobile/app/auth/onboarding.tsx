import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { HeraLogo } from "@/components/branding/HeraLogo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { colors, spacing, typography } from "@/theme";
import { useAppStore } from "@/store/useAppStore";
import { MotherhoodStage, NotificationSettings, PrivacySettings, SupportRole } from "@/types";

const stages: MotherhoodStage[] = ["Pregnant", "0-3 months postpartum", "3-6 months postpartum", "6-12 months postpartum", "1-3 years postpartum", "Toddler stage", "Preschool stage", "Supporting a mother"];
const feelings = ["Beautiful but hard", "Lonely", "Exhausting", "Overwhelming", "Numb", "Anxious", "Sad", "Angry", "Disconnected", "Hopeful", "I do not know"];
const supports = ["Private tools", "Talk to mothers", "Find a mentor", "Nearby mum friends", "Calming exercises", "Understand PPD", "Sleep and burnout support"];
const roles: { label: string; value: SupportRole }[] = [
  { label: "Looking for support", value: "mentee" },
  { label: "Become a mentor", value: "mentor" },
  { label: "Both", value: "both" },
  { label: "Not right now", value: "later" },
];

export default function OnboardingScreen() {
  const existingProfile = useAppStore((state) => state.profile);
  const existingPrivacy = useAppStore((state) => state.privacy);
  const existingNotifications = useAppStore((state) => state.notifications);
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);
  const [step, setStep] = useState(0);
  const [name, setName] = useState(existingProfile.name);
  const [anonymousName, setAnonymousName] = useState(existingProfile.anonymousName);
  const [babyAge, setBabyAge] = useState(existingProfile.babyAge);
  const [stage, setStage] = useState<MotherhoodStage>(existingProfile.motherhoodStage);
  const [selectedFeelings, setSelectedFeelings] = useState<string[]>([]);
  const [supportNeeds, setSupportNeeds] = useState<string[]>(existingProfile.supportNeeds);
  const [role, setRole] = useState<SupportRole>(existingProfile.role);
  const [privacy, setPrivacy] = useState<PrivacySettings>(existingPrivacy);
  const [notifications, setNotifications] = useState<NotificationSettings>(existingNotifications);

  function toggleList(value: string, values: string[], setter: (next: string[]) => void) {
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  }

  function finish() {
    completeOnboarding({ name, anonymousName, babyAge, motherhoodStage: stage, supportNeeds, role }, privacy, notifications);
    router.replace("/(tabs)/care");
  }

  return (
    <Screen scroll={false}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <HeraLogo size={82} />
        <Card variant="hero" style={styles.hero}>
          <Text style={styles.kicker}>Step {step + 1} of 7</Text>
          <Text style={styles.title}>{["Welcome to Hera", "Where are you in motherhood?", "What has it felt like?", "What support feels best?", "Mentor or mentee?", "Privacy and safety", "Gentle notifications"][step]}</Text>
          <Text style={styles.body}>Private by default. Softly social only when you choose.</Text>
        </Card>

        {step === 0 ? (
          <View style={styles.stack}>
            <TextInput placeholder="Display name" value={name} onChangeText={setName} style={styles.input} />
            <TextInput placeholder="Anonymous name" value={anonymousName} onChangeText={setAnonymousName} style={styles.input} />
            <TextInput placeholder="Baby age, e.g. 5 months" value={babyAge} onChangeText={setBabyAge} style={styles.input} />
            <Button label="I need support now" variant="danger" full onPress={() => router.push("/modals/immediate-support")} />
          </View>
        ) : null}

        {step === 1 ? <View style={styles.chips}>{stages.map((item) => <Chip key={item} label={item} selected={stage === item} onPress={() => setStage(item)} />)}</View> : null}
        {step === 2 ? <View style={styles.chips}>{feelings.map((item) => <Chip key={item} label={item} selected={selectedFeelings.includes(item)} onPress={() => toggleList(item, selectedFeelings, setSelectedFeelings)} />)}</View> : null}
        {step === 3 ? <View style={styles.chips}>{supports.map((item) => <Chip key={item} label={item} selected={supportNeeds.includes(item)} onPress={() => toggleList(item, supportNeeds, setSupportNeeds)} />)}</View> : null}
        {step === 4 ? <View style={styles.chips}>{roles.map((item) => <Chip key={item.value} label={item.label} selected={role === item.value} onPress={() => setRole(item.value)} />)}</View> : null}
        {step === 5 ? (
          <View style={styles.stack}>
            <Toggle label="Anonymous mode" value={privacy.anonymousMode} onValueChange={(value) => setPrivacy({ ...privacy, anonymousMode: value })} />
            <Toggle label="Hide exact location" value={privacy.hideExactLocation} onValueChange={(value) => setPrivacy({ ...privacy, hideExactLocation: value })} />
            <Toggle label="Lock private journal" value={privacy.journalLock} onValueChange={(value) => setPrivacy({ ...privacy, journalLock: value })} />
            <Toggle label="AI personalization" value={privacy.aiPersonalization} onValueChange={(value) => setPrivacy({ ...privacy, aiPersonalization: value })} />
            <Toggle label="Opt-in safety monitoring" value={privacy.safetyMonitoring} onValueChange={(value) => setPrivacy({ ...privacy, safetyMonitoring: value })} />
            <Text style={styles.body}>Location is approximate by design. Exact home location is never shown in nearby matching.</Text>
          </View>
        ) : null}
        {step === 6 ? (
          <View style={styles.stack}>
            <Toggle label="Mood check-in reminder" value={notifications.mood} onValueChange={(value) => setNotifications({ ...notifications, mood: value })} />
            <Toggle label="Journal reminder" value={notifications.journal} onValueChange={(value) => setNotifications({ ...notifications, journal: value })} />
            <Toggle label="Mentor check-in" value={notifications.mentor} onValueChange={(value) => setNotifications({ ...notifications, mentor: value })} />
            <Toggle label="Event reminder" value={notifications.events} onValueChange={(value) => setNotifications({ ...notifications, events: value })} />
          </View>
        ) : null}

        <View style={styles.row}>
          <Button label="Back" variant="secondary" onPress={() => setStep(Math.max(0, step - 1))} disabled={step === 0} style={{ flex: 1 }} />
          <Button label={step === 6 ? "Enter Hera" : "Continue"} onPress={() => (step === 6 ? finish() : setStep(step + 1))} style={{ flex: 1 }} />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Toggle({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.toggle}>
      <Text style={styles.toggleText}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ true: colors.rose300, false: colors.line }} thumbColor={value ? colors.rose500 : colors.cream} />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { gap: spacing.md, paddingBottom: spacing.xxl },
  hero: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  stack: { gap: spacing.sm },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  input: { minHeight: 52, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, paddingHorizontal: spacing.md, color: colors.cocoa },
  row: { flexDirection: "row", gap: spacing.sm },
  toggle: { minHeight: 58, borderRadius: spacing.radiusLg, backgroundColor: colors.white, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  toggleText: { ...typography.body, color: colors.cocoa, fontWeight: "700" },
});
