/**
 * Reduce promices with callback function.
 * @param {Promise[]} promises - promises array
 * @param {Function} reducer - reduce callback
 * @returns {object} - promise result
 */
export function promisesReduce(promises, reducer) {
    let promise = Promise.resolve();
    for (let index = 0; index < promises.length; index++) {
        const value = promises[index];
        promise = promise.then(() => reducer(value));
    }
    return promise;
}

export default promisesReduce;
