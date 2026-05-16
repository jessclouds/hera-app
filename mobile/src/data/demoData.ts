import { colors } from "@/theme";
import {
  CommunityPost,
  HeraEvent,
  Mentor,
  MoodOption,
  MotherMatch,
  TopicSuggestion,
} from "@/types";

// Demo-only content for local testing, App Review walkthroughs, and empty-state fallbacks.
// Replace with Supabase-backed content before production launch.
export const moodOptions: MoodOption[] = [
  { label: "Numb", emoji: "😶", tone: "Let us start with one tiny feeling, not the whole day.", recommendation: "Try grounding or write one private line.", colors: [colors.lavender, colors.cream] },
  { label: "Low", emoji: "😔", tone: "A low day still deserves gentleness.", recommendation: "Open the Soft Room or message a mentor.", colors: [colors.lavenderSoft, colors.blush200] },
  { label: "Overwhelmed", emoji: "😩", tone: "That sounds heavy. Let us make this moment smaller together.", recommendation: "Try a 2-minute breathing reset.", colors: [colors.peach, colors.blush100] },
  { label: "Exhausted", emoji: "😴", tone: "You are carrying a lot on very little rest.", recommendation: "Open night feed survival mode.", colors: [colors.lavenderSoft, colors.peach] },
  { label: "Anxious", emoji: "😟", tone: "Your body may be asking for safety and softness.", recommendation: "Try immediate calming or a mentor check-in.", colors: [colors.blush200, colors.lavender] },
  { label: "Okay", emoji: "😐", tone: "Okay is allowed. You do not have to force joy.", recommendation: "Save a small note for your future self.", colors: [colors.cream, colors.blush100] },
  { label: "Hopeful", emoji: "🙂", tone: "A small light counts, even if the day was complicated.", recommendation: "Celebrate a tiny win in your journal.", colors: [colors.peach, colors.sage] },
  { label: "Calm", emoji: "😌", tone: "Let this calm moment be enough for now.", recommendation: "Save what helped so you can find it again.", colors: [colors.sage, colors.cream] },
  { label: "Supported", emoji: "🫶", tone: "Being supported is part of mothering too.", recommendation: "Send encouragement to another mother.", colors: [colors.rose300, colors.lavender] },
];

export const moodTags = [
  "Baby won't sleep",
  "Feeding stress",
  "Lonely",
  "Relationship stress",
  "Overstimulated",
  "No rest",
  "Body changes",
  "Guilt",
  "Work pressure",
  "I do not know",
];

export const epdsQuestions = [
  { text: "I have been able to notice small moments of warmth, humor, or joy.", options: ["As much as usual", "A little less", "Much less", "Not at all lately"] },
  { text: "When things go wrong, I blame myself even when I am doing my best.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Worry or panic has felt difficult to settle.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "I have felt scared, tense, or on edge without a clear reason.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Tasks have felt so much heavier than usual that I struggled to cope.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Sleep has felt difficult because my mind would not settle, even when I had the chance to rest.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Sadness or heaviness has stayed with me for much of the day.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Crying or feeling close to tears has happened more than usual.", options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"] },
  { text: "Frightening thoughts about my own safety have felt present.", safety: true, options: ["Never", "Rarely", "Sometimes", "Often"] },
  { text: "I have felt able to reach for support when I needed it.", options: ["Often", "Sometimes", "Rarely", "Not at all"] },
];

export const communityCategories = [
  "All",
  "PPD support",
  "Sleep deprivation",
  "Breastfeeding",
  "Marriage stress",
  "Body image",
  "First-time mums",
  "Working mums",
  "Single mums",
  "NICU mums",
  "Toddlers",
];

