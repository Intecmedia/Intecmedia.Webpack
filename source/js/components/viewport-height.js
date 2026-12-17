/**
 * --------------------------------------------------------------------------
 * Viewport visible height detection
 * https://css-tricks.com/the-trick-to-viewport-units-on-mobile/
 * --------------------------------------------------------------------------
 */
import AbstractComponent from '~/components/abstract';
import { debounce } from '~/utils/tickers';

const RESIZE_DEBOUNCE = 200;

/**
 * Calc visual viewport height.
 */
class ViewportHeight extends AbstractComponent {
    static singleton = true;

    /**
     * @param {object} options - options
     */
    constructor(options = {}) {
        super(options);

        this.onResize = this.onResize.bind(this);

        this.endEvent = new CustomEvent('resize.end');
        this.endTrigger = debounce(() => {
            window.dispatchEvent(this.endEvent);
        }, RESIZE_DEBOUNCE);

        this.frame = null;
        this.lastVh = null;
        this.lastLvh = null;
        this.lastSvh = null;
        this.lastDvh = null;
    }

    /**
     * Init events.
     */
    init() {
        this.fixedBlock = document.createElement('div');
        this.fixedBlock.id = 'viewport-height';
        this.fixedBlock.style =
            'z-index: -9999; width: 1px; height: 100vh; position: fixed; left: 0px; top: 0px; bottom: 0px; visibility: hidden; pointer-events: none;';
        document.body.appendChild(this.fixedBlock);

        this.observer = new ResizeObserver(this.onResize);
        this.observer.observe(document.documentElement);

        window.addEventListener('resize', this.onResize);

        this.updateHeight();
    }

    /**
     * Remove events.
     */
    destroy() {
        if (this.frame) {
            cancelAnimationFrame(this.frame);
            this.frame = null;
        }
        this.endTrigger.cancel();

        this.observer?.disconnect();
        this.observer = null;

        window.removeEventListener('resize', this.onResize);

        this.fixedBlock?.remove();
        this.fixedBlock = null;
    }

    /**
     * Update height.
     */
    updateHeight() {
        const vh = ((window.visualViewport ? window.visualViewport.height : window.innerHeight) * 0.01).toFixed(4);
        const lvh = (this.fixedBlock.clientHeight * 0.01).toFixed(4);
        const svh = (document.documentElement.clientHeight * 0.01).toFixed(4);
        const dvh = (window.innerHeight * 0.01).toFixed(4);

        if (this.lastVh !== vh) {
            this.lastVh = vh;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }
        if (this.lastLvh !== lvh) {
            this.lastLvh = lvh;
            document.documentElement.style.setProperty('--lvh', `${lvh}px`);
        }
        if (this.lastSvh !== svh) {
            this.lastSvh = svh;
            document.documentElement.style.setProperty('--svh', `${svh}px`);
        }
        if (this.lastDvh !== dvh) {
            this.lastDvh = dvh;
            document.documentElement.style.setProperty('--dvh', `${dvh}px`);
        }
    }

    /**
     * Resize-event handler.
     */
    onResize() {
        if (this.frame) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            this.updateHeight();
        });
        this.endTrigger();
    }
}

const $html = document.documentElement;
const components = $html.hasAttribute('data-component') ? $html.getAttribute('data-component').split(/\s*,\s*/) : [];
if (!components.includes('ViewportHeight')) {
    components.push('ViewportHeight');
}
$html.setAttribute('data-component', components.join(','));

export default ViewportHeight;
