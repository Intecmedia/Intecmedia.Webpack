/**
 * --------------------------------------------------------------------------
 * Intersection component. Details in `intersection-test.html`.
 * --------------------------------------------------------------------------
 */

/* global VERBOSE */
import AbstractComponent from '~/components/abstract';

const CLASS_NAME_BLOCK = 'js-intersection-block';
const CLASS_NAME_INIT = 'is-intersection';
const CLASS_NAME_VISIBLE = 'is-intersecting';
const CLASS_NAME_UPWARD = 'is-intersection-upward';
const CLASS_NAME_DOWNWARD = 'is-intersection-downward';
const CLASS_NAME_END = 'is-intersection-end';

const EVENT_NAME_INTERSECTION = 'intersection';

const SELECTOR_BLOCKS_NEW = `.${CLASS_NAME_BLOCK}:not(.${CLASS_NAME_INIT})`;
const SELECTOR_BLOCKS_OLD = `.${CLASS_NAME_BLOCK}`;

/**
 * Intersection component. Details in `intersection-test.html`.
 */
class IntersectionBlocks extends AbstractComponent {
    static singleton = true;

    /**
     * @param {object} options - component options
     */
    constructor(options = {}) {
        super(options);

        this.items = [];
        this.observer = null;

        this.onIntersection = this.onIntersection.bind(this);
        this.onUpdate = this.onUpdate.bind(this);
        this.onDestroy = this.onDestroy.bind(this);
        this.onTransitionEnd = this.onTransitionEnd.bind(this);
    }

    /**
     * Init observer.
     */
    init() {
        this.observer = new IntersectionObserver(this.onIntersection, {
            rootMargin: '0px 0px 0px 0px',
            threshold: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
        });
        this.items = [...this.element.querySelectorAll(SELECTOR_BLOCKS_NEW)];
        setTimeout(() => this.run(), 0);
    }

    /**
     * Init events.
     */
    run() {
        this.items.forEach((target) => {
            target.classList.add(CLASS_NAME_INIT);
            target.addEventListener('transitionend', this.onTransitionEnd);
            this.observer.observe(target);
        });
        this.on('update', this.onUpdate);
        this.on('destroy', this.onDestroy);
    }

    /**
     * Update-event handler.
     * @param {CustomEvent.detail} detail - event detail data
     */
    onUpdate({ detail }) {
        const items = [...detail.target.querySelectorAll(SELECTOR_BLOCKS_NEW)];
        if (items.length > 0) {
            this.items = this.items.concat(items);
            items.forEach((target) => {
                target.classList.add(CLASS_NAME_INIT);
                target.addEventListener('transitionend', this.onTransitionEnd);
                this.observer.observe(target);
            });
        }
    }

    /**
     * Destroy-event handler.
     * @param {CustomEvent.detail} detail - event detail data
     */
    onDestroy({ detail }) {
        if (this.items.length > 0) {
            const items = [...detail.target.querySelectorAll(SELECTOR_BLOCKS_OLD)];
            this.items = this.items.filter((target) => {
                if (items.includes(target)) {
                    this.observer.unobserve(target);
                    target.removeEventListener('transitionend', this.onTransitionEnd);
                    return false;
                }
                return true;
            });
        }
    }

    /**
     * Intersection handler.
     * @param {IntersectionObserverEntry[]} entries - intersection entries
     * @param {IntersectionObserver} observer - intersection observer
     */
    onIntersection(entries, observer) {
        entries.forEach((entry) => {
            const target = entry.target;
            const intersectionRatio = 'intersectionRatio' in target.dataset && (parseInt(target.dataset.intersectionRatio, 10) || 0);

            const isUpward = entry.boundingClientRect?.y < entry.rootBounds?.y;
            const isDownward = !isUpward;
            const isUpwardAttr = isUpward ? '1' : '0';
            const isDownwardAttr = isDownward ? '1' : '0';
            if (target.getAttribute('data-intersection-is-upward') !== isUpwardAttr) {
                target.setAttribute('data-intersection-is-upward', isUpwardAttr);
            }
            if (target.getAttribute('data-intersection-is-downward') !== isDownwardAttr) {
                target.setAttribute('data-intersection-is-downward', isDownwardAttr);
            }

            const isVisible = intersectionRatio ? entry.intersectionRatio >= intersectionRatio : entry.isIntersecting;
            const isVisibleAttr = isVisible ? '1' : '0';
            if (target.getAttribute('data-intersection-is-visible') === isVisibleAttr) {
                return;
            }
            target.setAttribute('data-intersection-is-visible', isVisibleAttr);
            entry.extra = { isVisible, isUpward, isDownward };

            const detail = { entry };
            const event = new CustomEvent(EVENT_NAME_INTERSECTION, { detail });
            target.dispatchEvent(event);
            if (VERBOSE) {
                console.log(`[intersection-blocks] ${EVENT_NAME_INTERSECTION}`, entry.extra, entry);
            }
            target.classList.toggle(CLASS_NAME_UPWARD, isUpward);
            target.classList.toggle(CLASS_NAME_DOWNWARD, isDownward);

            const intersectionToggle = 'intersectionToggle' in target.dataset && !!parseInt(target.dataset.intersectionToggle, 10);

            if (intersectionToggle) {
                target.classList.toggle(CLASS_NAME_VISIBLE, isVisible);
            } else if (isVisible) {
                target.classList.add(CLASS_NAME_VISIBLE);
                observer.unobserve(target);
            }
        });
    }

    /**
     * TransitionEnd-event handler.
     * @param {TransitionEvent} event - transition event
     */
    onTransitionEnd(event) {
        event.currentTarget.classList.add(CLASS_NAME_END);
    }

    /**
     * Remove events.
     */
    destroy() {
        this.off('update', this.onUpdate);
        this.off('destroy', this.onDestroy);
        this.items.forEach((target) => target.removeEventListener('transitionend', this.onTransitionEnd));
        this.observer?.disconnect();
        this.observer = null;
        this.items = [];
    }
}

const $body = document.body;
const components = $body.hasAttribute('data-component') ? $body.getAttribute('data-component').split(/\s*,\s*/) : [];
if (!components.includes('IntersectionBlocks')) {
    components.push('IntersectionBlocks');
}
$body.setAttribute('data-component', components.join(','));

export default IntersectionBlocks;
