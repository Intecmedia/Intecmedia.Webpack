/**
 * Get transform translate.
 * @param {HTMLElement} element - html element
 * @returns {{x: number, y: number}} - x and y
 */
export default function getTransformTranslate(element) {
    const { transform } = window.getComputedStyle(element);
    if (!transform || transform === 'none') {
        return { x: 0, y: 0 };
    }

    // Native DOMMatrix parsing avoids manual string splitting and per-axis
    // parseFloat calls; it also handles `matrix` and `matrix3d` alike.
    const matrix = new DOMMatrix(transform);
    return { x: matrix.m41, y: matrix.m42 };
}
