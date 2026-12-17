/** Core data model. Scenario packs are plain data that satisfies these types. */

export type Dimension = 'containment' | 'evidence' | 'communication' | 'recovery';

export type Category = 'compromised-account' | 'lost-laptop' | 'endpoint-alert';

export type Difficulty = 'Introductory' | 'Intermediate' | 'Advanced';

/** Points awarded per dimension, 0 (harmful or absent) to 3 (strong). */
export type Scores = Partial<Record<Dimension, 0 | 1 | 2 | 3>>;

export interface Option {
  id: string;
  label: string;
  /** What this choice gets you. */
  upside: string;
  /** What this choice costs or risks. */
  downside: string;
  scores: Scores;
}

export interface Inject {
  /** Fictional wall-clock time, e.g. "Mon 09:14". */
  time: string;
  /** How the information arrives, e.g. "SIEM alert" or "Phone call". */
  channel: string;
  from: string;
  message: string;
}

export interface Stage {
  id: string;
  title: string;
  inject: Inject;
  question: string;
  /** Dimensions assessed here. Every option must score each of them. */
  assesses: Dimension[];
  options: Option[];
  /** Explanation shown after the learner commits. */
  debrief: string;
  /** Visible in facilitator mode only. */
  discussion: string[];
}

export interface ScenarioPack {
  id: string;
  category: Category;
  title: string;
  summary: string;
  difficulty: Difficulty;
  minutes: number;
  /** The learner's role in the fiction. */
  role: string;
  briefing: string;
  objectives: string[];
  stages: Stage[];
}

export interface Decision {
  optionId: string;
  rationale: string;
  decidedAt: string;
  /** True when the decision was reopened after trade-offs had been shown. */
  revised: boolean;
}

export interface Session {
  packId: string;
  participant: string;
  startedAt: string;
  stageIndex: number;
  decisions: Record<string, Decision>;
  /** Stage ids whose decision was reopened by a facilitator. */
  reopened: string[];
  observations: Record<string, string>;
  reflection: string;
  isSample: boolean;
}
