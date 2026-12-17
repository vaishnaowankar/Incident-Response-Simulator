import { MAX_POINTS, RUBRIC, TARGET_PERCENT } from '../../domain/rubric';

export function RubricPage() {
  return (
    <div className="narrow">
      <h1>Scoring rubric</h1>
      <p className="lead">
        Each option earns 0 to {MAX_POINTS} points in the dimensions its stage assesses.
      </p>
      <section className="card">
        <h2>How totals work</h2>
        <ul>
          <li>Dimension score = points earned ÷ points available on the stages you decided.</li>
          <li>Overall score = weighted average of the assessed dimensions. All weights are equal.</li>
          <li>
            Bands: 85% and above Strong, {TARGET_PERCENT - 10}% Sound, 45% Developing, below that
            Needs work.
          </li>
          <li>A dimension under {TARGET_PERCENT}% adds an improvement action to the report.</li>
          <li>Your written rationale is recorded for discussion. It is not machine scored.</li>
        </ul>
      </section>

      {RUBRIC.map((dimension) => (
        <section key={dimension.id} className="card">
          <h2>{dimension.label}</h2>
          <p>{dimension.question}</p>
          <dl className="levels">
            {dimension.levels.map((text, points) => (
              <div key={text}>
                <dt>{points}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
