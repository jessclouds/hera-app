import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { demoPosts, demoTopics, moodOptions } from "@/data/demoData";
import { safeAsyncStorage } from "@/lib/storage";
import {
  addCommentToPost,
  createCommunityPost as syncCommunityPost,
  createTopicSuggestion,
  reactToPost as syncPostReaction,
  savePostForUser,
  voteForTopic,
} from "@/services/communityService";
import { rsvpToEvent, sendEventChatMessage as syncEventChatMessage } from "@/services/eventService";
import { saveJournalEntry } from "@/services/journalService";
import { requestMentor as syncMentorRequest, submitMentorProfile, updateMentorshipRequest } from "@/services/mentorService";
import { saveMoodCheckin } from "@/services/moodService";
import { sendMessageRequest as syncMessageRequest, sendWave } from "@/services/nearbyService";
import { blockUser as syncBlockUser, reportContent } from "@/services/reportService";
import { useAuthStore } from "@/store/useAuthStore";
import {
  CommunityPost,
  EpdsAssessment,
  JournalEntry,
  MoodCheckin,
  NearbyFilter,
  NotificationSettings,
  PostReactionKey,
  PrivacySettings,
  Profile,
} from "@/types";
import { detectHarmLanguage } from "@/lib/safety";

const defaultProfile: Profile = {
  id: "demo-user",
  name: "Maya",
  anonymousName: "BlushMoon",
  motherhoodStage: "0-3 months postpartum",
  babyAge: "5 months",
  role: "mentee",
  supportNeeds: ["Private tools", "Find a mentor"],
};

const defaultEpds: EpdsAssessment = {
  answers: {},
  current: 0,
  completed: false,
  score: null,
  band: null,
  selfHarmFlag: false,
};

type DemoReport = {
  id: string;
  targetId: string;
  targetType: "post" | "comment" | "user" | "message" | "event" | "mentor";
  reason: string;
  createdAt: string;
};

type MatchPreferences = {
  distance: "Nearby" | "Wider circle";
  availability: "Weekdays" | "Weekends" | "Evenings";
  communication: "Text first" | "Voice notes" | "Meetups";
  similarBabyAge: boolean;
};

type MessageRequest = {
  id: string;
  targetId: string;
  targetType: "mother" | "mentor";
  body: string;
  createdAt: string;
};

type EventChatMessage = {
  id: string;
  eventId: string;
  body: string;
  author: string;
  createdAt: string;
};

