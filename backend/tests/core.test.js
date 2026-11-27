const test = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, verifyPassword } = require('../src/store');

test('password hashes verify the original password and reject a wrong password', () => {
  const stored = hashPassword('CorrectHorse9!');
  assert.ok(verifyPassword('CorrectHorse9!', stored));
  assert.equal(verifyPassword('wrong-password', stored), false);
});

test('password hashes use a unique salt', () => {
  const a = hashPassword('same-password');
  const b = hashPassword('same-password');
  assert.notEqual(a, b);
});
