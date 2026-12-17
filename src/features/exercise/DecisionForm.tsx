import { useState, type FormEvent } from 'react';
import { MIN_RATIONALE_LENGTH } from '../../domain/session';
import type { Stage } from '../../domain/types';

interface Props {
  stage: Stage;
  onCommit: (optionId: string, rationale: string) => void;
}

export function DecisionForm({ stage, onCommit }: Props) {
  const [optionId, setOptionId] = useState('');
  const [rationale, setRationale] = useState('');
  const ready = optionId !== '' && rationale.trim().length >= MIN_RATIONALE_LENGTH;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (ready) onCommit(optionId, rationale);
  };

  return (
    <form className="decision" onSubmit={submit}>
      <fieldset>
        <legend>{stage.question}</legend>
        {stage.options.map((option) => (
          <label key={option.id} className="choice">
            <input
              type="radio"
              name={`stage-${stage.id}`}
              value={option.id}
              checked={optionId === option.id}
              onChange={() => setOptionId(option.id)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Why this action?</span>
        <textarea
          rows={3}
          maxLength={1000}
          value={rationale}
          aria-describedby="rationale-hint"
          placeholder="What are you protecting, what do you know, and what are you accepting?"
          onChange={(e) => setRationale(e.target.value)}
        />
        <span id="rationale-hint" className="muted small">
          At least {MIN_RATIONALE_LENGTH} characters. Once committed, the decision is locked and the
          trade-offs are shown.
        </span>
      </label>

      <button type="submit" className="button button--primary" disabled={!ready}>
        Commit decision
      </button>
    </form>
  );
}
