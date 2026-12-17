/** Structural checks for scenario packs. Run by the test suite. */

import { RUBRIC } from './rubric';
import type { ScenarioPack } from './types';

function duplicates(ids: string[]): string[] {
  return ids.filter((id, i) => ids.indexOf(id) !== i);
}

export function validatePack(pack: ScenarioPack): string[] {
  const errors: string[] = [];
  const fail = (message: string) => errors.push(`${pack.id}: ${message}`);

  if (!/^[a-z0-9-]+$/.test(pack.id)) fail('id must be kebab-case');
  if (pack.stages.length === 0) fail('has no stages');
  for (const id of duplicates(pack.stages.map((s) => s.id))) fail(`duplicate stage id "${id}"`);

  for (const stage of pack.stages) {
    if (stage.options.length < 2) fail(`stage "${stage.id}" needs at least two options`);
    for (const id of duplicates(stage.options.map((o) => o.id))) {
      fail(`stage "${stage.id}" has duplicate option id "${id}"`);
    }
    for (const option of stage.options) {
      const scored = Object.keys(option.scores).sort().join();
      if (scored !== [...stage.assesses].sort().join()) {
        fail(`option "${stage.id}/${option.id}" must score exactly: ${stage.assesses.join(', ')}`);
      }
    }
  }

  for (const { id } of RUBRIC) {
    if (!pack.stages.some((s) => s.assesses.includes(id))) fail(`never assesses ${id}`);
  }
  return errors;
}
