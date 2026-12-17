/**
 * A finished example run of the "push-fatigue" pack, with deliberately mixed
 * choices so the after-action report shows both strengths and gaps.
 */

import type { Session } from '../domain/types';

const at = (time: string) => `2026-01-13T${time}:00.000Z`;

export const SAMPLE_SESSION: Session = {
  packId: 'push-fatigue',
  participant: 'Sample team (Blue)',
  startedAt: at('09:00'),
  stageIndex: 3,
  decisions: {
    call: {
      optionId: 'revoke',
      rationale: 'The attacker may hold a live session, and we need the sign-in source before it ages out.',
      decidedAt: at('09:05'),
      revised: false,
    },
    rule: {
      optionId: 'record',
      rationale: 'We want the rule as evidence, and other staff may have had the same prompts.',
      decidedAt: at('09:11'),
      revised: false,
    },
    notify: {
      optionId: 'all-staff',
      rationale: 'We thought a company-wide warning was the fastest way to stop further approvals.',
      decidedAt: at('09:18'),
      revised: false,
    },
    restore: {
      optionId: 'now',
      rationale: 'Month-end pressure; the password has already been changed.',
      decidedAt: at('09:24'),
      revised: false,
    },
  },
  reopened: [],
  observations: {
    notify: 'The team did not ask who had received the outgoing messages until prompted.',
  },
  reflection:
    'We were strong on technical containment but forgot the suppliers and rushed recovery under business pressure.',
  isSample: true,
};
