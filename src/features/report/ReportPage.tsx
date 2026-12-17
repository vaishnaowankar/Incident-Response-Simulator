import { navigate, paths } from '../../app/routes';
import type { StoreApi } from '../../app/useStore';
import { ConfirmButton } from '../../components/ConfirmButton';
import { Meter } from '../../components/Meter';
import { buildReport, reportToMarkdown } from '../../domain/report';
import { RUBRIC_BY_ID } from '../../domain/rubric';
import { ratingFor } from '../../domain/scoring';
import type { ScenarioPack, Session } from '../../domain/types';
import { downloadText } from './download';

interface Props {
  pack: ScenarioPack;
  session: Session;
  api: StoreApi;
}

export function ReportPage({ pack, session, api }: Props) {
  const { score, timeline, strengths, actions, missed } = buildReport(pack, session);
  const complete = score.decided === score.total;

  return (
    <div className="narrow report">
      <a className="back no-print" href={paths.exercise(pack.id)}>
        ← Back to exercise
      </a>
      <p className="eyebrow">After-action report{session.isSample ? ' · sample' : ''}</p>
      <h1>{pack.title}</h1>
      <p className="muted">
        {session.participant || 'Unnamed participant'} ·{' '}
        {new Date(session.startedAt).toLocaleDateString()} · {score.decided} of {score.total} stages
      </p>
      {!complete && (
        <p className="banner">This report is partial. Scores cover decided stages only.</p>
      )}

      <div className="actions no-print">
        <button
          type="button"
          className="button button--primary"
          onClick={() => downloadText(`aar-${pack.id}.md`, reportToMarkdown(pack, session))}
        >
          Download Markdown
        </button>
        <button type="button" className="button" onClick={() => window.print()}>
          Print or save PDF
        </button>
        <ConfirmButton
          label="Reset exercise"
          className="button button--quiet"
          title="Reset this exercise?"
          message="This report and your answers will be deleted. Download it first if you need it."
          confirmLabel="Reset exercise"
          onConfirm={() => {
            api.resetSession(pack.id);
            navigate(paths.briefing(pack.id));
          }}
        />
      </div>

      <section className="card summary">
        <div className="summary__total">
          <span className="summary__figure">
            {score.overall === null ? '–' : `${score.overall}%`}
          </span>
          <span>{score.overall === null ? 'No decisions yet' : ratingFor(score.overall)}</span>
        </div>
        <div className="summary__meters">
          {score.dimensions.map((d) => (
            <Meter
              key={d.id}
              label={RUBRIC_BY_ID[d.id].label}
              percent={d.percent}
              detail={d.possible ? `${d.earned} of ${d.possible} points` : undefined}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Strengths and next actions</h2>
        <p>
          <strong>At target:</strong> {strengths.length ? strengths.join(', ') : 'none yet'}.
        </p>
        {actions.length > 0 && (
          <ul>
            {actions.map((a) => (
              <li key={a.label}>
                <strong>{a.label}:</strong> {a.action}
              </li>
            ))}
          </ul>
        )}
        {missed.length > 0 && (
          <p className="muted">
            Revisit: {missed.map((e) => e.stage.title).join(', ')}. A stronger option was available.
          </p>
        )}
      </section>

      <section>
        <h2>Decision log</h2>
        <ol className="log">
          {timeline.map(({ stage, option, decision, strongest, observation }) => (
            <li key={stage.id} className="card">
              <p className="muted small">{stage.inject.time}</p>
              <h3>{stage.title}</h3>
              <p>
                <strong>Decision:</strong> {option.label}
                {decision.revised && <em> (revised after trade-offs were shown)</em>}
              </p>
              <p>
                <strong>Rationale:</strong> {decision.rationale}
              </p>
              <p>
                <strong>Trade-off:</strong> {option.upside} {option.downside}
              </p>
              {missed.some((m) => m.stage.id === stage.id) && (
                <p className="debrief">
                  <strong>Stronger alternative:</strong> {strongest.label}
                </p>
              )}
              {observation && (
                <p>
                  <strong>Facilitator observation:</strong> {observation}
                </p>
              )}
            </li>
          ))}
        </ol>
        {timeline.length === 0 && <p className="muted">No decisions recorded yet.</p>}
      </section>

      <section>
        <h2>Reflection</h2>
        <label className="field no-print">
          <span>What would you change in your real plan or runbook?</span>
          <textarea
            rows={4}
            value={session.reflection}
            onChange={(e) => api.dispatch(pack.id, { type: 'reflect', text: e.target.value })}
          />
        </label>
        <p className="print-only">{session.reflection || 'None recorded.'}</p>
      </section>
    </div>
  );
}
