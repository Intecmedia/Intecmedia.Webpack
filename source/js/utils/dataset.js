/**
 * Get data-property as string
 * @param {HTMLElement} element - html element
 * @param {string} name - name of data-attribute
 * @param {string} initial - default value
 * @returns {string} - result value
 */
export function getString(element, name, initial) {
    const value = element.dataset[name];
    return value === undefined ? initial : value;
}

/**
 * Get data-property as float
 * @param {HTMLElement} element - html element
 * @param {string} name - name of data-attribute
 * @param {number} initial - default value
 * @returns {number} - result value
 */
export function getFloat(element, name, initial) {
    const value = element.dataset[name];
    return value === undefined ? initial : parseFloat(value) || 0;
}

/**
 * Get data-property as integer
 * @param {HTMLElement} element - html element
 * @param {string} name - name of data-attribute
 * @param {number} initial - default value
 * @returns {number} - result value
 */
export function getInt(element, name, initial) {
    const value = element.dataset[name];
    return value === undefined ? initial : parseInt(value, 10) || 0;
}

/**
 * Get data-property as json
 * @param {HTMLElement} element - html element
 * @param {string} name - name of data-attribute
 * @param {any} initial - default value
 * @returns {string} - result value
 */
export function getJSON(element, name, initial) {
    const value = element.dataset[name];
    return value === undefined ? initial : JSON.parse(value);
}

/**
 * Get data-property as boolean
 * @param {HTMLElement} element - html element
 * @param {string} name - name of data-attribute
 * @param {boolean} initial - default value
 * @returns {boolean} - result value
 */
export function getBoolean(element, name, initial) {
    const value = element.dataset[name];
    return value === undefined ? initial : Boolean(JSON.parse(value));
}
