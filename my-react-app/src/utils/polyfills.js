/**
 * Built-ins that older phones lack (Safari before 15.4, Chrome before 97).
 * Imported first in main.jsx. The build target rewrites newer syntax only, never
 * methods. The caller that broke was Vercel's speed-insights script
 * ("this.i.at is not a function"), which loads after the app has started; the
 * app's own libraries use Object.hasOwn.
 */
function define(target, name, value) {
    if (!target[name]) Object.defineProperty(target, name, { value, writable: true, configurable: true });
}

function at(index) {
    let i = Math.trunc(index) || 0;
    if (i < 0) i += this.length;
    return i < 0 || i >= this.length ? undefined : this[i];
}

function findLastIndex(test, thisArg) {
    for (let i = this.length - 1; i >= 0; i -= 1) {
        if (test.call(thisArg, this[i], i, this)) return i;
    }
    return -1;
}

function findLast(test, thisArg) {
    const i = findLastIndex.call(this, test, thisArg);
    return i < 0 ? undefined : this[i];
}

define(Array.prototype, 'at', at);
define(String.prototype, 'at', at);
define(Object.getPrototypeOf(Int8Array.prototype), 'at', at);
define(Array.prototype, 'findLast', findLast);
define(Array.prototype, 'findLastIndex', findLastIndex);
define(Object, 'hasOwn', (object, key) => Object.prototype.hasOwnProperty.call(object, key));
