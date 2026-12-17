/**
 * --------------------------------------------------------------------------
 * Scrollbar width detection
 * --------------------------------------------------------------------------
 */
import AbstractComponent from '~/components/abstract';
import ScrollBarHelper from 'bootstrap/js/src/util/scrollbar';

/**
 * Calc scrollbar width.
 */
class ScrollbarWidth extends AbstractComponent {
    static singleton = true;

    /**
     * @param {object} options - options
     */
    constructor(options = {}) {
        super(options);

        this.onResize = this.onResize.bind(this);

        this.frame = null;
        this.lastWidth = null;
    }

    /**
     * Init events.
     */
    init() {
        this.helper = new ScrollBarHelper();

        window.addEventListener('resize', this.onResize);

        this.observer = new ResizeObserver(this.onResize);
        this.observer.observe(document.documentElement);

        this.updateWidth();
    }

    /**
     * Remove events.
     */
    destroy() {
        if (this.frame) {
            cancelAnimationFrame(this.frame);
            this.frame = null;
        }

        this.observer?.disconnect();
        this.observer = null;

        window.removeEventListener('resize', this.onResize);

        this.lastWidth = null;
    }

    /**
     * Resize-event handler.
     */
    onResize() {
        if (this.frame) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            this.updateWidth();
        });
    }

    /**
     * Update width.
     */
    updateWidth() {
        const scrollbarWidth = `${this.helper.getWidth().toFixed(4)}px`;
        if (this.lastWidth !== scrollbarWidth) {
            this.lastWidth = scrollbarWidth;
            document.documentElement.style.setProperty('--scrollbar-width', scrollbarWidth);
        }
    }
}

const $html = document.documentElement;
const components = $html.hasAttribute('data-component') ? $html.getAttribute('data-component').split(/\s*,\s*/) : [];
if (!components.includes('ScrollbarWidth')) {
    components.push('ScrollbarWidth');
}
$html.setAttribute('data-component', components.join(','));

export default ScrollbarWidth;
