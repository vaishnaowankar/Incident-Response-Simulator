interface Props {
  label: string;
  percent: number | null;
  detail?: string;
}

export function Meter({ label, percent, detail }: Props) {
  return (
    <div className="meter">
      <div className="meter__head">
        <span>{label}</span>
        <span className="meter__value">{percent === null ? 'Not assessed' : `${percent}%`}</span>
      </div>
      <div className="meter__track" aria-hidden="true">
        <div className="meter__fill" style={{ width: `${percent ?? 0}%` }} />
      </div>
      {detail && <p className="muted small">{detail}</p>}
    </div>
  );
}
