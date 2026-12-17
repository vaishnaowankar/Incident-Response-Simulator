# Authoring scenarios

A pack is one TypeScript file at `src/content/packs/<category>/<name>.ts` with a default export.
It is picked up automatically.

## Template

```ts
import type { ScenarioPack } from '../../../domain/types';

const pack: ScenarioPack = {
  id: 'my-scenario',                 // unique, kebab-case
  category: 'endpoint-alert',        // or 'compromised-account' | 'lost-laptop'
  title: 'Short memorable title',
  summary: 'One sentence.',
  difficulty: 'Introductory',        // or 'Intermediate' | 'Advanced'
  minutes: 20,
  role: 'Who the learner is.',
  briefing: 'What they know at the start.',
  objectives: ['What they will practise.'],
  stages: [
    {
      id: 'first',
      title: 'Stage title',
      inject: { time: 'Mon 09:00', channel: 'Alert', from: 'Monitoring', message: 'What happened.' },
      question: 'What do you do?',
      assesses: ['containment', 'evidence'],
      options: [
        {
          id: 'a',
          label: 'An action',
          upside: 'What it gains.',
          downside: 'What it costs.',
          scores: { containment: 3, evidence: 2 },
        },
        // at least one more
      ],
      debrief: 'The learning point.',
      discussion: ['A question for the room.'],
    },
    // Across all stages, assess all four dimensions at least once.
  ],
};

export default pack;
```

## Rules checked by `npm test`

- Unique pack, stage and option ids.
- Every option scores exactly the dimensions in `assesses`.
- At least two options per stage.
- Each pack assesses all four dimensions.

## Writing good stages

- Make every option something a reasonable person might do.
- Give the strongest option a real cost, and the weaker ones a real attraction.
- Vary which position holds the strongest option, and keep labels similar in length where possible.
- Score using the level descriptions in [`rubric.ts`](../src/domain/rubric.ts).
- Keep everything fictional: no real organisations, people, addresses or indicators.
- Describe decisions, not commands. Do not include exploit steps.

Changing a stage or option `id` invalidates saved progress for that pack.
