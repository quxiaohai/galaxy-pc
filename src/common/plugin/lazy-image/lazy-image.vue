<template>
    <img v-if="currentSrc" :src="currentSrc" :loading="`${preload ? 'eager' : 'lazy'}`" @load="onLoad" class="image" :alt="alt" />
</template>
<script>
// customElements.define('lazy-image', class LazyImage extends HTMLImageElement {
//     constructor() {
//         super();
//     }
//
//     connectedCallback() {
//         if (null !== this.media) {
//             const m = new MutationObserver((a) => {
//                 a.forEach((a) => {
//                     (a.attributeName.includes('src')) && this.handleNativeLazy();
//                     m.disconnect();
//                 });
//             });
//             m.observe(this, { attributes: !0 }), this.handleNativeLazy();
//         }
//     }
//
//     get media() {
//         return (this._media = this._media || this.closest('.media'));
//     }
//
//     handleNativeLazy() {
//         this.complete || this.classList.contains('loaded') || (this.media.classList.add('__loading__'), this.addEventListener('load', () => {
//             const a = () => {
//                 this.classList.add('loaded'), this.media.classList.remove('__loading__');
//             };
//             window.requestIdleCallback ? window.requestIdleCallback(a, { timeout: 150 }) : setTimeout(a);
//         }, !1));
//     }
// }, { extends: 'img' });
export default {
    props: {
        src: { type: String, default: '' },
        alt: String,
        preload: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            currentSrc: ''
        }
    },
    mounted() {
    //?x-oss-process=image/resize,m_lfit,w_600,h_400
        this.onInitCurrent();
    },
    methods: {
        onInitCurrent() {
            const width = this.$el.parentNode?.offsetWidth;
            this.currentSrc = `${this.src.split('?')[0]}?x-oss-process=image/format,webp/quality,q_80&x-oss-process=image/resize,m_lfit,w_${width || 1920}`
            this.$nextTick(() => {
               this.onInit();
            });
        },
        onInit() {
            this.m = new MutationObserver((a) => {
                a.forEach((a) => {
                    (a.attributeName.includes('src')) && this.handleNativeLazy();
                    this.m?.disconnect();
                });
            });
            this.m.observe(this.$el, { attributes: !0 });
            this.media = this.$el.closest('.media') || this.$el.parentNode;
            this.handleNativeLazy();
        },
        handleNativeLazy() {
            this.$el.complete || this.$el.classList.contains('loaded') || this.media?.classList.add('__loading__');
        },
        onLoad() {
            const a = () => {
                this.$el.classList.add('loaded');
                this.media?.classList.remove('__loading__');
                this.m = null;
            };
            window.requestIdleCallback ? window.requestIdleCallback(a, { timeout: 150 }) : setTimeout(a);
        }
    }
};
</script>
