import { describe, expect, it } from 'vitest';
import { CATEGORIES, PACKS, findPack } from '../src/content';
import { SAMPLE_SESSION } from '../src/content/sampleSession';
import { strongestOption } from '../src/domain/scoring';
import { isComplete } from '../src/domain/session';
import { validatePack } from '../src/domain/validatePack';
import { isValidSession } from '../src/storage/store';

describe('scenario packs', () => {
  it.each(PACKS.map((p) => [p.id, p]))('%s is well formed', (_id, pack) => {
    expect(validatePack(pack)).toEqual([]);
  });

  it('have unique ids', () => {
    expect(new Set(PACKS.map((p) => p.id)).size).toBe(PACKS.length);
  });

  it('cover every category', () => {
    for (const { id } of CATEGORIES) {
      expect(PACKS.filter((p) => p.category === id).length).toBeGreaterThanOrEqual(4);
    }
  });

  it('do not always put the strongest option in the same position', () => {
    const positions = PACKS.flatMap((p) =>
      p.stages.map((s) => s.options.indexOf(strongestOption(s))),
    );
    expect(new Set(positions).size).toBeGreaterThan(1);
  });
});

describe('sample exercise', () => {
  it('is a valid, complete session', () => {
    const pack = findPack(SAMPLE_SESSION.packId)!;
    expect(isValidSession(SAMPLE_SESSION)).toBe(true);
    expect(isComplete(pack, SAMPLE_SESSION)).toBe(true);
  });
});
