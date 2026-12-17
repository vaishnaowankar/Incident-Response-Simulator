import type { ScenarioPack, Session } from '../../domain/types';

interface Props {
  pack: ScenarioPack;
  session: Session;
  current: number;
  maxReachable: number;
  onSelect: (index: number) => void;
}

export function StageList({ pack, session, current, maxReachable, onSelect }: Props) {
  return (
    <ol className="stage-list" aria-label="Stages">
      {pack.stages.map((stage, i) => {
        const done = Boolean(session.decisions[stage.id]);
        const locked = i > maxReachable;
        return (
          <li key={stage.id}>
            <button
              type="button"
              className={done ? 'stage-list__item is-done' : 'stage-list__item'}
              aria-current={i === current ? 'step' : undefined}
              disabled={locked}
              onClick={() => onSelect(i)}
            >
              <span className="stage-list__marker" aria-hidden="true">
                {done ? '✓' : i + 1}
              </span>
              <span>
                {locked ? `Stage ${i + 1}` : stage.title}
                <span className="visually-hidden">{done ? ' (decided)' : ''}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