type AppState = {
  onboardingComplete: boolean;
  profile: Profile;
  moodValue: number;
  selectedMoodTags: string[];
  moodCheckins: MoodCheckin[];
  journalEntries: JournalEntry[];
  epds: EpdsAssessment;
  posts: CommunityPost[];
  communityFilter: string;
  communitySearch: string;
  topics: typeof demoTopics;
  reactions: Record<string, Partial<Record<PostReactionKey, boolean>>>;
  savedPosts: Record<string, boolean>;
  nearbyFilter: NearbyFilter;
  waves: Record<string, boolean>;
  savedMatches: Record<string, boolean>;
  rsvps: Record<string, "going" | "waitlisted">;
  mentorRequests: Record<string, boolean>;
  mentorDashboardStatus: "pending" | "accepted" | "declined";
  reports: DemoReport[];
  blockedUsers: Record<string, boolean>;
  matchPreferences: MatchPreferences;
  messageRequests: MessageRequest[];
  eventChatMessages: EventChatMessage[];
  safetyChecklist: Record<string, boolean>;
  mentorApplied: boolean;
  menteeSurveyComplete: boolean;
  privacy: PrivacySettings;
  notifications: NotificationSettings;
  safetyEscalation?: string;
  completeOnboarding: (profile: Partial<Profile>, privacy: PrivacySettings, notifications: NotificationSettings) => void;
  setMoodValue: (value: number) => void;
  toggleMoodTag: (tag: string) => void;
  saveMood: () => void;
  saveJournal: (content: string, type?: JournalEntry["type"], durationSeconds?: number) => boolean;
  answerEpds: (index: number, score: number, isSafety?: boolean) => void;
  resetEpds: () => void;
  createPost: (post: Omit<CommunityPost, "id" | "author" | "reactions" | "comments" | "createdAt">) => "created" | "safety";
  reactToPost: (postId: string, reaction: PostReactionKey) => void;
  savePost: (postId: string) => void;
  addComment: (postId: string) => void;
  voteTopic: (topicId: string) => void;
  suggestTopic: (name: string) => void;
  setCommunityFilter: (filter: string) => void;
  setCommunitySearch: (query: string) => void;
  setNearbyFilter: (filter: NearbyFilter) => void;
  wave: (id: string) => void;
  saveMatch: (id: string) => void;
  updateMatchPreferences: (preferences: MatchPreferences) => void;
  sendMessageRequest: (targetId: string, targetType: MessageRequest["targetType"], body: string) => boolean;
  addEventChatMessage: (eventId: string, body: string) => boolean;
  toggleSafetyChecklistItem: (itemId: string) => void;
  rsvp: (eventId: string, full?: boolean) => void;
  requestMentor: (mentorId: string) => void;
  acceptMentee: () => void;
  declineMentee: () => void;
  reportTarget: (targetId: string, targetType: DemoReport["targetType"], reason: string) => void;
  blockUser: (userId: string) => void;
  submitMentorApplication: () => void;
  completeMenteeSurvey: () => void;
  updatePrivacy: (key: keyof PrivacySettings, value: boolean) => void;
  updateNotifications: (key: keyof NotificationSettings, value: boolean) => void;
  clearSafetyEscalation: () => void;
  resetDemoData: () => void;
};

function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function currentUserId() {
  return useAuthStore.getState().userId;
}

function syncQuietly(task: Promise<unknown>) {
  task.catch(() => undefined);
}

function calculateBand(score: number, selfHarmFlag: boolean) {
  if (selfHarmFlag) return "Immediate support recommended";
  if (score <= 8) return "Light support";
  if (score <= 12) return "Extra support may help";
  return "Stronger support recommended";
}

