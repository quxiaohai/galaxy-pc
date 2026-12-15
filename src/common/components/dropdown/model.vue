<template>
    <div class="model-root" :mode="smode">
        <transition :name="animate">
            <div
                class="m-model-box"
                ref="modelBox"
                :style="style"
                v-show="visible"
            >
                <slot />
            </div>
        </transition>
    </div>
</template>

<script>
import getOffset from 'lib/dom/getOffset';
import getSize from 'lib/util/getSize';
import { isNumber } from 'lib/util/dataType';
import contains from 'lib/dom/contains';
import { getZIndex } from 'lib/util/digit';
import env from 'lib/comp/env';

export default {
    name: 'model-wrap',
    props: {
        autoHide: {
            // 自动关闭
            type: Boolean,
            default: true
        },
        direct: {
            // 方向,默认以左为点显示
            type: String,
            default: 'left' // right
        },
        offset: Object, // 偏移量
        target: env.isClient() ? Node : null, // 点击源
        trigger: String // 事件
    },
    data() {
        return {
            visible: false,
            animate: 'model-down',
            style: {},
            node: env.isClient() ? document.body : Object,
            smode: 'normal'
        };
    },
    watch: {
        target(v) {
            if (v) {
                this.node = v;
            }
        }
    },
    beforeDestroy() {
        document.body.removeChild(this.$el);
        this.unbindEvent();
    },
    mounted() {
        document.body.appendChild(this.$el);
        this.bindEvent();
    },
    methods: {
        bindEvent() {
            if (this.trigger === 'hover') {
                this.$refs.modelBox.addEventListener(
                    'mouseenter',
                    this.handleEnter
                );
                this.$refs.modelBox.addEventListener(
                    'mouseleave',
                    this.handleLeave
                );
            } else {
                document.body.addEventListener('click', this.handleNodes);
            }
        },
        unbindEvent() {
            if (this.trigger === 'hover') {
                this.$refs.modelBox.removeEventListener(
                    'mouseenter',
                    this.handleEnter
                );
                this.$refs.modelBox.removeEventListener(
                    'mouseleave',
                    this.handleLeave
                );
            } else {
                document.body.removeEventListener('click', this.handleNodes);
            }
        },
        // 鼠标进入
        handleEnter(ev) {
            this.$emit('enter', ev);
        },
        // 鼠标离开
        handleLeave(ev) {
            this.autoHide && this.$emit('leave', ev);
        },
        onShow() {
            // 获取偏移量
            const offset = getOffset(this.node);
            const height = Math.min(this.node.offsetHeight + 2, 80);
            const size = getSize(this.$refs.modelBox);

            const style = {
                'z-index': getZIndex()
            };

            const oLeft = isNumber(this.offset?.left) ? this.offset.left : 0;
            const oTop = isNumber(this.offset?.top) ? this.offset.top : 0;

            let top = offset.top + height + 2; // 默认在下面显示
            if (top - offset.scrollTop > size.screenHeight - size.height - 20) {
                // 在上面显示
                style.bottom = -(offset.top - 4) + oTop + 'px';
                this.animate = 'model-top';
            } else {
                style.top = top + oTop + 'px';
                this.animate = 'model-down';
            }

            // 以右边为坐标点来显示
            if (this.direct === 'right') {
                const width = this.node.offsetWidth;
                style.right =
                    size.screenWidth - offset.left - width + oLeft + 'px';
            } else {
                style.left = offset.left + oLeft + 'px';
            }

            this.style = style;

            this.$nextTick(_ => {
                this.visible = true;
            });

            this.smode =
                top - offset.scrollTop > size.screenHeight - size.height - 20
                    ? 'reverse'
                    : 'normal';
        },
        handleNodes(ev) {
            if (this.visible) {
                // 如果点击不在当前范围内，关闭
                if (this.autoHide && !contains(this.$el, ev.target)) {
                    this.onClose('overlay');
                }
                return false;
            }

            if (!this.target) {
                this.node = ev.target;
            }
        },
        onClose(type) {
            this.visible = false;
            if (type !== 'close') {
                this.$emit('close');
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.model-root {
    position: absolute;
    top: 0;
    width: 100%;
}

.m-model-box {
    position: absolute;
}

.model-top-enter-active,
.model-top-leave-active,
.model-down-enter-active,
.model-down-leave-active {
    transition-duration: 0.15s;
    transition-property: transform, opacity;
}

.model-down-enter-to {
    transform-origin: 50% 0 !important;
}

.model-down-enter,
.model-down-leave-to {
    transform: scale(1, 0.8) !important;
    opacity: 0.5 !important;
    transform-origin: 50% 0 !important;
}

.model-top-enter-to {
    transform-origin: 50% 100% !important;
}

.model-top-enter,
.model-top-leave-to {
    transform: scale(1, 0.8) !important;
    opacity: 0.5 !important;
    transform-origin: 50% 100% !important;
}
</style>
