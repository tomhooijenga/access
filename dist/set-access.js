"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
function isTokenList(obj) {
  // Also works for tokens created in another window or in jsdom.
  return Object.prototype.toString.call(obj) === '[object DOMTokenList]';
}
function iterableSet(obj) {
  return Array.isArray(obj) || isTokenList(obj) ? new Set(obj) : obj;
}
var _default = exports.default = {
  add(obj, value) {
    if (Array.isArray(obj)) {
      if (!obj.includes(value)) obj.push(value);
    } else {
      obj.add(value);
    }
    return obj;
  },
  has(obj, value) {
    if (Array.isArray(obj)) return obj.includes(value);
    if (isTokenList(obj)) return obj.contains(value);
    return obj.has(value);
  },
  delete(obj, value) {
    if (Array.isArray(obj)) {
      if (!obj.includes(value)) return false;
      // Match Set equality (including NaN) and remove every occurrence.
      const removed = new Set([value]);
      let write = 0;
      for (let i = 0; i < obj.length; i += 1) {
        if (!removed.has(obj[i])) {
          obj[write] = obj[i];
          write += 1;
        }
      }
      obj.length = write;
      return true;
    }
    if (isTokenList(obj)) {
      if (!obj.contains(value)) return false;
      obj.remove(value);
      return true;
    }
    return obj.delete(value);
  },
  clear(obj) {
    if (Array.isArray(obj)) {
      obj.length = 0;
    } else if (isTokenList(obj)) {
      obj.value = '';
    } else {
      obj.clear();
    }
  },
  size(obj) {
    const set = iterableSet(obj);
    if (!('size' in set)) throw new TypeError('Set size is unavailable');
    return set.size;
  },
  keys(obj) {
    return iterableSet(obj).keys();
  },
  values(obj) {
    return iterableSet(obj).values();
  },
  entries(obj) {
    return iterableSet(obj).entries();
  }
};