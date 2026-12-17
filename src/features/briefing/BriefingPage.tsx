import { useState, type FormEvent } from 'react';
import { navigate, paths } from '../../app/routes';
import type { StoreApi } from '../../app/useStore';
import { ConfirmButton } from '../../components/ConfirmButton';
import { createSession, isComplete } from '../../domain/session';
import type { ScenarioPack } from '../../domain/types';

export function BriefingPage({ pack, api }: { pack: ScenarioPack; api: StoreApi }) {
  const session = api.store.sessions[pack.id];
  const [participant, setParticipant] = useState('');

  const start = (event: FormEvent) => {
    event.preventDefault();
    api.putSession(createSession(pack.id, participant, new Date().toISOString()));
    navigate(paths.exercise(pack.id));
  };

  return (
    <div className="narrow">
      <a className="back" href={paths.library}>
        ← All scenarios
      </a>
      <p className="muted small">
        {pack.difficulty} · about {pack.minutes} minutes · {pack.stages.length} stages
      </p>
      <h1>{pack.title}</h1>
      <p className="lead">{pack.summary}</p>

      <section className="card stack">
        <div>
          <h2>Your role</h2>
          <p>{pack.role}</p>
        </div>
        <div>
          <h2>Situation</h2>
          <p>{pack.briefing}</p>
        </div>
        <div>
          <h2>You will practise</h2>
          <ul>
            {pack.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      {session ? (
        <div className="card">
          <p>
            You have {isComplete(pack, session) ? 'completed' : 'started'} this exercise
            {session.isSample ? ' (sample answers loaded)' : ''}.
          </p>
          <div className="actions">
            <a className="button button--primary" href={paths.exercise(pack.id)}>
              {isComplete(pack, session) ? 'Review stages' : 'Resume'}
            </a>
            <a className="button" href={paths.report(pack.id)}>
              After-action report
            </a>
            <ConfirmButton
              label="Reset"
              className="button button--quiet"
              title="Reset this exercise?"
              message="Your decisions, rationales and notes for this scenario will be deleted."
              confirmLabel="Reset exercise"
              onConfirm={() => api.resetSession(pack.id)}
            />
          </div>
        </div>
      ) : (
        <form className="card" onSubmit={start}>
          <label className="field">
            <span>
              Name or team <span className="muted">(optional, shown on the report)</span>
            </span>
            <input
              type="text"
              value={participant}
              maxLength={80}
              onChange={(e) => setParticipant(e.target.value)}
            />
          </label>
          <button type="submit" className="button button--primary">
            Start exercise
          </button>
        </form>
      )}
    </div>
  );
}
