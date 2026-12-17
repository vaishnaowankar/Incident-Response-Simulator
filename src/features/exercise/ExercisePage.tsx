import { navigate, paths } from '../../app/routes';
import type { StoreApi } from '../../app/useStore';
import { ConfirmButton } from '../../components/ConfirmButton';
import { frontierIndex, isComplete } from '../../domain/session';
import type { ScenarioPack } from '../../domain/types';
import { DecisionForm } from './DecisionForm';
import { FacilitatorPanel } from './FacilitatorPanel';
import { InjectCard } from './InjectCard';
import { StageList } from './StageList';
import { TradeoffReview } from './TradeoffReview';

export function ExercisePage({ pack, api }: { pack: ScenarioPack; api: StoreApi }) {
  const session = api.store.sessions[pack.id]!;
  const { facilitator } = api.store;
  const frontier = frontierIndex(pack, session);
  // Learners cannot read ahead; facilitators can open any stage.
  const index = facilitator ? session.stageIndex : Math.min(session.stageIndex, frontier);
  const stage = pack.stages[index]!;
  const decision = session.decisions[stage.id];
  const isLast = index === pack.stages.length - 1;
  const complete = isComplete(pack, session);

  const goTo = (stageIndex: number) => {
    api.dispatch(pack.id, { type: 'goTo', stageIndex });
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <a className="back" href={paths.briefing(pack.id)}>
            ← Briefing
          </a>
          <h1>{pack.title}</h1>
          <p className="muted">{pack.role}</p>
        </div>
        <ConfirmButton
          label="Reset exercise"
          className="button button--quiet"
          title="Reset this exercise?"
          message="Your decisions, rationales and notes for this scenario will be deleted."
          confirmLabel="Reset exercise"
          onConfirm={() => {
            api.resetSession(pack.id);
            navigate(paths.briefing(pack.id));
          }}
        />
      </div>

      <div className="exercise">
        <aside className="exercise__side">
          <StageList
            pack={pack}
            session={session}
            current={index}
            maxReachable={facilitator ? pack.stages.length - 1 : frontier}
            onSelect={goTo}
          />
        </aside>

        <div className="exercise__main">
          <p className="eyebrow">
            Stage {index + 1} of {pack.stages.length}
          </p>
          <h2 className="stage-title">{stage.title}</h2>
          <InjectCard inject={stage.inject} />

          {decision ? (
            <TradeoffReview stage={stage} decision={decision} />
          ) : (
            <DecisionForm
              key={stage.id}
              stage={stage}
              onCommit={(optionId, rationale) =>
                api.dispatch(pack.id, {
                  type: 'decide',
                  stageId: stage.id,
                  optionId,
                  rationale,
                  at: new Date().toISOString(),
                })
              }
            />
          )}

          {facilitator && (
            <FacilitatorPanel
              key={stage.id}
              stage={stage}
              observation={session.observations[stage.id] ?? ''}
              decided={decision !== undefined}
              onObserve={(text) =>
                api.dispatch(pack.id, { type: 'observe', stageId: stage.id, text })
              }
              onReopen={() => api.dispatch(pack.id, { type: 'reopen', stageId: stage.id })}
            />
          )}

          <nav className="actions actions--between" aria-label="Stage navigation">
            <button
              type="button"
              className="button"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              Previous
            </button>
            {!isLast && (
              <button
                type="button"
                className="button button--primary"
                disabled={!decision && !facilitator}
                onClick={() => goTo(index + 1)}
              >
                Next inject
              </button>
            )}
            {isLast && (
              <a
                className={`button button--primary${complete || facilitator ? '' : ' is-disabled'}`}
                href={complete || facilitator ? paths.report(pack.id) : undefined}
                aria-disabled={!complete && !facilitator}
              >
                After-action report
              </a>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
