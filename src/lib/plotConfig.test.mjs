// node --test src/lib/plotConfig.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { planConfigFields } from './plotConfig.mjs';

const stale = { bhkOptions: ['3 BHK', '4 BHK'], carpetAreaRange: '800', floorRange: '1-4' };

test('plot by propertyType loses stale BHK, carpet and floors even when projectType is flat', () => {
  assert.deepEqual(planConfigFields({ propertyType: 'Residential Plot', projectType: 'flat' }, stale), { bhkOptions: [], carpetAreaRange: '', floorRange: '' });
});
test('plot by projectType alone is blanked', () => {
  assert.deepEqual(planConfigFields({ projectType: 'plot' }, stale), { bhkOptions: [], carpetAreaRange: '', floorRange: '' });
});
test('flat keeps its values', () => {
  assert.deepEqual(planConfigFields({ propertyType: 'Apartment', projectType: 'flat' }, stale), stale);
});
