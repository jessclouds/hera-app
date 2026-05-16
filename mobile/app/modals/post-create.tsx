import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Switch, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { communityCategories } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";

export default function PostCreateScreen() {
  const params = useLocalSearchParams<{ safeRoom?: string }>();
  const safeRoom = params.safeRoom === "true";
  const createPost = useAppStore((state) => state.createPost);
  const saveJournal = useAppStore((state) => state.saveJournal);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState(safeRoom ? "PPD support" : "Sleep deprivation");
  const [need, setNeed] = useState("I just need to be heard");
  const [anonymous, setAnonymous] = useState(true);
  const [warning, setWarning] = useState(false);

  function submit() {
    if (!title.trim() || !body.trim()) {
      Alert.alert("Add a little more", "A title and a few words help mothers support you well.");
      return;
    }
    const result = createPost({ title, body, category, need, anonymous, warning });
    if (result === "safety") {
      router.replace("/modals/immediate-support");
      return;
    }
    router.back();
  }

  return (
    <Screen>
      <Card variant="hero" style={styles.stack}>
        <Text style={styles.kicker}>{safeRoom ? "The Soft Room" : "Create post"}</Text>
        <Text style={styles.title}>Choose what kind of support you want</Text>
        <Text style={styles.body}>Replies meet you better when mothers know whether you want comfort, advice, or company.</Text>
      </Card>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder="Your post" value={body} onChangeText={setBody} multiline style={[styles.input, styles.textarea]} />
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>Category</Text>
        <View style={styles.chips}>{communityCategories.filter((item) => item !== "All").map((item) => <Button key={item} label={item} variant={category === item ? "primary" : "ghost"} onPress={() => setCategory(item)} />)}</View>
      </Card>
      <Card style={styles.stack}>
        <Text style={styles.sectionTitle}>What do you need?</Text>
        {["I just need to be heard", "I want advice", "I want encouragement", "I want practical tips", "I need urgent support"].map((item) => (
          <Button key={item} label={item} variant={need === item ? "primary" : "secondary"} onPress={() => setNeed(item)} />
        ))}
      </Card>
      <View style={styles.toggle}><Text style={styles.body}>Post anonymously</Text><Switch value={anonymous} onValueChange={setAnonymous} /></View>
      <View style={styles.toggle}><Text style={styles.body}>Add trigger warning</Text><Switch value={warning} onValueChange={setWarning} /></View>
      <Button label="Post to Circle" full onPress={submit} />
      <Button label="Save as private journal instead" variant="secondary" full onPress={() => { if (saveJournal(body, "community-draft")) router.back(); }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  sectionTitle: { ...typography.h2, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  input: { minHeight: 52, borderRadius: spacing.radiusMd, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, padding: spacing.md, color: colors.cocoa },
  textarea: { minHeight: 150, textAlignVertical: "top" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  toggle: { minHeight: 54, borderRadius: spacing.radiusLg, backgroundColor: colors.white, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
});
