const assert = require('assert').strict;
const { JSDOM } = require('jsdom');
const { setAccess, access } = require('../dist');

describe('setAccess', () => {
  const factories = {
    Set: () => new Set(),
    Array: () => [],
    DOMTokenList: () => new JSDOM().window.document.body.classList,
  };

  Object.entries(factories).forEach(([name, create]) => {
    it(`supports set operations on ${name}`, () => {
      const obj = create();
      assert.equal(setAccess.add(obj, 'one'), obj);
      setAccess.add(obj, 'two');
      setAccess.add(obj, 'one');
      assert.equal(setAccess.size(obj), 2);
      assert.equal(setAccess.has(obj, 'two'), true);
      assert.deepEqual([...setAccess.keys(obj)], ['one', 'two']);
      assert.deepEqual([...setAccess.values(obj)], ['one', 'two']);
      assert.deepEqual([...setAccess.entries(obj)], [['one', 'one'], ['two', 'two']]);
      assert.equal(setAccess.delete(obj, 'one'), true);
      assert.equal(setAccess.delete(obj, 'one'), false);
      setAccess.clear(obj);
      assert.equal(setAccess.size(obj), 0);
    });
  });

  it('uses distinct array values without changing index-based access', () => {
    const obj = [NaN, 'a', NaN, 0];
    setAccess.add(obj, -0);
    assert.equal(setAccess.has(obj, NaN), true);
    assert.equal(setAccess.size(obj), 3);
    assert.equal(access.size(obj), 4);
    assert.equal(access.get(obj, 1), 'a');
    assert.deepEqual([...setAccess.values(obj)], [NaN, 'a', 0]);
    assert.equal(setAccess.delete(obj, NaN), true);
    assert.deepEqual(obj, ['a', 0]);
  });

  it('supports only the native WeakSet operations', () => {
    const obj = new WeakSet();
    const key = {};
    assert.equal(setAccess.add(obj, key), obj);
    assert.equal(setAccess.has(obj, key), true);
    assert.equal(setAccess.delete(obj, key), true);
    ['clear', 'keys', 'values', 'entries', 'size'].forEach((method) => {
      assert.throws(() => setAccess[method](obj), TypeError);
    });
  });
});
