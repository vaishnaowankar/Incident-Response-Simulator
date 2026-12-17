import { describe, expect, it } from 'vitest';
import { parseRoute } from '../src/app/routes';
import { findPack } from '../src/content';
import { SAMPLE_SESSION } from '../src/content/sampleSession';
import { reportToMarkdown } from '../src/domain/report';
import { ratingFor, scoreSession } from '../src/domain/scoring';
import { createSession, frontierIndex, sessionReducer } from '../src/domain/session';
import { EMPTY_STORE, parseStore } from '../src/storage/store';

const pack = findPack('push-fatigue')!;
const fresh = createSession(pack.id, '  Team A ', '2026-01-01T00:00:00.000Z');
const decide = {
  type: 'decide',
  stageId: 'call',
  optionId: 'revoke',
  rationale: 'Cut off the live session first.',
  at: '2026-01-01T00:05:00.000Z',
} as const;

describe('session', () => {
  it('records a decision and unlocks the next stage', () => {
    const next = sessionReducer(fresh, decide);
    expect(next.decisions.call?.optionId).toBe('revoke');
    expect(frontierIndex(pack, next)).toBe(1);
  });

  it('rejects a decision without a rationale', () => {
    expect(sessionReducer(fresh, { ...decide, rationale: '   ' })).toBe(fresh);
  });

  it('locks a committed decision', () => {
    const once = sessionReducer(fresh, decide);
    expect(sessionReducer(once, { ...decide, optionId: 'watch' })).toBe(once);
  });

  it('flags a decision that was reopened', () => {
    const once = sessionReducer(fresh, decide);
    const reopened = sessionReducer(once, { type: 'reopen', stageId: 'call' });
    expect(sessionReducer(reopened, decide).decisions.call?.revised).toBe(true);
  });
});

describe('scoring', () => {
  it('returns no score before any decision', () => {
    expect(scoreSession(pack, fresh).overall).toBeNull();
  });

  it('divides points earned by points available', () => {
    const score = scoreSession(pack, sessionReducer(fresh, decide));
    expect(score.dimensions.map((d) => d.percent)).toEqual([100, 100, null, null]);
    expect(score.overall).toBe(100);
  });

  it('maps percentages to bands', () => {
    expect([90, 70, 50, 10].map(ratingFor)).toEqual([
      'Strong',
      'Sound',
      'Developing',
      'Needs work',
    ]);
  });
});

describe('report', () => {
  it('includes decisions, rationale and improvement actions', () => {
    const markdown = reportToMarkdown(pack, SAMPLE_SESSION);
    expect(markdown).toContain(SAMPLE_SESSION.decisions.notify!.rationale);
    expect(markdown).toContain('**Stronger alternative:**');
    expect(markdown).toContain('**Communication:**');
  });
});

describe('storage', () => {
  it('ignores corrupt or outdated data', () => {
    expect(parseStore('not json')).toEqual(EMPTY_STORE);
    const stale = { sessions: { x: { ...fresh, packId: 'removed-pack' } } };
    expect(parseStore(JSON.stringify(stale)).sessions).toEqual({});
  });

  it('round-trips a valid session', () => {
    const raw = JSON.stringify({ facilitator: true, sessions: { [pack.id]: fresh } });
    expect(parseStore(raw)).toEqual({ facilitator: true, sessions: { [pack.id]: fresh } });
  });
});

describe('routes', () => {
  it('parses known paths and falls back to the library', () => {
    expect(parseRoute('#/run/push-fatigue')).toEqual({ name: 'exercise', packId: 'push-fatigue' });
    expect(parseRoute('#/rubric')).toEqual({ name: 'rubric' });
    expect(parseRoute('#/nonsense')).toEqual({ name: 'library' });
  });
});
