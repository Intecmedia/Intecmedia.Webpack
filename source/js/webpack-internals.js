/**
 * --------------------------------------------------------------------------
 * Internals webpack-entry
 * --------------------------------------------------------------------------
 */

/* global NODE_ENV APP DEBUG */

/* eslint-disable-next-line no-undef -- set webpack public path on the fly https://webpack.js.org/guides/public-path/#set-value-on-the-fly */
__webpack_public_path__ = document.documentElement.getAttribute('data-public-path') || APP.PUBLIC_PATH;

const useCompression = DEBUG || NODE_ENV === 'production';
const BROTLI_PATTERN = /\.min\.js\.br/;
const GZIP_PATTERN = /\.min\.js\.gz/;

const currentScriptSrc = document.currentScript ? document.currentScript.src : '';
const useBrotli = useCompression && APP.BROTLI && BROTLI_PATTERN.test(currentScriptSrc);
const useGzip = useCompression && APP.GZIP && GZIP_PATTERN.test(currentScriptSrc);

/* eslint-disable-next-line no-undef -- set chunk filename https://webpack.js.org/api/module-variables/#__webpack_get_script_filename__-webpack-specific */
const org_get_script_filename = __webpack_get_script_filename__;
/* eslint-disable-next-line no-undef -- set chunk filename https://webpack.js.org/api/module-variables/#__webpack_get_script_filename__-webpack-specific */
__webpack_get_script_filename__ = (chunkId) => {
    const filename = org_get_script_filename(chunkId);
    if (!useBrotli && !useGzip) {
        return filename;
    }

    const [filebase, filequery] = filename.split('?', 2);

    if (useBrotli) {
        return `${filebase}.br?${filequery}`;
    }

    if (useGzip) {
        return `${filebase}.gz?${filequery}`;
    }

    return filename;
};
