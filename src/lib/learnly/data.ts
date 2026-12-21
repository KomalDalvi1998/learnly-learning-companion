import { ageMonths, calculatedAge } from "./ages";
export type LearningProfile = {
  approach: string;
  startingLevel: string;
  learningAreas: string[];
  schedule: string;
  notes: string;
  source: "gemini" | "parent";
};
export type Child = {
  id: string;
  name: string;
  dob: string;
  age: string;
  stage: string;
  interests: string[];
  languages: string[];
  goals: string;
  notes: string;
  experience?: string;
  learningStyles?: string[];
  subjects?: string[];
  expectations?: string;
  supportAreas?: string[];
  availableMinutes?: number | null;
  preferredDays?: string[];
  materials?: string[];
  involvement?: string;
  onboardingComplete?: boolean;
  learningProfile?: LearningProfile | null;
};
export const emptyChild: Child = {
  id: "",
  name: "",
  dob: "",
  age: "",
  stage: "Explore",
  interests: [],
  languages: [],
  goals: "",
  notes: "",
};
export type Activity = {
  id: string;
  title: string;
  subject: string;
  description: string;
  minutes: number;
  skill: string;
  materials: string[];
  steps: string[];
  observe: string;
  minAge: number;
};
export type PlanItem = {
  id: string;
  childId: string;
  activityId: string;
  day: number;
  plannedDate?: string;
  weekStart?: string;
  title?: string;
  subject?: string;
  description?: string;
  objective?: string;
  materials?: string[];
  instructions?: string[];
  minutes?: number;
  difficulty?: string;
  parentInvolvement?: string;
  supervisionRequired?: boolean;
  status: "Planned" | "Completed" | "Postponed" | "Skipped";
  note: string;
};
export type HistoryItem = {
  id: string;
  childId: string;
  title: string;
  subject: string;
  note: string;
  date: string;
  type: string;
  durationMinutes?: number;
};
export type Resource = {
  id: string;
  title: string;
  type: string;
  subject: string;
  description: string;
  pages: number;
  language: string;
  childId?: string;
  content?: string;
};
export type Recommendation = {
  id: string;
  childId: string;
  activityId: string;
  title: string;
  why: string;
  status: "pending" | "approved" | "rejected" | "applied";
};
export const initialChildren: [Child, Child] = [
  {
    id: "anvi",
    name: "Anvi",
    dob: "2025-11-11",
    age: calculatedAge("2025-11-11"),
    stage: "Explore",
    interests: ["Stories", "Music", "Exploring"],
    languages: ["English", "Hindi"],
    goals: "Build curiosity through everyday play, sounds, and movement.",
    notes: "Loves songs with actions and turning the pages of her board books.",
  },
  {
    id: "aarav",
    name: "Aarav",
    dob: "2018-05-18",
    age: calculatedAge("2018-05-18"),
    stage: "Grow",
    interests: ["Space", "Building", "Stories"],
    languages: ["English", "Hindi", "Sanskrit"],
    goals: "Grow confidence with number problems and independent reading.",
    notes: "Enjoys practical experiments and making things.",
  },
];
export const subjects = [
  {
    id: "language",
    name: "Language",
    description: "A world of words, stories, and expression.",
    progress: 38,
    skills: 18,
    icon: "BookOpen",
    next: "Responding to familiar sounds",
  },
  {
    id: "math",
    name: "Math",
    description: "Discover patterns, numbers, and possibilities.",
    progress: 24,
    skills: 14,
    icon: "Shapes",
    next: "Noticing sizes and shapes",
  },
  {
    id: "science",
    name: "Science",
    description: "Make room for curiosity and discovery.",
    progress: 32,
    skills: 16,
    icon: "FlaskConical",
    next: "Exploring cause and effect",
  },
  {
    id: "creativity",
    name: "Creativity",
    description: "Imagine, make, and express in your own way.",
    progress: 42,
    skills: 12,
    icon: "Palette",
    next: "Exploring marks and textures",
  },
  {
    id: "movement",
    name: "Movement",
    description: "Build confidence through active exploration.",
    progress: 56,
    skills: 15,
    icon: "PersonStanding",
    next: "Reaching with purpose",
  },
  {
    id: "life-skills",
    name: "Life Skills",
    description: "Small everyday steps toward independence.",
    progress: 28,
    skills: 13,
    icon: "Sprout",
    next: "Exploring familiar objects",
  },
] as const;
export const activities: Activity[] = [
  {
    id: "story-time",
    title: "Story Time",
    subject: "Language",
    description: "A little story. A big moment of connection.",
    minutes: 10,
    skill: "Listening & attention",
    materials: ["A sturdy picture or board book", "A comfortable spot"],
    steps: [
      "Settle together in a quiet, comfortable spot.",
      "Let your child choose a page or look at a picture.",
      "Read slowly, pointing to a familiar object and naming it.",
      "Pause for a sound, a look, or a gesture. Follow their lead.",
    ],
    observe: "Notice eye contact, reaching for pictures, or responding to familiar words.",
    minAge: 12,
  },
  {
    id: "sink-float",
    title: "Sink & Float",
    subject: "Science",
    description: "Discover little surprises in everyday objects.",
    minutes: 15,
    skill: "Cause & effect",
    materials: ["A shallow tray of water", "Large, washable floating objects", "A towel"],
    steps: [
      "Stay within arm’s reach throughout; never leave your child near water.",
      "Place a large floating object in a shallow tray. Avoid choking-size objects.",
      "Describe what happens: “It’s floating!”",
      "Let your child watch or touch with your support. Empty the tray immediately afterward.",
    ],
    observe: "Notice curiosity, tracking the object, and responses to splashing.",
    minAge: 12,
  },
  {
    id: "movement-play",
    title: "Movement Play",
    subject: "Movement",
    description: "Stretch, reach, and move together at their pace.",
    minutes: 15,
    skill: "Reaching & coordination",
    materials: ["A soft floor mat", "A large favourite toy"],
    steps: [
      "Clear a safe space on the floor.",
      "Place a favourite toy just within reach.",
      "Encourage reaching without forcing a movement.",
      "Celebrate each attempt and take a break when needed.",
    ],
    observe: "Look for purposeful reaching and enjoyment, not a particular milestone.",
    minAge: 12,
  },
  {
    id: "free-drawing",
    title: "Free Drawing",
    subject: "Creativity",
    description: "An open-ended moment to explore marks and textures.",
    minutes: 15,
    skill: "Sensory exploration",
    materials: ["Sealed sensory drawing bag", "Non-toxic paint inside the sealed bag"],
    steps: [
      "For babies, seal non-toxic paint in a strong bag and tape it securely to a surface.",
      "Supervise closely; keep paint and small items out of reach.",
      "Show how a finger makes a mark across the bag.",
      "Let your child explore. Stop if the bag shows any damage.",
    ],
    observe: "Notice interest in textures and following moving marks.",
    minAge: 12,
  },
  {
    id: "sorting-objects",
    title: "Sorting Objects",
    subject: "Life Skills",
    description: "Find familiar objects and explore what makes them alike.",
    minutes: 10,
    skill: "Noticing similarities",
    materials: ["Large soft blocks", "Two open baskets"],
    steps: [
      "Choose large objects that cannot fit in the mouth.",
      "Place one object in a basket while your child watches.",
      "Offer an object for them to hold, explore, or transfer.",
      "Name similarities without expecting correct sorting.",
    ],
    observe: "Notice grasping, looking between objects, and interest in containers.",
    minAge: 12,
  },
  {
    id: "hindi-song",
    title: "Hindi Song",
    subject: "Language",
    description: "Familiar words, a gentle rhythm, and your voice.",
    minutes: 10,
    skill: "Listening to Hindi",
    materials: ["Your voice", "A comfortable place together"],
    steps: [
      "Choose a short familiar Hindi song.",
      "Sing slowly and repeat a simple line.",
      "Add gentle actions and pause for a response.",
      "Repeat while your child is engaged.",
    ],
    observe: "Notice smiles, sounds, and recognition of a repeated rhythm.",
    minAge: 12,
  },
  {
    id: "number-detective",
    title: "Number Detective",
    subject: "Math",
    description: "Solve everyday number puzzles together.",
    minutes: 20,
    skill: "Addition & subtraction",
    materials: ["Paper", "Pencil", "A few household objects"],
    steps: [
      "Create a small story problem with objects.",
      "Ask your child to explain a strategy.",
      "Try a second way to find the answer.",
      "Discuss what helped and what needs more practice.",
    ],
    observe: "Look for reasoning, strategies, and confidence explaining a solution.",
    minAge: 60,
  },
  {
    id: "space-story",
    title: "A Journey to Space",
    subject: "Language",
    description: "Read, imagine, and retell an out-of-this-world adventure.",
    minutes: 20,
    skill: "Reading comprehension",
    materials: ["A space-themed book", "Paper"],
    steps: [
      "Read one short passage together.",
      "Ask what happened first, next, and last.",
      "Draw a scene or tell a new ending.",
      "Talk about one new word from the story.",
    ],
    observe: "Notice understanding, new vocabulary, and thoughtful questions.",
    minAge: 60,
  },
];
export const resources: Resource[] = [
  {
    id: "everyday-discoveries",
    title: "Everyday Discoveries",
    type: "Activity sheet",
    subject: "Science",
    description: "Five little invitations to explore the world at home.",
    pages: 6,
    language: "English",
  },
  {
    id: "first-words",
    title: "Our First Words",
    type: "Flashcards",
    subject: "Language",
    description: "Familiar objects for naming, pointing, and conversation.",
    pages: 8,
    language: "English",
  },
  {
    id: "hindi-rhymes",
    title: "Little Hindi Rhymes",
    type: "Stories",
    subject: "Language",
    description: "Songs and gentle rhymes to enjoy together.",
    pages: 5,
    language: "Hindi",
  },
  {
    id: "sensory-play",
    title: "A Week of Sensory Play",
    type: "Workbook",
    subject: "Creativity",
    description: "Parent-led, supervised explorations for curious minds.",
    pages: 12,
    language: "English",
  },
  {
    id: "number-practice",
    title: "Everyday Number Stories",
    type: "Worksheet",
    subject: "Math",
    description: "Addition and subtraction in familiar situations.",
    pages: 4,
    language: "English",
  },
  {
    id: "nature-journal",
    title: "My Little Nature Journal",
    type: "Printables",
    subject: "Science",
    description: "A place to collect observations and ask questions.",
    pages: 10,
    language: "English",
  },
];
export const milestones = [
  {
    id: "familiar-voice",
    title: "Responding to a familiar voice",
    subject: "Language",
    date: "Today",
    description: "Anvi turned toward your voice during story time.",
    skill: "Listening & attention",
  },
  {
    id: "purposeful-reaching",
    title: "Reaching with purpose",
    subject: "Movement",
    date: "Yesterday",
    description: "Reached for a favourite toy during floor play.",
    skill: "Reaching & coordination",
  },
  {
    id: "curious-explorer",
    title: "A curious little explorer",
    subject: "Science",
    date: "This week",
    description: "Noticed what happened when a floating object moved.",
    skill: "Cause & effect",
  },
];
export const assessments = [
  {
    id: "listening-observation",
    title: "Listening & Connection",
    subject: "Language",
    type: "Observation",
    status: "Completed",
    date: "Sep 14",
    score: null,
  },
  {
    id: "movement-observation",
    title: "Movement in Everyday Play",
    subject: "Movement",
    type: "Practical assessment",
    status: "Upcoming",
    date: "Sep 18",
    score: null,
  },
  {
    id: "math-check-in",
    title: "Numbers in Everyday Life",
    subject: "Math",
    type: "Quiz",
    status: "Completed",
    date: "Sep 12",
    score: 80,
  },
];
export function childActivities(child: Child) {
  const months = ageMonths(child.dob);
  if (months < 12) return [];
  return activities.filter((a) => (months < 60 ? a.minAge === 12 : a.minAge >= 60));
}
export function applyRecommendation(
  rec: Recommendation,
  childId: string,
  approved: boolean,
): PlanItem | null {
  if (!approved || rec.status !== "pending" || rec.childId !== childId) return null;
  return {
    id: `recommendation-${rec.id}`,
    childId,
    activityId: rec.activityId,
    day: 1,
    status: "Planned",
    note: "Parent-approved recommendation",
  };
}
export function formatAge(dob: string, now = new Date()) {
  return calculatedAge(dob, now);
}
