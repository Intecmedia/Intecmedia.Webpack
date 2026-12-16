/**
 * Get transform translate.
 * @param {HTMLElement} element - html element
 * @returns {object} - x and y
 */
export default function getTransformTranslate(element) {
    const translate = { x: 0, y: 0 };
    const { transform } = window.getComputedStyle(element);
    if (!transform || transform === 'none') return translate;

    const start = transform.indexOf('(');
    const end = transform.lastIndexOf(')');
    if (start === -1 || end <= start) return translate;

    const matrixType = transform.slice(0, start);
    const offset = matrixType === 'matrix3d' ? 12 : matrixType === 'matrix' ? 4 : -1;
    if (offset === -1) return translate;

    const matrixArray = transform.slice(start + 1, end).split(',');
    if (matrixArray.length > offset + 1) {
        translate.x = parseFloat(matrixArray[offset]) || 0;
        translate.y = parseFloat(matrixArray[offset + 1]) || 0;
    }
    return translate;
}
