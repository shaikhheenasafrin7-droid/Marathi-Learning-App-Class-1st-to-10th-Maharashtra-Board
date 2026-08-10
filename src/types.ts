export type GradeLevel =
  | 'Class 1'
  | 'Class 2'
  | 'Class 3'
  | 'Class 4'
  | 'Class 5'
  | 'Class 6'
  | 'Class 7'
  | 'Class 8'
  | 'Class 9'
  | 'Class 10';

export interface KidsAlphabetItem {
  letter: string;
  type: 'swar' | 'vyanjan';
  wordMarathi: string;
  wordEnglish: string;
  emoji: string;
  exampleSentence: string;
}

export interface KidsRhymeItem {
  id: string;
  grade: GradeLevel;
  title: string;
  marathiTitle: string;
  category: 'बालगीत' | 'कविता' | 'गाणे';
  emoji: string;
  lines: string[];
  englishTranslation: string;
  moralOrTheme: string;
}

export interface KidsStoryItem {
  id: string;
  grade: GradeLevel;
  title: string;
  marathiTitle: string;
  moral: string;
  moralEnglish: string;
  emoji: string;
  slides: {
    step: number;
    textMarathi: string;
    textEnglish: string;
    emoji: string;
  }[];
}

export type CategoryType = 'literature' | 'grammar' | 'writing_skills' | 'vocabulary';

export interface MeaningItem {
  word: string;
  meaning: string;
  englishMeaning: string;
}

export interface LiteratureLesson {
  id: string;
  grade: GradeLevel;
  title: string;
  marathiTitle: string;
  author: string;
  type: 'poem' | 'prose' | 'rapid_reading';
  unit: string;
  summary: string;
  summaryEnglish: string;
  contentLines: {
    lineNo: number;
    text: string;
    marathiMeaning?: string;
    englishMeaning?: string;
    difficultWords?: { word: string; meaning: string }[];
    literaryNote?: string;
  }[];
  meanings: MeaningItem[];
  keyTakeaways: string[];
  audioUrl?: string;
  estimatedMinutes: number;
}

export interface GrammarTopic {
  id: string;
  grade: GradeLevel;
  title: string;
  marathiTitle: string;
  category: 'Samas' | 'Prayog' | 'Shabdasiddhi' | 'SentenceTypes' | 'Alankar' | 'Vakprachar';
  description: string;
  rules: {
    ruleTitle: string;
    explanation: string;
    examples: { marathi: string; breakdown: string }[];
  }[];
  formulaKey?: string;
  interactiveToolType?: 'samas_finder' | 'prayog_finder' | 'sentence_converter' | 'alankar_checker';
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionEnglish?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  explanationEnglish?: string;
  category: string;
  grade: GradeLevel;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface WritingSkillItem {
  id: string;
  grade: GradeLevel;
  title: string;
  marathiTitle: string;
  type: 'Letter' | 'News' | 'Story' | 'Essay' | 'Appreciation';
  format: string[];
  sampleTitle: string;
  sampleBody: string;
  tips: string[];
}

export interface ChapterIndexItem {
  id: string;
  grade: GradeLevel;
  chapterNumber: number;
  part: 'भाग १' | 'भाग २' | 'भाग ३' | 'भाग ४';
  title: string;
  marathiTitle: string;
  author: string;
  type: 'poem' | 'prose' | 'rapid_reading';
  typeMarathi: 'कविता' | 'गद्य (पाठ)' | 'स्थूलवाचन';
  marksWeightage?: string;
  summary: string;
  summaryEnglish: string;
  hasAudioLesson: boolean;
  lessonId?: string;
}

export interface UserProgress {
  selectedGrade: GradeLevel;
  xp: number;
  coins: number;
  level: number;
  streakDays: number;
  lastActiveDate: string;
  completedLessons: string[];
  completedQuizzes: string[];
  quizScores: Record<string, { score: number; total: number; percentage: number }>;
  badges: string[];
  dailyGoal: {
    targetMinutes: number;
    completedMinutes: number;
  };
}

export interface Badge {
  id: string;
  title: string;
  marathiTitle: string;
  description: string;
  icon: string;
  unlocked: boolean;
  requiredXp: number;
}
