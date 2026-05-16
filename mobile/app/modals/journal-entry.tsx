import { AudioModule, RecordingPresets, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from "expo-audio";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

const prompts = [
  "What made today difficult?",
  "What is one thing you did well today?",
  "What support do you wish you had today?",
  "What do you need permission to feel?",
  "What did you survive today?",
];

export default function JournalEntryScreen() {
  const saveJournal = useAppStore((state) => state.saveJournal);
  const [content, setContent] = useState("");
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [recordingError, setRecordingError] = useState("");
  const [isPreparing, setIsPreparing] = useState(false);
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);

  useEffect(() => {
    let mounted = true;
    async function prepareAudio() {
      try {
        const permission = await AudioModule.requestRecordingPermissionsAsync();
        if (!mounted) return;
        if (!permission.granted) {
          setPermissionDenied(true);
          return;
        }
        await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
      } catch {
        if (mounted) setRecordingError("Voice journaling is not available on this device right now. Text journaling still works.");
      }
    }
    prepareAudio();
    return () => {
      mounted = false;
    };
  }, []);

  async function toggleRecording() {
    setRecordingError("");
    if (permissionDenied) {
      setRecordingError("Microphone permission is off. You can still save a private text entry.");
      return;
    }
    try {
      if (recorderState.isRecording) {
        await recorder.stop();
        return;
      }
      setIsPreparing(true);
      await recorder.prepareToRecordAsync();
      recorder.record();
    } catch {
      setRecordingError("Hera could not start recording just now. Text journaling is still available.");
    } finally {
      setIsPreparing(false);
    }
  }

  function saveText() {
    if (saveJournal(content)) router.back();
    else Alert.alert("One line is enough", "Write a few words before saving.");
  }

  function saveVoice() {
    const seconds = Math.round((recorderState.durationMillis ?? 0) / 1000);
    if (recorderState.isRecording) {
      Alert.alert("Stop recording first", "Stop the recording before saving your voice note.");
      return;
    }
    if (!seconds && !content.trim()) {
      Alert.alert("Record a little first", "Start a voice note or write a few words before saving.");
      return;
    }
    const text = content.trim() || `Voice journal note (${seconds}s). Local audio URI: ${recorder.uri ?? "not available"}`;
    if (saveJournal(text, "voice", seconds)) router.back();
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>Private journal</Text>
        <Text style={styles.title}>A place to leave the day</Text>
        <Text style={styles.body}>Only you can see this unless you choose to share. Voice uses Expo Audio where microphone permission is available.</Text>
      </Card>
      <View style={styles.chips}>{prompts.map((prompt) => <Chip key={prompt} label={prompt} onPress={() => setContent(`${prompt}\n\n`)} />)}</View>
      <TextInput placeholder="Write freely. One sentence is enough." value={content} onChangeText={setContent} multiline style={styles.textarea} />
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Voice-style note</Text>
        <Text style={styles.body}>{permissionDenied ? "Microphone permission is off. Text journaling still works." : recorderState.isRecording ? "Recording..." : "Tap start to record a short private note."}</Text>
        <Text style={styles.timer}>{Math.round((recorderState.durationMillis ?? 0) / 1000)}s</Text>
        {recordingError ? <Text style={styles.error}>{recordingError}</Text> : null}
        <View style={styles.row}>
          <Button label={isPreparing ? "Preparing..." : recorderState.isRecording ? "Stop" : "Start"} onPress={toggleRecording} disabled={isPreparing} style={{ flex: 1 }} />
          <Button label="Save voice note" variant="secondary" onPress={saveVoice} style={{ flex: 1 }} />
        </View>
      </Card>
      <Button label="Save private entry" full onPress={saveText} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  row: { flexDirection: "row", gap: spacing.sm },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  error: { ...typography.small, color: colors.danger, textAlign: "center" },
  textarea: { minHeight: 170, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, padding: spacing.md, color: colors.cocoa, textAlignVertical: "top" },
  timer: { fontFamily: "Georgia", fontSize: 38, color: colors.cocoa, textAlign: "center" },
});
