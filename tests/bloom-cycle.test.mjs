import test from 'node:test';
import assert from 'node:assert/strict';
import { BloomCycle, DURATIONS } from '../bloom-cycle.mjs';

test('auto starts invisible, holds fully open for four seconds, disappears, and repeats', () => {
  const cycle = new BloomCycle();
  assert.equal(cycle.progress, 0);
  cycle.advance(DURATIONS.opening);
  assert.equal(cycle.progress, 1);
  assert.equal(cycle.phase, 'holding');
  cycle.advance(3.99);
  assert.equal(cycle.progress, 1);
  assert.equal(cycle.phase, 'holding');
  cycle.advance(0.02);
  assert.equal(cycle.phase, 'closing');
  cycle.advance(DURATIONS.closing);
  assert.equal(cycle.progress, 0);
  assert.equal(cycle.phase, 'resting');
  cycle.advance(DURATIONS.resting);
  assert.equal(cycle.phase, 'opening');
  cycle.advance(1);
  assert.ok(cycle.progress > 0 && cycle.progress < 1);
});

test('manual mode freezes the current pose and reverses smoothly from it', () => {
  const cycle = new BloomCycle();
  cycle.advance(1.8);
  cycle.setMode('manual');
  const halfway = cycle.progress;
  cycle.advance(100);
  assert.equal(cycle.progress, halfway);
  cycle.transition(0);
  assert.equal(cycle.progress, halfway);
  cycle.advance(0.4);
  assert.ok(cycle.progress < halfway);
  const reversing = cycle.progress;
  cycle.transition(1);
  assert.equal(cycle.progress, reversing);
  cycle.advance(10);
  assert.equal(cycle.progress, 1);
  assert.equal(cycle.phase, 'open');
  cycle.advance(100);
  assert.equal(cycle.progress, 1);
  cycle.transition(0);
  cycle.advance(10);
  assert.equal(cycle.progress, 0);
  cycle.advance(100);
  assert.equal(cycle.progress, 0);
});

test('switching back to auto keeps the pose and starts a fresh four-second hold', () => {
  const cycle = new BloomCycle();
  cycle.setMode('manual');
  cycle.transition(1);
  cycle.advance(10);
  cycle.setMode('auto');
  cycle.advance(3.99);
  assert.equal(cycle.progress, 1);
  cycle.advance(0.02);
  assert.equal(cycle.phase, 'closing');
});

test('reduced motion defaults to a still bloom and makes manual actions immediate', () => {
  const cycle = new BloomCycle({ reducedMotion: true });
  assert.equal(cycle.mode, 'manual');
  assert.equal(cycle.progress, 1);
  cycle.transition(0, true);
  assert.equal(cycle.progress, 0);
  cycle.transition(1, true);
  assert.equal(cycle.progress, 1);
});

test('elapsed time is independent of frame rate and spans loop boundaries', () => {
  const singleStep = new BloomCycle();
  const frames = new BloomCycle();
  singleStep.advance(25);
  for (let i = 0; i < 1500; i++) frames.advance(1 / 60);
  assert.equal(singleStep.phase, frames.phase);
  assert.ok(Math.abs(singleStep.progress - frames.progress) < 1e-9);
});
