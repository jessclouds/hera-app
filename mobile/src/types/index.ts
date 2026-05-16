export type MotherhoodStage =
  | "Pregnant"
  | "0-3 months postpartum"
  | "3-6 months postpartum"
  | "6-12 months postpartum"
  | "1-3 years postpartum"
  | "Toddler stage"
  | "Preschool stage"
  | "Supporting a mother";

export type SupportRole = "mentee" | "mentor" | "both" | "later";
export type NearbyFilter = "Mothers" | "Events" | "Mentors";

export type Profile = {
  id: string;
  name: string;
  anonymousName: string;
  motherhoodStage: MotherhoodStage;
  babyAge: string;
  role: SupportRole;
  supportNeeds: string[];
};

export type MoodOption = {
  label: string;
  emoji: string;
  tone: string;
  recommendation: string;
  colors: readonly [string, string];
};

export type MoodCheckin = {
  id: string;
  value: number;
  label: string;
  emoji: string;
  tags: string[];
  createdAt: string;
};

export type JournalEntry = {
  id: string;
  type: "text" | "voice" | "cbt" | "community-draft";
  content: string;
  createdAt: string;
  locked: boolean;
  durationSeconds?: number;
};

export type EpdsAssessment = {
  answers: Record<number, number>;
  current: number;
  completed: boolean;
  score: number | null;
  band: string | null;
  selfHarmFlag: boolean;
  completedAt?: string;
};

export type PostReactionKey = "feel" | "love" | "helpful" | "alone";

export type CommunityPost = {
  id: string;
  author: string;
  anonymous: boolean;
  category: string;
  title: string;
  body: string;
  need: string;
  warning: boolean;
  reactions: Record<PostReactionKey, number>;
  comments: number;
  saved?: boolean;
  createdAt: string;
};

export type TopicSuggestion = {
  id: string;
  name: string;
  votes: number;
  status: "Voting" | "Review" | "Opened";
};

export type MotherMatch = {
  id: string;
  name: string;
  age: number;
  baby: string;
  location: string;
  photo: string;
  match: number;
  tags: string[];
  bio: string;
};

export type HeraEvent = {
  id: string;
  day: string;
  month: string;
  title: string;
  type: string;
  time: string;
  place: string;
  host: string;
  seats: number;
  capacity: number;
  tags: string[];
  description: string;
};

export type Mentor = {
  id: string;
  name: string;
  badge: string;
  match: number;
  photo: string;
  languages: string;
  focus: string[];
  bio: string;
  professionallyVerified?: boolean;
};

export type PrivacySettings = {
  anonymousMode: boolean;
  hideExactLocation: boolean;
  journalLock: boolean;
  aiPersonalization: boolean;
  safetyMonitoring: boolean;
};

export type NotificationSettings = {
  mood: boolean;
  journal: boolean;
  mentor: boolean;
  events: boolean;
  community: boolean;
};
