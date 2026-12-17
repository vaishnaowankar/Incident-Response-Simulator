/** Pure scoring functions. No hidden factors: points earned over points available. */

import { MAX_POINTS, RUBRIC, TARGET_PERCENT } from './rubric';
import type { Dimension, Option, ScenarioPack, Session, Stage } from './types';

export interface DimensionResult {
  id: Dimension;
  earned: number;
  possible: number;
  /** Null when no decided stage assessed this dimension. */
  percent: number | null;
}

export interface ScoreResult {
  dimensions: DimensionResult[];
  overall: number | null;
  decided: number;
  total: number;
}

export function optionTotal(option: Option): number {
  return Object.values(option.scores).reduce<number>((sum, points) => sum + points, 0);
}

/** The highest-scoring option; the first one wins a tie. */
export function strongestOption(stage: Stage): Option {
  return stage.options.reduce((best, o) => (optionTotal(o) > optionTotal(best) ? o : best));
}

export function chosenOption(stage: Stage, session: Session): Option | undefined {
  const decision = session.decisions[stage.id];
  return stage.options.find((o) => o.id === decision?.optionId);
}

export function scoreSession(pack: ScenarioPack, session: Session): ScoreResult {
  const dimensions = RUBRIC.map(({ id }): DimensionResult => {
    let earned = 0;
    let possible = 0;
    for (const stage of pack.stages) {
      const option = chosenOption(stage, session);
      if (!option || !stage.assesses.includes(id)) continue;
      earned += option.scores[id] ?? 0;
      possible += MAX_POINTS;
    }
    return { id, earned, possible, percent: possible ? Math.round((earned / possible) * 100) : null };
  });

  let weighted = 0;
  let weights = 0;
  dimensions.forEach((result, index) => {
    if (result.percent === null) return;
    const weight = RUBRIC[index]!.weight;
    weighted += result.percent * weight;
    weights += weight;
  });

  return {
    dimensions,
    overall: weights ? Math.round(weighted / weights) : null,
    decided: pack.stages.filter((s) => chosenOption(s, session)).length,
    total: pack.stages.length,
  };
}

export function ratingFor(percent: number): string {
  if (percent >= 85) return 'Strong';
  if (percent >= TARGET_PERCENT - 10) return 'Sound';
  if (percent >= 45) return 'Developing';
  return 'Needs work';
}
