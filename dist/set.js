"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  /**
   * Add a value to the set
   *
   * @template T
   * @param {T} obj
   * @param {*} value
   * @return {T}
   */
  add(obj, value) {
    obj.add(value);
    return obj;
  },
  /**
   * Delete a value from the set
   *
   * @param obj
   * @param {*} value
   * @return {boolean}
   */
  delete(obj, value) {
    return obj.delete(value);
  },
  /**
   * Does the set contain the value
   *
   * @param obj
   * @param {*} value
   * @return {boolean}
   */
  has(obj, value) {
    return obj.has(value);
  },
  /**
   * Remove all values
   *
   * @param obj
   */
  clear(obj) {
    obj.clear();
  },
  /**
   * Get the keys of the set. For a Set the keys are the values.
   *
   * @param obj
   * @return {IterableIterator}
   */
  keys(obj) {
    return obj.keys();
  },
  /**
   * Get the values of the set
   *
   * @param obj
   * @return {IterableIterator}
   */
  values(obj) {
    return obj.values();
  },
  /**
   * Get the [value, value] entries of the set
   *
   * @param obj
   * @return {IterableIterator}
   */
  entries(obj) {
    return obj.entries();
  },
  /**
   * Get the amount of values
   *
   * @param obj
   * @return {number}
   */
  size(obj) {
    return obj.size;
  },
  /**
   * Call a function for each value
   *
   * @param obj
   * @param {function} callback
   * @param {*} [thisArg]
   * @return {void}
   */
  forEach(obj, callback, thisArg) {
    return obj.forEach(callback, thisArg);
  }
};