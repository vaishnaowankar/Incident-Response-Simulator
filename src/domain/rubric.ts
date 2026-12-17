import type { Dimension } from './types';

export interface DimensionRubric {
  id: Dimension;
  label: string;
  question: string;
  /** Relative weight in the overall score. */
  weight: number;
  /** Descriptor for 0, 1, 2 and 3 points. */
  levels: [string, string, string, string];
  /** Suggested follow-up when this dimension scores below target. */
  improvement: string;
}

export const MAX_POINTS = 3;

/** Dimension scores below this percentage produce an improvement action. */
export const TARGET_PERCENT = 75;

export const RUBRIC: DimensionRubric[] = [
  {
    id: 'containment',
    label: 'Containment',
    question: 'Did the action limit further harm, in proportion to the evidence?',
    weight: 1,
    levels: [
      'Leaves the threat free to continue, or makes it worse.',
      'Partial or slow; significant exposure remains.',
      'Stops the main path but leaves a gap or causes avoidable disruption.',
      'Prompt, proportionate and covers the realistic paths.',
    ],
    improvement:
      'Write a containment checklist for this incident type, including who may authorise disruptive steps out of hours.',
  },
  {
    id: 'evidence',
    label: 'Evidence preservation',
    question: 'Could you still explain what happened afterwards?',
    weight: 1,
    levels: [
      'Destroys or overwrites key evidence.',
      'Evidence survives by luck; nothing is deliberately captured.',
      'Captures the main artefacts but misses context, timing or custody.',
      'Preserves volatile and long-term evidence and records who did what, when.',
    ],
    improvement:
      'Agree what to capture before changing anything, check log retention periods, and keep a timestamped decision log.',
  },
  {
    id: 'communication',
    label: 'Communication',
    question: 'Did the right people learn the right facts in time?',
    weight: 1,
    levels: [
      'Silent, misleading, or shares sensitive detail with the wrong audience.',
      'Late or vague; key stakeholders are left out.',
      'Reaches the main people but lacks facts, ownership or next update.',
      'Timely, factual, need-to-know, with a named owner and next update.',
    ],
    improvement:
      'Prepare an escalation matrix and short message templates that separate confirmed facts from unknowns.',
  },
  {
    id: 'recovery',
    label: 'Recovery',
    question: 'Does the action lead back to a safe, verified normal?',
    weight: 1,
    levels: [
      'Restores access or service while the cause remains.',
      'Restores work but skips verification.',
      'Verifies the immediate issue but not monitoring or root cause.',
      'Restores from a trusted state, verifies, monitors and fixes the cause.',
    ],
    improvement:
      'Define exit criteria for recovery: what must be verified, who signs off, and how long to monitor.',
  },
];

export const RUBRIC_BY_ID = Object.fromEntries(RUBRIC.map((d) => [d.id, d])) as Record<
  Dimension,
  DimensionRubric
>;
