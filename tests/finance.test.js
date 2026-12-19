import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotals, calculateCategories, filterTransactions } from '../src/utils/calculations.js';
import { validateRange, validateTransaction, NOTE_LIMIT } from '../src/utils/validators.js';
import { searchTransactions, getTransaction } from '../src/api/client.js';
import { initialTransactions } from '../src/api/seed.js';

test('balance includes only completed transactions', () => {
  assert.deepEqual(calculateTotals(initialTransactions), {
    income: 51000, expense: 20970, balance: 30030,
  });
});

test('category percentages sum to 100', () => {
  const groups = calculateCategories(initialTransactions, 'expense');
  assert.equal(groups.reduce((sum, group) => sum + group.total, 0), 20970);
  assert.ok(Math.abs(groups.reduce((sum, group) => sum + group.percent, 0) - 100) < 1e-8);
  assert.deepEqual(calculateCategories([], 'income'), []);
});

test('filters combine type, category, status and amount', () => {
  const filters = { type: 'expense', category: 'Продукты', status: 'completed', min: '3000', max: '3500' };
  assert.deepEqual(filterTransactions(initialTransactions, filters).map(item => item.id), ['2']);
  assert.ok(validateRange('20', '10'));
  assert.ok(validateRange('-1', ''));
  assert.equal(validateRange('0', '100'), '');
});

test('validator checks money, date, category and note length', () => {
  const valid = { ...initialTransactions[0], amount: '100' };
  assert.deepEqual(validateTransaction(valid), {});
  const errors = validateTransaction({ ...valid, title: '', amount: '0',
    date: '2026-02-31', category: '', note: 'x'.repeat(NOTE_LIMIT + 1) });
  for (const field of ['title', 'amount', 'date', 'category', 'note']) assert.ok(errors[field]);
});

test('mock search matches the title and note and can load a detail', async () => {
  const results = await searchTransactions(initialTransactions, 'магазин');
  assert.deepEqual(results.map(item => item.id), ['2']);
  assert.equal((await getTransaction(initialTransactions, '1')).id, '1');
  assert.equal(await getTransaction(initialTransactions, 'invalid'), null);
});

test('abort controller cancels a stale request', async () => {
  const controller = new AbortController();
  const promise = searchTransactions(initialTransactions, 'зарплата', controller.signal);
  controller.abort();
  await assert.rejects(promise, { name: 'AbortError' });
  assert.deepEqual((await searchTransactions(initialTransactions, 'аптека')).map(item => item.id), ['7']);
});


test('empty history has zero totals and no search results', async () => {
  assert.deepEqual(calculateTotals([]), { income: 0, expense: 0, balance: 0 });
  assert.deepEqual(calculateCategories([], 'expense'), []);
  assert.deepEqual(await searchTransactions([], ''), []);
});
