import { MAX_POINTS, RUBRIC_BY_ID } from '../../domain/rubric';
import type { Decision, Option, Stage } from '../../domain/types';

export function ScoreChips({ stage, option }: { stage: Stage; option: Option }) {
  return (
    <ul className="scores" aria-label="Rubric points">
      {stage.assesses.map((dimension) => {
        const points = option.scores[dimension] ?? 0;
        return (
          <li key={dimension} className={`score score--${points}`}>
            {RUBRIC_BY_ID[dimension].label}
            <strong>
              {points}/{MAX_POINTS}
            </strong>
          </li>
        );
      })}
    </ul>
  );
}

export function TradeoffReview({ stage, decision }: { stage: Stage; decision: Decision }) {
  return (
    <section className="review" aria-live="polite">
      <h3>{stage.question}</h3>
      <blockquote className="rationale">
        <span className="small muted">
          Your recorded rationale{decision.revised ? ' (revised after trade-offs were shown)' : ''}
        </span>
        {decision.rationale}
      </blockquote>

      <ul className="review__list">
        {stage.options.map((option) => {
          const chosen = option.id === decision.optionId;
          return (
            <li key={option.id} className={chosen ? 'card outcome is-chosen' : 'card outcome'}>
              {chosen && <span className="tag tag--chosen">Your choice</span>}
              <h4>{option.label}</h4>
              <dl className="tradeoff">
                <dt>Gains</dt>
                <dd>{option.upside}</dd>
                <dt>Costs</dt>
                <dd>{option.downside}</dd>
              </dl>
              <ScoreChips stage={stage} option={option} />
            </li>
          );
        })}
      </ul>

      <p className="debrief">
        <strong>Debrief.</strong> {stage.debrief}
      </p>
    </section>
  );
}
