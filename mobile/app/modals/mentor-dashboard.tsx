import { router } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function MentorDashboardScreen() {
  const mentorApplied = useAppStore((state) => state.mentorApplied);
  const mentorDashboardStatus = useAppStore((state) => state.mentorDashboardStatus);
  const submitMentorApplication = useAppStore((state) => state.submitMentorApplication);
  const acceptMentee = useAppStore((state) => state.acceptMentee);
  const declineMentee = useAppStore((state) => state.declineMentee);
  const reportTarget = useAppStore((state) => state.reportTarget);

  function accept() {
    acceptMentee();
    Alert.alert("Mentee accepted", "This request is now marked accepted. A live Hera deployment should open a moderated introduction.");
  }

  function decline() {
    declineMentee();
    Alert.alert("Request declined", "The request was declined gently in demo mode.");
  }

  function report() {
    reportTarget("mentor-dashboard-request", "mentor", "Mentor dashboard safety concern");
    Alert.alert("Report received", "This concern is saved to the protected moderation queue in demo mode.");
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Mentor dashboard</Text>
        <Text style={styles.title}>Support with clear boundaries</Text>
        <Text style={styles.body}>Mentors share lived experience and encouragement. They are not therapists unless professionally verified.</Text>
      </Card>

      <Card style={styles.stack}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Safety readiness</Text>
            <Text style={styles.body}>Complete mentor safety training before accepting any mentee request.</Text>
          </View>
          <Chip label={mentorApplied ? "Ready" : "Training needed"} selected={mentorApplied} />
        </View>
        <Button
          label={mentorApplied ? "Safety training complete" : "Mark safety training complete"}
          variant={mentorApplied ? "ghost" : "secondary"}
          onPress={submitMentorApplication}
        />
      </Card>

      <Card style={styles.stack}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Mentee request</Text>
            <Text style={styles.small}>New mother nearby · wants gentle weekly check-ins</Text>
          </View>
          <Chip label={mentorDashboardStatus} selected={mentorDashboardStatus === "accepted"} />
        </View>
        <Text style={styles.body}>“I would love a mentor who understands anxiety, loneliness, and not feeling like myself yet.”</Text>
        <View style={styles.row}>
          <Button label="Accept" onPress={accept} disabled={!mentorApplied || mentorDashboardStatus === "accepted"} style={{ flex: 1 }} />
          <Button label="Decline" variant="secondary" onPress={decline} disabled={!mentorApplied || mentorDashboardStatus === "declined"} style={{ flex: 1 }} />
        </View>
        <Button label="Report or safety concern" variant="ghost" onPress={report} />
      </Card>

      <Button label="Done" variant="secondary" full onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  small: { ...typography.small, color: colors.mauve },
  row: { flexDirection: "row", gap: spacing.sm },
  rowBetween: { flexDirection: "row", gap: spacing.md, alignItems: "center", justifyContent: "space-between" },
});