export const demoPosts: CommunityPost[] = [
  {
    id: "post-identity",
    author: "Anonymous Rose",
    anonymous: true,
    category: "PPD support",
    title: "I miss the version of me before motherhood",
    body: "I love my baby, but I feel like I disappeared. Reading your stories makes me feel less ashamed.",
    need: "I just need to be heard",
    warning: false,
    reactions: { feel: 38, love: 64, helpful: 12, alone: 77 },
    comments: 18,
    createdAt: new Date(Date.now() - 36 * 60000).toISOString(),
  },
  {
    id: "post-night",
    author: "Mum of two",
    anonymous: false,
    category: "Sleep deprivation",
    title: "Night feeds are making me feel like a ghost",
    body: "What helped you survive weeks where sleep came in tiny pieces? I need practical and gentle ideas.",
    need: "I want practical tips",
    warning: false,
    reactions: { feel: 22, love: 31, helpful: 19, alone: 44 },
    comments: 9,
    createdAt: new Date(Date.now() - 122 * 60000).toISOString(),
  },
];

export const demoTopics: TopicSuggestion[] = [
  { id: "topic-overstimulated", name: "Overstimulated mothers", votes: 128, status: "Voting" },
  { id: "topic-work", name: "Returning to work after baby", votes: 96, status: "Voting" },
  { id: "topic-evening", name: "Quiet evening circle", votes: 74, status: "Review" },
];

export const demoMothers: MotherMatch[] = [
  { id: "mom-aisha", name: "Aisha", age: 32, baby: "5-month-old", location: "2.1 km away", photo: "🌷", match: 94, tags: ["First-time mum", "Quiet cafes", "English / Malay", "Evenings"], bio: "Looking for gentle stroller walks and honest chats about the emotional side of motherhood." },
  { id: "mom-sara", name: "Sara", age: 29, baby: "3-month-old twins", location: "3.8 km away", photo: "🪻", match: 88, tags: ["Twins", "Sleep support", "Weekends", "Coffee chats"], bio: "Trying to build a tiny village. Loves slow mornings and baby-friendly spaces." },
  { id: "mom-mei", name: "Mei", age: 35, baby: "Toddler + newborn", location: "5.4 km away", photo: "🌸", match: 83, tags: ["Experienced mum", "Mandarin / English", "Walks", "Practical tips"], bio: "Happy to share what helped me during second-baby overwhelm." },
];

export const demoEvents: HeraEvent[] = [
  { id: "event-walk", day: "11", month: "May", title: "Blush Morning Stroller Walk", type: "Walk group", time: "Saturday, 9:30 AM", place: "Botanic Gardens, main gate", host: "Verified community host", seats: 8, capacity: 12, tags: ["Outdoor", "Slow pace", "Baby-friendly", "Anxiety-friendly"], description: "A gentle walk with no pressure to talk constantly. Come as you are." },
  { id: "event-yoga", day: "13", month: "May", title: "Baby Yoga + Tea Circle", type: "Wellness class", time: "Monday, 10:00 AM", place: "Hera partner studio", host: "Postpartum movement coach", seats: 10, capacity: 10, tags: ["Waitlist", "Gentle movement", "Tea after", "Verified host"], description: "Low-pressure movement and a short motherhood reflection circle." },
  { id: "event-circle", day: "15", month: "May", title: "Evening Loneliness Support Circle", type: "Support circle", time: "Wednesday, 8:30 PM", place: "Online, small group", host: "Lived experience mentor", seats: 5, capacity: 7, tags: ["Online", "Small group", "Anonymous optional"], description: "A quiet facilitated space for mothers who feel lonely at night." },
];

export const demoMentors: Mentor[] = [
  { id: "mentor-aisha", name: "Aisha", badge: "PPD Survivor Mentor", match: 92, photo: "🌹", languages: "English / Malay", focus: ["Loneliness", "Guilt", "Identity changes", "Night anxiety"], bio: "Recovered after PPD with her first baby. Gentle listener, not a fixer. Available evenings." },
  { id: "mentor-claire", name: "Claire", badge: "Verified Mentor", match: 87, photo: "🌙", languages: "English", focus: ["C-section recovery", "Body image", "Partner stress"], bio: "Mum of two. Warm and practical. Likes voice notes and scheduled weekly check-ins." },
  { id: "mentor-mei", name: "Mei", badge: "Lived Experience Mentor", match: 84, photo: "🌺", languages: "Mandarin / English", focus: ["Second baby", "Burnout", "Sleep deprivation"], bio: "Experienced mum who supports mothers through overwhelm and loss of routine." },
];
