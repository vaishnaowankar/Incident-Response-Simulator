import { paths } from '../app/routes';

interface Props {
  facilitator: boolean;
  onFacilitatorChange: (on: boolean) => void;
}

export function AppHeader({ facilitator, onFacilitatorChange }: Props) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href={paths.library}>
          <img src="/favicon.svg" alt="" width="28" height="28" />
          IR Tabletop
        </a>
        <nav className="site-nav" aria-label="Main">
          <a href={paths.library}>Scenarios</a>
          <a href={paths.rubric}>Rubric</a>
        </nav>
        <label className="switch">
          <input
            type="checkbox"
            role="switch"
            checked={facilitator}
            onChange={(e) => onFacilitatorChange(e.target.checked)}
          />
          <span>Facilitator mode</span>
        </label>
      </div>
    </header>
  );
}
