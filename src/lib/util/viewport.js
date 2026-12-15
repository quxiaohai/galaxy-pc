import { isMobile } from 'common/util/utils';

/**
 * 允许强制将设置倍数为 1
 * 移动适配解决方案
 */

const viewHeight = document.documentElement.clientHeight;
const viewWidth = document.documentElement.clientWidth;

const viewport = {
    isAndroid: navigator.appVersion.match(/android/gi),
    isIPhone: navigator.appVersion.match(/iphone/gi),
    isWeChat: navigator.appVersion.match(/MicroMessenger/gi),
    scale: 1,
    viewWidth: viewWidth,
    viewHeight: viewHeight,
    init() {
        const doc = document;
        const rootEl = doc.documentElement;
        let tid = null;

        function refreshRem() {
            const width = doc.documentElement.clientWidth;

            if (isMobile()) {
                const rem = width / 7.5;
                // rootEl.style.fontSize = rem + 'px';
            } else {
                // const rem = width / 19.2;
                // rootEl.style.fontSize = Math.min(100, Math.max(65, rem)) + 'px';
                // rootEl.style.fontSize = '100px';
            }
        }

        window.addEventListener(
            'resize',
            function() {
                clearTimeout(tid);
                tid = setTimeout(refreshRem, 300);
            },
            false
        );

        window.addEventListener(
            'pageshow',
            function(e) {
                if (e.persisted) {
                    clearTimeout(tid);
                    tid = setTimeout(refreshRem, 300);
                }
            },
            false
        );

        refreshRem();

        setTimeout(function() {
            refreshRem();
        }, 500);
    },
    rem() {
        return parseFloat(
            window.getComputedStyle(document.documentElement, null).fontSize,
            10
        );
    },
    px2px(px) {
        return this.rem2px(this.px2rem(px));
    },
    px2rem(px) {
        return px / 100;
    },
    rem2px(rem) {
        return rem * this.rem();
    },
    curDpr() {
        return document.documentElement.hasAttribute('data-dpr')
            ? parseInt(document.documentElement.hasAttribute('data-dpr'), 10)
            : window.devicePixelRatio;
    },
    getDeviceType() {
        return this.isIPhone ? 'iphone' : this.isAndroid ? 'android' : 'other';
    }
};

export default viewport;
