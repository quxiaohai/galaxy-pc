<template>
    <div class="fold-box" :class="{on: foldShow}" @click="handleToggle">
        <p
            class="content"
            :class="{more: moreShow}"
            ref="box"
            :style="boxStyle">
            <slot />
            <span class="up">
                <i class="iconfont icon-solid-down" v-if="moreShow" v-show="foldShow"></i>
            </span>
        </p>
        <div class="open flex-right" v-if="moreShow" v-show="!foldShow">
            <i class="iconfont icon-solid-down"></i>
        </div>
    </div>
</template>

<script>
export default {
    name: 'fold-box',
    props: {
        // 最小显示几行
        row: {
            type: Number,
            required: true
        },
        // 行高
        lineHeight: {
            type: Number,
            default: 20
        }
    },
    data() {
        return {
            // 是否需要显示更多钮
            moreShow: false,
            // 详情是否更多
            foldShow: false,
            scrollHeight: 0
        };
    },
    computed: {
        boxStyle() {
            const sty = { lineHeight: this.lineHeight + 'px' };
            if (this.moreShow && this.foldShow) {
                sty.height = this.scrollHeight + 'px';
            } else if (this.moreShow && !this.foldShow) {
                sty.height = this.row * this.lineHeight + 'px';
            }
            return sty;
        }
    },
    mounted() {
        this.initFold();
    },
    methods: {
        /********
         * 展开收缩切换
         */
        handleToggle() {
            this.foldShow = !this.foldShow;
        },
        // 初始化
        initFold() {
            this.$nextTick(() => {
                const node = this.$refs.box;
                if (!node) {
                    return;
                }
                this.scrollHeight = node.scrollHeight;
                if (this.scrollHeight > this.row * this.lineHeight) {
                    this.moreShow = true;
                }
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import "~common/style/static";

.fold-box {
    background: $white;
    position: relative;
    text-align: center;
    padding-top: 2px;

    .content {
        max-height: 400px;
        overflow: hidden;
        height: auto;
        word-break: break-word;

        &.more {
            cursor: pointer;
        }

        text-align: left;
        @include transition(all 0.3s);
    }

    .iconfont {
        font-size: 16px;
        line-height: 16px;
        color: $white-dark;
    }

    &.on {
        cursor: pointer;

        .up {
            display: inline-block;
            transform: rotate(180deg);
            cursor: pointer;
        }
    }

    .open {
        width: 20px;
        height: 20px;
        position: absolute;
        right: 0;
        bottom: 0;
        z-index: 9;
        background-color: $white;
        cursor: pointer;

        &:before {
            content: '';
            position: absolute;
            width: 24px;
            height: 100%;
            @include gradient-horizontal(rgba($white, 0.2), rgba($white, 1));
            left: -22px;
            top: 0;
            z-index: -1;
        }
    }
}
</style>
