const scriptLoadMap = Object.create(null);

/**
 * Load an script from a given URL
 * @param {string} src -  url The URL of the script resource
 * @returns {Promise<HTMLScriptElement>} The loaded script
 */
export default function loadScript(src) {
    if (src in scriptLoadMap) {
        return scriptLoadMap[src];
    }

    const promise = new Promise((resolve, reject) => {
        const existsScript = document.querySelector(`script[src='${src}']`);
        if (existsScript instanceof HTMLScriptElement) {
            if (existsScript.dataset.jsLoaded === 'true') {
                resolve(existsScript);
                return;
            }
            existsScript.addEventListener(
                'load',
                () => {
                    existsScript.dataset.jsLoaded = 'true';
                    resolve(existsScript);
                },
                { once: true },
            );
            existsScript.addEventListener(
                'error',
                (errorEvent) => {
                    delete scriptLoadMap[src];
                    reject(errorEvent);
                },
                { once: true },
            );
            return existsScript;
        }

        const scriptElement = document.createElement('script');
        scriptElement.addEventListener(
            'load',
            () => {
                scriptElement.dataset.jsLoaded = 'true';
                resolve(scriptElement);
            },
            { once: true },
        );
        scriptElement.addEventListener(
            'error',
            (errorEvent) => {
                delete scriptLoadMap[src];
                reject(errorEvent);
            },
            { once: true },
        );
        scriptElement.type = 'text/javascript';
        scriptElement.src = src;
        scriptElement.async = true;
        document.body.appendChild(scriptElement);
        return scriptElement;
    });

    scriptLoadMap[src] = promise;
    return promise;
}
