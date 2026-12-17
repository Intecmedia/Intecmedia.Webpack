/**
 * --------------------------------------------------------------------------
 * Event submiter polyfill
 * https://developer.mozilla.org/en-US/docs/Web/API/SubmitEvent/submitter
 * --------------------------------------------------------------------------
 */

/* eslint 'compat/compat': 'off' -- useless for polyfill */

const BUTTONS_SELECTOR = 'button, input[type="button"], input[type="submit"], input[type="image"]';
const HAS_NATIVE_SUBMITTER = typeof SubmitEvent !== 'undefined' && 'submitter' in SubmitEvent.prototype;

if (!HAS_NATIVE_SUBMITTER) {
    let lastButton;
    let submitterPatched = false;

    document.addEventListener(
        'click',
        (event) => {
            if (!(event.target instanceof Element)) return;
            lastButton = event.target.closest(BUTTONS_SELECTOR);
        },
        true,
    );

    document.addEventListener(
        'submit',
        (event) => {
            if (submitterPatched || (lastButton && event.submitter)) return;
            Object.defineProperty(Object.getPrototypeOf(event), 'submitter', {
                configurable: true,
                enumerable: true,
                get() {
                    const form = this.target;
                    const elements = [document.activeElement, lastButton];
                    return elements.find((control) => {
                        return control && control.matches(BUTTONS_SELECTOR) && form === control.form;
                    });
                },
            });
            submitterPatched = true;
        },
        true,
    );

    document.addEventListener('submit', () => {
        lastButton = undefined;
    });
}
