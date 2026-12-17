# Scoring

Source of truth: [`rubric.ts`](../src/domain/rubric.ts) and [`scoring.ts`](../src/domain/scoring.ts).
The app shows the same rubric on its **Rubric** page.

1. Each stage lists the dimensions it assesses.
2. Each option has 0 to 3 points in each of those dimensions.
3. Dimension score = points earned ÷ (3 × decided stages that assess it).
4. Overall = weighted mean of assessed dimensions (weights are equal by default).

| Overall | Band |
| --- | --- |
| 85 to 100 | Strong |
| 65 to 84 | Sound |
| 45 to 64 | Developing |
| 0 to 44 | Needs work |

A dimension below 75% adds its improvement action to the report. A stage where a higher-scoring
option existed is listed to revisit.

Rationale is recorded for people to discuss. It is not scored automatically. Points reflect the
author's judgement for that fictional situation, so challenging them in the debrief is a good use
of time.
