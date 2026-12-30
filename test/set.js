const should = require('should');
const { set } = require('../dist');

describe('Set', () => {
  let obj;

  beforeEach(() => {
    obj = new Set(['value']);
  });

  it('add', () => {
    set.add(obj, 'new_value').should.equal(obj);
    obj.has('new_value').should.be.true();
  });

  it('delete', () => {
    set.delete(obj, 'value').should.be.true();
    set.delete(obj, 'does_not_exist').should.be.false();
  });

  it('has', () => {
    set.has(obj, 'value').should.be.true();
    set.has(obj, 'does_not_exist').should.be.false();
  });

  it('clear', () => {
    should(set.clear(obj)).be.undefined();
    set.size(obj).should.equal(0);
  });

  it('size', () => {
    set.size(obj).should.equal(1);
    set.add(obj, 'new_value');
    set.size(obj).should.equal(2);
  });

  it('keys', () => {
    set.keys(obj).should.be.iterator();
    [...set.keys(obj)].should.eql(['value']);
  });

  it('values', () => {
    set.values(obj).should.be.iterator();
    [...set.values(obj)].should.eql(['value']);
  });

  it('entries', () => {
    set.entries(obj).should.be.iterator();
    [...set.entries(obj)].should.eql([['value', 'value']]);
  });

  it('forEach', () => {
    const seen = [];

    set.forEach(obj, (value) => seen.push(value));

    seen.should.eql(['value']);
  });
});

describe('Set-like object', () => {
  it('supports custom objects', () => {
    const values = [];
    const like = {
      add(value) { values.push(value); return this; },
      delete(value) { const index = values.indexOf(value); if (index === -1) return false; values.splice(index, 1); return true; },
      has(value) { return values.includes(value); },
      clear() { values.length = 0; },
      keys() { return values.values(); },
      values() { return values.values(); },
      entries() { return values.map((value) => [value, value]).values(); },
      get size() { return values.length; },
      forEach(callback) { values.forEach(callback); },
    };

    set.add(like, 'a').should.equal(like);
    set.has(like, 'a').should.be.true();
    set.size(like).should.equal(1);
    set.delete(like, 'a').should.be.true();
    set.has(like, 'a').should.be.false();
  });
});
