/**
 * --------------------------------------------------------------------------
 * Note that just calling history.pushState() or history.replaceState() won't trigger a popstate event.
 * https://developer.mozilla.org/ru/docs/Web/Events/popstate
 * --------------------------------------------------------------------------
 */

/* global VERBOSE */

/* eslint 'compat/compat': 'off' -- useless for polyfill */
/* eslint 'prefer-rest-params': 'off' -- arguments are alllowed for decorators */
/* eslint "no-invalid-this": "off" -- its ok for 3d-party */

/**
 * History events decorator.
 * @param {string} type - event type
 * @returns {Function} - decorator callback
 */
function historyEventDecorator(type) {
    const origHandler = window.history[type];
    return function newHandler() {
        if (VERBOSE) {
            console.log(`[history-events.js] ${type}:`, arguments);
        }
        const result = Reflect.apply(origHandler, this, arguments);
        const event = new Event(type.toLowerCase());
        event.detail = { ...arguments };
        window.dispatchEvent(event);
        return result;
    };
}

window.history.pushState = historyEventDecorator('pushState');

window.history.replaceState = historyEventDecorator('replaceState');
