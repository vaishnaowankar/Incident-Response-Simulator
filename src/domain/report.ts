/** Builds the after-action report model and its Markdown export. */

import { RUBRIC, RUBRIC_BY_ID, TARGET_PERCENT } from './rubric';
import { chosenOption, optionTotal, ratingFor, scoreSession, strongestOption } from './scoring';
import type { Decision, Option, ScenarioPack, Session, Stage } from './types';

export interface TimelineEntry {
  stage: Stage;
  option: Option;
  decision: Decision;
  strongest: Option;
  observation: string;
}

export function buildReport(pack: ScenarioPack, session: Session) {
  const score = scoreSession(pack, session);
  const timeline: TimelineEntry[] = pack.stages.flatMap((stage) => {
    const option = chosenOption(stage, session);
    const decision = session.decisions[stage.id];
    if (!option || !decision) return [];
    return [
      {
        stage,
        option,
        decision,
        strongest: strongestOption(stage),
        observation: session.observations[stage.id]?.trim() ?? '',
      },
    ];
  });

  const strengths = score.dimensions
    .filter((d) => d.percent !== null && d.percent >= TARGET_PERCENT)
    .map((d) => RUBRIC_BY_ID[d.id].label);
  const actions = score.dimensions
    .filter((d) => d.percent !== null && d.percent < TARGET_PERCENT)
    .map((d) => ({ label: RUBRIC_BY_ID[d.id].label, action: RUBRIC_BY_ID[d.id].improvement }));
  const missed = timeline.filter((e) => optionTotal(e.option) < optionTotal(e.strongest));

  return { score, timeline, strengths, actions, missed };
}

export function reportToMarkdown(pack: ScenarioPack, session: Session): string {
  const { score, timeline, strengths, actions } = buildReport(pack, session);
  const lines: string[] = [
    `# After-action report: ${pack.title}`,
    '',
    `- Participant or team: ${session.participant || 'Not recorded'}`,
    `- Started: ${session.startedAt}`,
    `- Stages decided: ${score.decided} of ${score.total}`,
    `- Overall: ${score.overall === null ? 'n/a' : `${score.overall}% (${ratingFor(score.overall)})`}`,
  ];
  if (session.isSample) lines.push('- Note: this is the built-in sample exercise.');

  lines.push('', '## Rubric results', '', '| Dimension | Points | Score |', '| --- | --- | --- |');
  score.dimensions.forEach((d, i) => {
    lines.push(`| ${RUBRIC[i]!.label} | ${d.earned}/${d.possible} | ${d.percent ?? 'n/a'}% |`);
  });

  lines.push('', '## Decision log');
  timeline.forEach(({ stage, option, decision, strongest, observation }, i) => {
    lines.push(
      '',
      `### ${i + 1}. ${stage.title} (${stage.inject.time})`,
      '',
      `**Decision:** ${option.label}${decision.revised ? ' _(revised after trade-offs were shown)_' : ''}`,
      '',
      `**Rationale:** ${decision.rationale}`,
      '',
      `**Upside:** ${option.upside}`,
      '',
      `**Downside:** ${option.downside}`,
    );
    if (strongest.id !== option.id && optionTotal(strongest) > optionTotal(option)) {
      lines.push('', `**Stronger alternative:** ${strongest.label}`);
    }
    if (observation) lines.push('', `**Facilitator observation:** ${observation}`);
  });

  lines.push('', '## Strengths', '');
  lines.push(...(strengths.length ? strengths.map((s) => `- ${s}`) : ['- None at target yet.']));
  lines.push('', '## Improvement actions', '');
  lines.push(
    ...(actions.length
      ? actions.map((a) => `- **${a.label}:** ${a.action}`)
      : ['- All assessed dimensions met the target.']),
  );
  if (session.reflection.trim()) lines.push('', '## Reflection', '', session.reflection.trim());
  lines.push('', '_All scenarios, people and organisations in this exercise are fictional._', '');
  return lines.join('\n');
}
