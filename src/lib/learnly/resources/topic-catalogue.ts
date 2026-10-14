import type { AgeBandId } from "../ages";
import { englishTopics, hindiTopics, sanskritTopics } from "./topics-language";
import { mathTopics, scienceTopics } from "./topics-stem";
import { socialTopics, creativeTopics, lifeTopics, movementTopics } from "./topics-everyday";
import type { AgeTopics, CatalogueTopic, TopicMode } from "./topic-model";

export const materialSubjects = ["Language", "Math", "Science", "Social Studies", "Creativity", "Movement", "Life Skills"];
const domains: Record<string, AgeTopics> = {
  Math: mathTopics, Mathematics: mathTopics, Science: scienceTopics,
  "Social Studies": socialTopics, Creativity: creativeTopics, "Creative Arts": creativeTopics,
  Movement: movementTopics, "Life Skills": lifeTopics,
};
const languageTopics: Record<string, AgeTopics> = {
  English: englishTopics, Hindi: hindiTopics, Sanskrit: sanskritTopics,
};
const modes: Record<string, TopicMode> = {
  "Tracing sheet": "trace", "Colouring sheet": "visual", "Matching activity": "match",
  Flashcards: "match", "Story activity": "story", "Science activity": "investigate",
  "Experiment sheet": "investigate", "Project sheet": "project",
};

function tracingTopics(age: AgeBandId, subject: string, language: string): CatalogueTopic[] {
  const topic = (value: string, skills: string[]): CatalogueTopic => ({ value, skills, modes: ["trace"] });
  if (!["Language", "Math", "Mathematics", "Creativity", "Creative Arts", "Movement"].includes(subject)) return [];
  if (age === "1-2" || age === "2-3") {
    const labels = language === "English"
      ? ["Wide pre-writing paths", "Straight paths", "Curved paths", "Zigzag paths", "Round paths", "Up-and-down paths"]
      : language === "Hindi"
        ? ["बड़ी रेखाएँ", "सीधी रेखाएँ", "घुमावदार रेखाएँ", "टेढ़ी-मेढ़ी रेखाएँ", "गोल पथ", "ऊपर-नीचे पथ"]
        : ["रेखा परिचय", "सरल रेखा पथ", "वक्र रेखा पथ", "दिशा पथ", "वृत्त पथ", "गति पथ"];
    const skills = language === "English"
      ? ["Supervised finger movement", "Follow a broad path with an adult", "Notice a path's direction"]
      : language === "Hindi"
        ? ["बड़े के साथ उँगली चलाना", "चौड़े पथ का अनुसरण करना", "रेखा की दिशा देखना"]
        : ["बड़े के साथ पथ देखना", "संकेत से उँगली चलाना", "रेखा के मोड़ पर ध्यान देना"];
    return labels.map((label) => topic(label, skills));
  }
  if (subject === "Language") {
    return language === "English"
      ? ["A", "B", "C", "D", "E"].map((letter) => topic(`Letter ${letter}`, ["Letter recognition", "Letter tracing", "Letter formation"]))
      : ["अ", "आ", "इ", "ई", "उ", "क", "म"].map((letter) => topic(`अक्षर ${letter}`, language === "Hindi"
        ? ["अक्षर पहचान", "अक्षर लेखन", "रेखा और मोड़ का अभ्यास"]
        : ["वर्ण पहचान", "वर्ण लेखन", "वर्ण की ध्वनि और रूप जोड़ना"]));
  }
  if (subject === "Math" || subject === "Mathematics")
    return ["1", "2", "3", "4", "5"].map((n) => topic(`Number ${n}`, ["Number recognition", "Number formation", "Consistent numeral direction"]));
  return ["Straight-line designs", "Curved-line designs", "Repeated line patterns"].map((v) => topic(v, ["Controlled line movement", "Follow direction changes", "Repeat a visual pattern"]));
}

export function catalogueChoices(age: AgeBandId, subject: string, language: string, type: string): CatalogueTopic[] {
  if (type === "Tracing sheet") return tracingTopics(age, subject, language);
  const catalogue = subject === "Language" ? languageTopics[language] : domains[subject];
  const mode = modes[type];
  return (catalogue?.[age] ?? []).filter((t) => !mode || t.modes.includes(mode));
}