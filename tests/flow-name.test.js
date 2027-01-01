const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { test } = require('node:test');

const run = (...args) => spawnSync(process.execPath, [
  '--require', require.resolve('./mock-services'), require.resolve('../src'),
  '-u', 'test', ...args
], { encoding: 'utf8' });

const result = (...args) => {
  const { status, stdout, stderr } = run(...args);
  assert.equal(status, 0, stderr);
  return JSON.parse(stdout.trim().split('\n').pop());
};

const id = '301000000000001';

test('check only scopes all four reports without deleting anything', () => {
  const { reports, calls } = result('-c', '--flow-name=Order');
  assert.deepEqual(reports['flows-by-status.json'].map(f => f.name), ['Order']);
  assert.deepEqual(reports['at-risk-flows.json'], ['Order']);
  assert.deepEqual(reports['inactive-flows.json'].map(f => f.name), ['Order']);
  assert.deepEqual(reports['flow-interviews.json'].map(i => i.flowVersionId), [id]);
  assert.deepEqual(calls, [['query', id]]);
});

test('only deletes interviews and versions for the exact name', () => {
  assert.deepEqual(result('-f', 'Order').calls, [
    ['query', id], ['interview', 'interview-' + id], ['flow', id]
  ]);
});

test('no match clears all reports and skips the interview query', () => {
  const { reports, calls } = result('--flow-name', 'order');
  assert.deepEqual(Object.values(reports), [[], [], [], []]);
  assert.deepEqual(calls, []);
});

test('omitting the filter still selects all inactive versions', () => {
  assert.deepEqual(result('-c').calls, [['query', id, '301000000000002']]);
});

test('invalid filters fail before cleanup', () => {
  for (const args of [
    ['-f'], ['--flow-name='], ['-f', '  '], ['-f', '-c'],
    ['--no-flow-name'], ['--no-flow-name=Order'], ['--no-flow-name', '-f', 'Order'],
    ['--flowName', 'Order'], ['--', '--flow-name', 'Order'],
    ['-f', 'Order', '--flow-name', 'Order_Copy']
  ]) {
    const { status, stderr } = run(...args);
    assert.equal(status, 1);
    assert.match(stderr, /--flow-name/);
  }
});
