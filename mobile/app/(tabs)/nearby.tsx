import { router } from "expo-router";
import { Alert, StyleSheet, Text, View } from "react-native";

import { HeraHeader } from "@/components/HeraHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { demoEvents, demoMentors, demoMothers } from "@/data/demoData";
import { useAppStore } from "@/store/useAppStore";
import { colors, spacing, typography } from "@/theme";
import { HeraEvent, Mentor, MotherMatch, NearbyFilter } from "@/types";

const filters: NearbyFilter[] = ["Mothers", "Events", "Mentors"];

export default function NearbyScreen() {
  const state = useAppStore();

  return (
    <Screen>
      <HeraHeader subtitle="Real-life support and mentors" />
      <Card variant="hero" style={styles.hero}>
        <Text style={styles.kicker}>✦ Active Support</Text>
        <Text style={styles.title}>Find gentle support near you</Text>
        <Text style={styles.body}>Mother matching, small meetups, and lived-experience mentors with safety built in.</Text>
      </Card>

      <View style={styles.chips}>{filters.map((filter) => <Chip key={filter} label={filter} selected={state.nearbyFilter === filter} onPress={() => state.setNearbyFilter(filter)} />)}</View>

      {state.nearbyFilter === "Mothers" ? (
        <>
          <SectionHeader title="Mothers nearby" subtitle="Sorted by emotional support fit, not popularity." action={<Button label="Filters" variant="secondary" onPress={() => router.push("/modals/match-preferences" as never)} />} />
          {demoMothers.map((mom) => <MotherCard key={mom.id} mom={mom} />)}
        </>
      ) : null}

      {state.nearbyFilter === "Events" ? (
        <>
          <SectionHeader title="Baby-friendly meetups" subtitle="Low-pressure activities with gentle reminders." action={<Button label="Host" variant="secondary" onPress={() => Alert.alert("Host tools", "Organizer tools would open here.")} />} />
          {demoEvents.map((event) => <EventCard key={event.id} event={event} />)}
        </>
      ) : null}

      {state.nearbyFilter === "Mentors" ? (
        <>
          <SectionHeader title="Mentor matches" subtitle="Lived-experience support with clear safety boundaries." action={<Button label="Survey" variant="secondary" onPress={state.completeMenteeSurvey} />} />
          <Card style={styles.stack}>
            <Text style={styles.kicker}>Mentorship philosophy</Text>
            <Text style={styles.body}>Mentors listen, encourage, and share lived experience. They are not therapists unless professionally verified.</Text>
            <View style={styles.row}>
              <Button label="Become mentor" variant="secondary" onPress={state.submitMentorApplication} style={{ flex: 1 }} />
              <Button label="Dashboard" variant="ghost" onPress={() => router.push("/modals/mentor-dashboard" as never)} style={{ flex: 1 }} />
            </View>
          </Card>
          {demoMentors.map((mentor) => <MentorCard key={mentor.id} mentor={mentor} />)}
        </>
      ) : null}

      <Card variant="notice" style={styles.stack}>
        <Text style={styles.kicker}>Safety built in</Text>
        <Text style={styles.body}>Exact locations are hidden by default. Meet in public, use event chat, share plans with a trusted person, and report anything that feels off.</Text>
        <Button label="Open meetup safety checklist" variant="secondary" onPress={() => router.push("/modals/safety-checklist" as never)} />
      </Card>
    </Screen>
  );
}

function MotherCard({ mom }: { mom: MotherMatch }) {
  const state = useAppStore();
  return (
    <Card style={styles.stack}>
      <View style={styles.rowBetween}>
        <View style={styles.profile}>
          <Text style={styles.photo}>{mom.photo}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{mom.name}, {mom.age}</Text>
            <Text style={styles.small}>{mom.baby} · {mom.location}</Text>
          </View>
        </View>
        <Chip label={`${mom.match}%`} selected />
      </View>
      <Text style={styles.body}>{mom.bio}</Text>
      <View style={styles.chips}>{mom.tags.map((tag) => <Chip key={tag} label={tag} />)}</View>
      <View style={styles.row}>
        <Button label={state.waves[mom.id] ? "Waved" : "Wave"} onPress={() => state.wave(mom.id)} style={{ flex: 1 }} />
        <Button label="Message" variant="secondary" onPress={() => router.push(`/modals/message-request?id=${mom.id}&type=mother` as never)} style={{ flex: 1 }} />
        <Button label={state.savedMatches[mom.id] ? "Saved" : "Save"} variant="ghost" onPress={() => state.saveMatch(mom.id)} style={{ flex: 1 }} />
      </View>
    </Card>
  );
}

