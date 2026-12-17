import { paths } from '../../app/routes';
import { scoreSession } from '../../domain/scoring';
import type { ScenarioPack, Session } from '../../domain/types';

function status(pack: ScenarioPack, session?: Session): string {
  if (!session) return 'Not started';
  const { decided, total, overall } = scoreSession(pack, session);
  return decided === total ? `Complete · ${overall}%` : `In progress · ${decided} of ${total}`;
}

export function PackCard({ pack, session }: { pack: ScenarioPack; session?: Session }) {
  return (
    <li className="card pack-card">
      <p className="pack-card__meta">
        <span className={`tag tag--${pack.difficulty.toLowerCase()}`}>{pack.difficulty}</span>
        <span>
          {pack.minutes} min · {pack.stages.length} stages
        </span>
      </p>
      <h3>
        <a className="pack-card__link" href={paths.briefing(pack.id)}>
          {pack.title}
        </a>
      </h3>
      <p>{pack.summary}</p>
      <p className="pack-card__status">{status(pack, session)}</p>
    </li>
  );
}
