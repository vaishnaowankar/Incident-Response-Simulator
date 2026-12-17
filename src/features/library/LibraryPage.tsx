import { useState } from 'react';
import { navigate, paths } from '../../app/routes';
import type { StoreApi } from '../../app/useStore';
import { ConfirmButton } from '../../components/ConfirmButton';
import { CATEGORIES, PACKS } from '../../content';
import { SAMPLE_SESSION } from '../../content/sampleSession';
import type { Category } from '../../domain/types';
import { PackCard } from './PackCard';

export function LibraryPage({ api }: { api: StoreApi }) {
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const { sessions } = api.store;
  const visible = CATEGORIES.filter((c) => filter === 'all' || c.id === filter);

  const loadSample = () => {
    api.putSession(SAMPLE_SESSION);
    navigate(paths.report(SAMPLE_SESSION.packId));
  };
  const existing = sessions[SAMPLE_SESSION.packId];
  const wouldOverwrite = existing !== undefined && !existing.isSample;

  return (
    <>
      <section className="intro">
        <div>
          <h1>Practise the call before it is real</h1>
          <p className="lead">
            Work through a fictional incident one inject at a time. Choose an action, record why, and
            see the trade-offs scored against an open rubric.
          </p>
        </div>
        <div className="actions">
          {wouldOverwrite ? (
            <ConfirmButton
              label="View sample exercise"
              title="Replace your progress?"
              message="The sample uses “The 2 a.m. Approval” and will replace your saved answers for it."
              confirmLabel="Replace and view"
              onConfirm={loadSample}
            />
          ) : (
            <button type="button" className="button" onClick={loadSample}>
              View sample exercise
            </button>
          )}
          {Object.keys(sessions).length > 0 && (
            <ConfirmButton
              label="Reset all progress"
              className="button button--quiet"
              title="Reset all exercises?"
              message="This deletes every saved answer, rationale and note in this browser."
              confirmLabel="Delete everything"
              onConfirm={api.resetAll}
            />
          )}
        </div>
      </section>

      <div className="filters" role="group" aria-label="Filter by incident type">
        {[{ id: 'all' as const, label: 'All' }, ...CATEGORIES].map((c) => (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {visible.map((category) => (
        <section key={category.id} className="category" aria-labelledby={category.id}>
          <header className="category__head">
            <h2 id={category.id}>{category.label}</h2>
            <p className="muted">{category.description}</p>
          </header>
          <ul className="card-grid">
            {PACKS.filter((p) => p.category === category.id).map((pack) => (
              <PackCard key={pack.id} pack={pack} session={sessions[pack.id]} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
