import {
  AgendaItem,
  TongueTwister,
  SpinOption,
  QuestionCategory,
} from "./types";

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    title: "Thanksgiving Icebreaker",
    description: "What are you grateful for? Two Truths, One Testimony.",
    icon: "🙏",
  },
  {
    title: "Game Session: UNO",
    description: "Battle of the cards. Keep it holy, but play to win!",
    icon: "🃏",
  },
  {
    title: "Spin The Wheel",
    description: "Q/A session with a twist.",
    icon: "🎡",
  },
  {
    title: "Tongue Twisters",
    description: "Can you say it fast enough?",
    icon: "🗣️",
  },
  {
    title: "TBK Discussions",
    description: "Club Jesus Growth & Future.",
    icon: "💬",
  },
  {
    title: "Vibes & Capture",
    description: "Photos, videos, and closing prayer.",
    icon: "📸",
  },
];

export const TONGUE_TWISTERS: TongueTwister[] = [
  {
    id: 1,
    text: "Brother Ben baked blessed bread for the Bible brunch, but the blessed bread baked by Brother Ben barely balanced before being brought to the banquet.",
    difficulty: "Medium",
  },
  {
    id: 2,
    text: "Billy brought blessed Burger King burgers to the Bible study, boldly boasting that blessings baked by Brother Billy beat big bites by others.",
    difficulty: "Hard",
  },
  {
    id: 3,
    text: "Praise Party Patty picked perfect purple plates, placed pious pies, and poured plenty of punch for playful people at the prayer picnic.",
    difficulty: "Hard",
  },
];

export const WHEEL_OPTIONS: SpinOption[] = [
  {
    id: "1",
    label: "Personal",
    color: "#3B82F6",
    type: "static",
    category: "personal",
  }, // Blue
  {
    id: "2",
    label: "Wildcard",
    color: "#8B5CF6",
    type: "static",
    category: "wildcard",
  }, // Purple
  {
    id: "3",
    label: "Action",
    color: "#EF4444",
    type: "static",
    category: "action",
  }, // Red
  {
    id: "4",
    label: "Spiritual",
    color: "#10B981",
    type: "static",
    category: "spiritual",
  }, // Green
  { id: "5", label: "Remix", color: "#F472B6", type: "gemini" }, // Pink
  {
    id: "6",
    label: "Deep Dive",
    color: "#F59E0B",
    type: "static",
    category: "personal",
  }, // Orange
];

export const SPIN_QUESTIONS: Record<QuestionCategory, string[]> = {
  personal: [
    "What’s one thing your friends love about you?",
    "What’s one thing you really want to learn?",
    "What’s an unusual talent you have?",
    "What’s your comfort food?",
    "What’s your biggest pet peeve?",
    "Morning person or night owl?",
    "What’s a nickname someone gave you?",
    "One thing you are proud of this year?",
    "Looks or personality?",
    "Beauty or intelligence?",
    "What's your definition of a true friend?",
    "What’s something small that instantly improves your mood?",
    "What does a good week look like for you?",
    "What kind of friendships do you value most?",
    "Are you more spontaneous or a planner?",
    "Would you rather have a deep one-on-one conversation or a fun group hangout?",
    " What are some of your strengths and weaknesses?",
    "what your ideal date?",
    "silver, gold or diamond?",
    "What do you enjoy most?",
  "  Favourite music genre?",
  ],
  wildcard: [
    "Swap seats right now.",
    "Ask me any question",
    "Guess my favourite colour",
    "Freestyle any song you like",
    "  Make a funny face for 3 seconds",
    "40 +82",
    "Say a tongue twister as fast as you can",
    "Pretend you are a robot for 5 seconds",
    "Name 3 things that are blue in the room",
  ],
  action: [
    "Say a compliment",
    "Mention one thing you genuinely appreciate about me.",
    "Call out three things you see in the room starting with the letter 'B'.",
    "Three books of the Bible starting with E",
    "Mention three countries starting with C",
    "You will be given a word to spell",
    "Say the alphabet backwards from M to A",
    "Name three things you see in the room starting with S",
  ],
  spiritual: [
    "A scripture that has been speaking to you lately.",
    "Something God taught you recently.",
    "A prayer God answered for you this year.",
    "A moment you felt God’s peace strongly.",
    "A song that has been blessing you lately.",
    "What helps you feel grounded when life gets busy?",
    "What does peace look like to you right now?",
  ],
};

export const DISCUSSION_PROMPTS = [
  "How can Club Jesus grow stronger spiritually + socially?",
  "What events or activities should we do more of?",
  "How can we better support each other outside of meetups?",
  "What is one vision you have for TBK this year?",
];
