/**
 * Check element is matched by selector.
 * @param {HTMLElement} element - html element
 * @param  {string} selector - check selector
 * @returns {boolean} - check result
 */
export default function isSelector(element, selector) {
    return element.matches(selector);
}
