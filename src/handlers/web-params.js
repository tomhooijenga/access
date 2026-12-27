import access from '../access';

const proxy = {
  get(obj, key) {
    const value = obj.get(key);
    return value === null ? undefined : value;
  },
  delete(obj, key) {
    if (!obj.has(key)) return false;
    obj.delete(key);
    return true;
  },
  clear(obj) {
    // Deleting during iteration would skip entries in the live iterator.
    Array.from(obj.keys()).forEach((key) => obj.delete(key));
  },
  size(obj) {
    return typeof obj.size === 'number' ? obj.size : Array.from(obj.keys()).length;
  },
};

if (typeof URLSearchParams !== 'undefined') {
  access.register(URLSearchParams, proxy);
}

if (typeof FormData !== 'undefined') {
  access.register(FormData, proxy);
}
