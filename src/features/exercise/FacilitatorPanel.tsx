import { strongestOption } from '../../domain/scoring';
import type { Stage } from '../../domain/types';
import { DiscussionTimer } from './DiscussionTimer';
import { ScoreChips } from './TradeoffReview';

interface Props {
  stage: Stage;
  observation: string;
  decided: boolean;
  onObserve: (text: string) => void;
  onReopen: () => void;
}

export function FacilitatorPanel({ stage, observation, decided, onObserve, onReopen }: Props) {
  const strongest = strongestOption(stage);

  return (
    <section className="facilitator" aria-label="Facilitator tools">
      <header className="facilitator__head">
        <h3>Facilitator</h3>
        <DiscussionTimer />
      </header>

      <h4>Discussion prompts</h4>
      <ul>
        {stage.discussion.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ul>

      <details>
        <summary>Show answer key (hide your screen first)</summary>
        <p>
          <strong>Strongest option:</strong> {strongest.label}
        </p>
        <ScoreChips stage={stage} option={strongest} />
        <p>{stage.debrief}</p>
      </details>

      <label className="field">
        <span>Observations for the report</span>
        <textarea rows={2} value={observation} onChange={(e) => onObserve(e.target.value)} />
      </label>

      {decided && (
        <button type="button" className="button" onClick={onReopen}>
          Reopen this decision
        </button>
      )}
    </section>
  );
}