function EventCard({ event }: { event: HeraEvent }) {
  const state = useAppStore();
  const full = event.seats >= event.capacity;
  const status = state.rsvps[event.id];
  return (
    <Card style={styles.stack}>
      <View style={styles.rowBetween}>
        <View style={styles.profile}>
          <View style={styles.date}>
            <Text style={styles.dateDay}>{event.day}</Text>
            <Text style={styles.dateMonth}>{event.month}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{event.title}</Text>
            <Text style={styles.small}>{event.time} · {event.place}</Text>
          </View>
        </View>
        <Chip label={`${event.seats}/${event.capacity}`} selected={!full} />
      </View>
      <Text style={styles.body}>{event.description}</Text>
      <View style={styles.row}>
        <Button label={status === "going" ? "Going" : status === "waitlisted" ? "Waitlisted" : full ? "Join waitlist" : "RSVP"} onPress={() => state.rsvp(event.id, full)} style={{ flex: 1 }} />
        <Button label="Details" variant="secondary" onPress={() => router.push(`/modals/event-detail?id=${event.id}`)} style={{ flex: 1 }} />
        <Button label="Chat" variant="ghost" onPress={() => router.push(`/modals/event-chat?id=${event.id}` as never)} style={{ flex: 1 }} />
      </View>
    </Card>
  );
}

function MentorCard({ mentor }: { mentor: Mentor }) {
  const state = useAppStore();
  function reportMentor() {
    state.reportTarget(mentor.id, "mentor", "Mentor safety concern");
    Alert.alert("Report received", "This concern is saved to the protected moderation queue in demo mode.");
  }

  return (
    <Card style={styles.stack}>
      <View style={styles.rowBetween}>
        <View style={styles.profile}>
          <Text style={styles.photo}>{mentor.photo}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{mentor.name}</Text>
            <Text style={styles.small}>{mentor.badge} · {mentor.languages}</Text>
          </View>
        </View>
        <Chip label={`${mentor.match}%`} selected />
      </View>
      <Text style={styles.body}>{mentor.bio}</Text>
      <View style={styles.chips}>{mentor.focus.map((tag) => <Chip key={tag} label={tag} />)}</View>
      <View style={styles.row}>
        <Button label={state.mentorRequests[mentor.id] ? "Requested" : "Request"} onPress={() => state.requestMentor(mentor.id)} style={{ flex: 1 }} />
        <Button label="Message" variant="secondary" onPress={() => router.push(`/modals/mentor-request?id=${mentor.id}`)} style={{ flex: 1 }} />
      </View>
      <Button label="Report or safety concern" variant="ghost" onPress={reportMentor} />
    </Card>
  );
}

const styles = StyleSheet.create({
  hero: { gap: spacing.sm },
  kicker: { ...typography.kicker, color: colors.rose700 },
  title: { ...typography.h1, color: colors.cocoa },
  body: { ...typography.body, color: colors.mauve },
  small: { ...typography.small, color: colors.mauve },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  stack: { gap: spacing.sm },
  row: { flexDirection: "row", gap: spacing.sm },
  rowBetween: { flexDirection: "row", gap: spacing.md, alignItems: "center", justifyContent: "space-between" },
  profile: { flexDirection: "row", alignItems: "center", gap: spacing.sm, flex: 1 },
  photo: { width: 58, height: 58, borderRadius: 22, backgroundColor: colors.blush200, textAlign: "center", lineHeight: 58, fontSize: 28 },
  cardTitle: { ...typography.h3, color: colors.cocoa },
  date: { width: 58, borderRadius: 18, overflow: "hidden", backgroundColor: colors.white, alignItems: "center" },
  dateDay: { fontSize: 22, fontWeight: "900", color: colors.cocoa, paddingTop: spacing.xs },
  dateMonth: { width: "100%", color: "white", backgroundColor: colors.rose400, textAlign: "center", fontSize: 11, fontWeight: "900", paddingVertical: 4 },
});