const initialState = {
  onboardingComplete: false,
  profile: defaultProfile,
  moodValue: 5,
  selectedMoodTags: [],
  moodCheckins: [],
  journalEntries: [],
  epds: defaultEpds,
  posts: demoPosts,
  communityFilter: "All",
  communitySearch: "",
  topics: demoTopics,
  reactions: {},
  savedPosts: {},
  nearbyFilter: "Mothers" as NearbyFilter,
  waves: {},
  savedMatches: {},
  rsvps: {},
  mentorRequests: {},
  mentorDashboardStatus: "pending" as const,
  reports: [],
  blockedUsers: {},
  matchPreferences: {
    distance: "Nearby" as const,
    availability: "Evenings" as const,
    communication: "Text first" as const,
    similarBabyAge: true,
  },
  messageRequests: [],
  eventChatMessages: [],
  safetyChecklist: {},
  mentorApplied: false,
  menteeSurveyComplete: false,
  privacy: {
    anonymousMode: true,
    hideExactLocation: true,
    journalLock: true,
    aiPersonalization: true,
    safetyMonitoring: false,
  },
  notifications: {
    mood: true,
    journal: true,
    mentor: true,
    events: true,
    community: true,
  },
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,
      completeOnboarding: (profile, privacy, notifications) =>
        set((state) => ({
          onboardingComplete: true,
          profile: { ...state.profile, ...profile },
          privacy,
          notifications,
        })),
      setMoodValue: (value) => set({ moodValue: value }),
      toggleMoodTag: (tag) =>
        set((state) => ({
          selectedMoodTags: state.selectedMoodTags.includes(tag)
            ? state.selectedMoodTags.filter((item) => item !== tag)
            : [...state.selectedMoodTags, tag],
        })),
      saveMood: () => {
        const state = get();
        const mood = moodOptions[Math.round(state.moodValue)] ?? moodOptions[5];
        const checkin: MoodCheckin = {
          id: createId("mood"),
          value: Math.round(state.moodValue),
          label: mood.label,
          emoji: mood.emoji,
          tags: state.selectedMoodTags,
          createdAt: new Date().toISOString(),
        };
        set({ moodCheckins: [...state.moodCheckins, checkin], selectedMoodTags: [] });
        syncQuietly(saveMoodCheckin(checkin, currentUserId()));
      },
      saveJournal: (content, type = "text", durationSeconds) => {
        const clean = content.trim();
        if (!clean) return false;
        const entry: JournalEntry = {
          id: createId("journal"),
          type,
          content: clean,
          createdAt: new Date().toISOString(),
          locked: get().privacy.journalLock,
          durationSeconds,
        };
        set((state) => ({ journalEntries: [...state.journalEntries, entry] }));
        syncQuietly(saveJournalEntry(entry, currentUserId()));
        if (detectHarmLanguage(clean) && get().privacy.safetyMonitoring) {
          set({ safetyEscalation: "Your private entry includes safety language. Immediate support is one tap away." });
        }
        return true;
      },
      answerEpds: (index, score, isSafety) =>
        set((state) => {
          const answers = { ...state.epds.answers, [index]: score };
          const selfHarmFlag = state.epds.selfHarmFlag || Boolean(isSafety && score > 0);
          const isComplete = Object.keys(answers).length >= 10;
          const total = Object.values(answers).reduce((sum, value) => sum + Number(value), 0);
          return {
            epds: {
              answers,
              current: Math.min(9, index + 1),
              completed: isComplete,
              score: isComplete ? total : null,
              band: isComplete ? calculateBand(total, selfHarmFlag) : null,
              selfHarmFlag,
              completedAt: isComplete ? new Date().toISOString() : undefined,
            },
            safetyEscalation: selfHarmFlag ? "Thank you for answering honestly. Your safety matters right now." : state.safetyEscalation,
          };
        }),
      resetEpds: () => set({ epds: defaultEpds }),
      createPost: (post) => {
        const shouldEscalate = detectHarmLanguage(`${post.title} ${post.body} ${post.need}`) || post.need === "I need urgent support";
        if (shouldEscalate) {
          set({ safetyEscalation: "This sounds really heavy. Hera can show immediate support before you post." });
          return "safety";
        }
        const fullPost: CommunityPost = {
          ...post,
          id: createId("post"),
          author: post.anonymous ? get().profile.anonymousName : get().profile.name,
          reactions: { feel: 0, love: 0, helpful: 0, alone: 0 },
          comments: 0,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ posts: [fullPost, ...state.posts], communityFilter: "All" }));
        syncQuietly(syncCommunityPost(fullPost, currentUserId()));
        return "created";
      },
      reactToPost: (postId, reaction) =>
        set((state) => {
          const hadReacted = Boolean(state.reactions[postId]?.[reaction]);
          syncQuietly(syncPostReaction(postId, reaction, currentUserId()));
          return {
            reactions: { ...state.reactions, [postId]: { ...state.reactions[postId], [reaction]: !hadReacted } },
            posts: state.posts.map((post) =>
              post.id === postId
                ? { ...post, reactions: { ...post.reactions, [reaction]: Math.max(0, post.reactions[reaction] + (hadReacted ? -1 : 1)) } }
                : post,
            ),
          };
        }),
      savePost: (postId) =>
        set((state) => {
          const saved = !state.savedPosts[postId];
          syncQuietly(savePostForUser(postId, saved, currentUserId()));
          return { savedPosts: { ...state.savedPosts, [postId]: saved } };
        }),
      addComment: (postId) =>
        set((state) => {
          syncQuietly(addCommentToPost(postId, "Sending love. You are not alone.", currentUserId()));
          return { posts: state.posts.map((post) => (post.id === postId ? { ...post, comments: post.comments + 1 } : post)) };
        }),
      voteTopic: (topicId) =>
        set((state) => {
          syncQuietly(voteForTopic(topicId, currentUserId()));
          return { topics: state.topics.map((topic) => (topic.id === topicId ? { ...topic, votes: topic.votes + 1 } : topic)) };
        }),
      suggestTopic: (name) =>
        set((state) => {
          syncQuietly(createTopicSuggestion(name, currentUserId()));
          return { topics: [{ id: createId("topic"), name, votes: 1, status: "Voting" }, ...state.topics] };
        }),
      setCommunityFilter: (filter) => set({ communityFilter: filter }),
      setCommunitySearch: (query) => set({ communitySearch: query }),
      setNearbyFilter: (filter) => set({ nearbyFilter: filter }),
      wave: (id) =>
        set((state) => {
          syncQuietly(sendWave(id, currentUserId()));
          return { waves: { ...state.waves, [id]: true } };
        }),
      saveMatch: (id) => set((state) => ({ savedMatches: { ...state.savedMatches, [id]: !state.savedMatches[id] } })),
      updateMatchPreferences: (preferences) => set({ matchPreferences: preferences }),
      sendMessageRequest: (targetId, targetType, body) => {
        const clean = body.trim();
        if (!clean) return false;
        const request = {
          id: createId("message"),
          targetId,
          targetType,
          body: clean,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ messageRequests: [request, ...state.messageRequests] }));
        syncQuietly(syncMessageRequest(targetId, clean, currentUserId()));
        return true;
      },
      addEventChatMessage: (eventId, body) => {
        const clean = body.trim();
        if (!clean) return false;
        const message = {
          id: createId("event-message"),
          eventId,
          body: clean,
          author: get().profile.name,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ eventChatMessages: [...state.eventChatMessages, message] }));
        syncQuietly(syncEventChatMessage(eventId, clean, currentUserId()));
        return true;
      },
      toggleSafetyChecklistItem: (itemId) =>
        set((state) => ({ safetyChecklist: { ...state.safetyChecklist, [itemId]: !state.safetyChecklist[itemId] } })),
      rsvp: (eventId, full) =>
        set((state) => {
          syncQuietly(rsvpToEvent(eventId, currentUserId(), Boolean(full)));
          return { rsvps: { ...state.rsvps, [eventId]: full ? "waitlisted" : "going" } };
        }),
      requestMentor: (mentorId) =>
        set((state) => {
          syncQuietly(syncMentorRequest(mentorId, currentUserId()));
          return { mentorRequests: { ...state.mentorRequests, [mentorId]: true } };
        }),
      acceptMentee: () => {
        syncQuietly(updateMentorshipRequest("mentor-dashboard-request", "accepted"));
        set({ mentorDashboardStatus: "accepted" });
      },
      declineMentee: () => {
        syncQuietly(updateMentorshipRequest("mentor-dashboard-request", "declined"));
        set({ mentorDashboardStatus: "declined" });
      },
      reportTarget: (targetId, targetType, reason) =>
        set((state) => {
          syncQuietly(reportContent(targetId, targetType, reason, currentUserId()));
          return {
            reports: [
              {
                id: createId("report"),
                targetId,
                targetType,
                reason,
                createdAt: new Date().toISOString(),
              },
              ...state.reports,
            ],
          };
        }),
      blockUser: (userId) =>
        set((state) => {
          syncQuietly(syncBlockUser(userId, currentUserId()));
          return { blockedUsers: { ...state.blockedUsers, [userId]: true } };
        }),
      submitMentorApplication: () => {
        syncQuietly(submitMentorProfile(currentUserId()));
        set({ mentorApplied: true });
      },
      completeMenteeSurvey: () => set({ menteeSurveyComplete: true, nearbyFilter: "Mentors" }),
      updatePrivacy: (key, value) => set((state) => ({ privacy: { ...state.privacy, [key]: value } })),
      updateNotifications: (key, value) => set((state) => ({ notifications: { ...state.notifications, [key]: value } })),
      clearSafetyEscalation: () => set({ safetyEscalation: undefined }),
      resetDemoData: () => set({ ...initialState, onboardingComplete: false }),
    }),
    {
      name: "hera-mobile-state-v1",
      storage: createJSONStorage(() => safeAsyncStorage),
    },
  ),
);
