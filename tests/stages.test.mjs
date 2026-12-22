import assert from 'node:assert/strict';
import test from 'node:test';
import { stages } from '../src/data/stages.ts';

test('通常ステージの掲載順と攻略情報が揃っている', () => {
  assert.deepEqual(
    stages.map((stage) => stage.id),
    ['mad-forest', 'inlaid-library', 'dairy-plant', 'gallo-tower', 'cappella-magna'],
  );
  for (const stage of stages) {
    for (const field of ['name', 'nameEn', 'feature', 'tip']) {
      assert.ok(stage[field].trim(), stage.id + ' ' + field);
    }
  }
});
