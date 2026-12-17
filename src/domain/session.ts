/** Session state transitions. Every change to an exercise goes through this reducer. */

import type { ScenarioPack, Session } from './types';

export const MIN_RATIONALE_LENGTH = 10;

export type SessionAction =
  | { type: 'decide'; stageId: string; optionId: string; rationale: string; at: string }
  | { type: 'reopen'; stageId: string }
  | { type: 'goTo'; stageIndex: number }
  | { type: 'observe'; stageId: string; text: string }
  | { type: 'reflect'; text: string };

export function createSession(packId: string, participant: string, startedAt: string): Session {
  return {
    packId,
    participant: participant.trim(),
    startedAt,
    stageIndex: 0,
    decisions: {},
    reopened: [],
    observations: {},
    reflection: '',
    isSample: false,
  };
}

export function sessionReducer(session: Session, action: SessionAction): Session {
  switch (action.type) {
    case 'decide': {
      const rationale = action.rationale.trim();
      // A committed decision is final until explicitly reopened.
      if (session.decisions[action.stageId] || rationale.length < MIN_RATIONALE_LENGTH) {
        return session;
      }
      return {
        ...session,
        decisions: {
          ...session.decisions,
          [action.stageId]: {
            optionId: action.optionId,
            rationale,
            decidedAt: action.at,
            revised: session.reopened.includes(action.stageId),
          },
        },
      };
    }
    case 'reopen': {
      if (!session.decisions[action.stageId]) return session;
      const decisions = { ...session.decisions };
      delete decisions[action.stageId];
      return { ...session, decisions, reopened: [...session.reopened, action.stageId] };
    }
    case 'goTo':
      return { ...session, stageIndex: Math.max(0, action.stageIndex) };
    case 'observe':
      return {
        ...session,
        observations: { ...session.observations, [action.stageId]: action.text },
      };
    case 'reflect':
      return { ...session, reflection: action.text };
  }
}

export function isComplete(pack: ScenarioPack, session: Session): boolean {
  return pack.stages.every((stage) => session.decisions[stage.id]);
}

/** Index of the first undecided stage, or the last stage when all are decided. */
export function frontierIndex(pack: ScenarioPack, session: Session): number {
  const index = pack.stages.findIndex((stage) => !session.decisions[stage.id]);
  return index === -1 ? pack.stages.length - 1 : index;
}
