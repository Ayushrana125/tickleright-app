import { describe, expect, it } from 'vitest';

import { ACTIVITIES, isOffScreen } from './activities';
import { MASCOTS, SKILL_MASCOT, mascotFor } from './mascots';
import { STORIES } from './stories';

describe('activities', () => {
  it('has 50, each with its own id', () => {
    expect(ACTIVITIES).toHaveLength(50);
    expect(new Set(ACTIVITIES.map((a) => a.id)).size).toBe(50);
  });

  it('mixes phone play with play away from the screen', () => {
    const away = ACTIVITIES.filter(isOffScreen).length;
    expect(away).toBeGreaterThanOrEqual(15);
    expect(ACTIVITIES.length - away).toBeGreaterThanOrEqual(15);
  });

  it('never puts two away-from-screen days in a row more than twice', () => {
    let run = 0;
    for (const a of ACTIVITIES) {
      run = isOffScreen(a) ? run + 1 : 0;
      expect(run).toBeLessThanOrEqual(2);
    }
  });

  it('gives every activity steps and a reason', () => {
    for (const a of ACTIVITIES) {
      expect(a.steps.length, a.id).toBeGreaterThan(0);
      expect(a.why.length, a.id).toBeGreaterThan(0);
      expect(a.minutes, a.id).toBeGreaterThan(0);
    }
  });

  it('has a right answer among the choices of every question', () => {
    for (const a of ACTIVITIES) {
      if (a.kind !== 'pick') continue;
      for (const r of a.rounds) {
        const names = r.options.map((o) => o.name);
        expect(names, `${a.id}: ${r.prompt}`).toContain(r.answer);
        expect(new Set(names).size, `${a.id}: ${r.prompt}`).toBe(names.length);
      }
    }
  });

  it('can always be finished', () => {
    for (const a of ACTIVITIES) {
      if (a.kind === 'memory') {
        expect(new Set(a.pictures.map((p) => p.name)).size, a.id).toBe(a.pictures.length);
        expect(a.pictures.length, a.id).toBeGreaterThanOrEqual(3);
      }
      if (a.kind === 'counter') expect(a.target, a.id).toBeGreaterThan(0);
      if (a.kind === 'checklist') expect(a.items.length, a.id).toBeGreaterThan(0);
    }
  });
});

describe('stories', () => {
  it('each has its own id and at least one page', () => {
    expect(new Set(STORIES.map((s) => s.id)).size).toBe(STORIES.length);
    for (const s of STORIES) expect(s.pages.length, s.id).toBeGreaterThan(0);
  });
});

describe('mascots', () => {
  it('gives every activity a friend', () => {
    for (const a of ACTIVITIES) expect(SKILL_MASCOT[a.skill], `${a.id}: ${a.skill}`).toBeDefined();
  });

  it('gives every friend some activities', () => {
    const used = new Set(ACTIVITIES.map((a) => mascotFor(a).id));
    for (const id of Object.keys(MASCOTS)) expect(used, id).toContain(id);
  });
});
