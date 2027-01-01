const { test } = require('node:test');
const assert = require('node:assert');
const { add } = require('./add.js');

test('2 と 3 を足すと 5', () => {
  assert.equal(add(2, 3), 5);
});
