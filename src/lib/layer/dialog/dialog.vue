<template>
    <div class="m-dialog-common" :class="{'pc-wait': opts.wait}">
        <div class="header" v-if="opts.header && !opts.wait">
            <div class="icon flex-center" v-if="opts.icons">
                <i class="iconfont" :style="{color: opts.icons.color}" :class="`icon-${opts.icons.icon}`"></i>
            </div>
            <div class="dialog-title" v-if="isAlert && opts.title" v-html="opts.title"></div>
            <a
                href="javascript:void(0);"
                v-if="opts.close"
                v-href.report="option.closeReport"
                @click="closeDialog"
                class="close"></a>
        </div>
        <div class="dialog-wait flex-center" v-if="opts.wait">
            <div class="loading">
                <i class="item" v-for="n in 8" :key="n"></i>
            </div>
            <div class="wait-text">{{ opts.wait === true ? 'loading' : opts.wait }}</div>
        </div>
        <div class="dialog-content" v-if="!opts.wait"
             :class="{alert: isAlert, input: option.inputs}">
            <slot></slot>
        </div>
        <div class="dialog-input flex-center" v-if="option.inputs">
            <n-input
                v-model="value"
                ref="nInput"
                :input-style="option.inputs.style"
                :placeholder="option.inputs.placeholder"/>
        </div>
        <div
            class="dialog-items"
            :class="opts.buts.length > 1 ? 'flex-between' : 'flex-center'"
            v-if="!opts.wait && opts.buts.length > 0">
            <n-button
                v-for="(item, i) in opts.buts"
                :key="i"
                v-href.report="item.report"
                :href='item.href'
                @click="butClick(item.id, item, $event)"
                :option="{w: opts.buts.length > 1 ? 208 : item.width || 440, h: 56}"
                :type="item.type">
                {{ item.text }}
            </n-button>
        </div>
    </div>
</template>
<script>

export default {
    props: {
        option: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        return {
            value: this.option.inputs ? this.option.inputs.value || '' : '',
            verify: '',
            opts: Object.assign({
                header: true,
                wait: false,
                close: true,
                buts: []
            }, this.option)
        };
    },
    mounted() {
        this.$popup().bind('show', this.focus);
    },
    computed: {
        isAlert() {
            const type = this.opts.type;
            return ['alert', 'open', 'confirm'].includes(type);
        }
    },
    methods: {
        focus() {
            setTimeout(() => {
                const input = this.$refs.nInput;
                if (input) {
                    input.focus();
                }
            }, 80);
        },
        butClick(key, item, opts) {
            const obj = this.option.inputs;
            if (obj && (obj.min || obj.max)) {
                if (obj.min && this.value.length < obj.min.value) {
                    return this.$layer.warning(obj.min.message);
                } else if (obj.max && this.value.length > obj.max.value) {
                    return this.$layer.warning(obj.max.message);
                }
            }

            this.$emit('click', {key: key, item: item, value: this.value, loading: opts.loading});
        },
        closeDialog() {
            this.$emit('hide');
        }
    }
};
</script>
<style lang="scss" scoped>
@import "../../../common/style/static";

.m-dialog-common { //自定义弹出框
    box-sizing: border-box;
    background: $white;
    border-radius: 16px;
    box-shadow: 0 20px 20px -10px rgba($gray, 0.2);
    border: solid 1px $white-light;
    background-color: $white;

    &.pc-wait {
        background: none;
        box-shadow: none;
        border: 0 none;
    }

    .dialog-title {
        font-size: 24px;
        line-height: 24px;
        font-weight: 500;
        color: $gray-dark;
        padding: 0 72px 24px;
        text-align: center;
    }

    .dialog-wait {
        height: 100px;
        min-width: 100px;
        max-width: 272px;
        border-radius: 5px;
        background-color: rgba($white, 0.8);
        box-shadow: 0 2px 6px 0 rgba(11, 31, 62, 0.08);

        .loading {
            position: absolute;
            top: 35px;

            .item {
                display: block;
                height: 10px;
                width: 2px;
                border-radius: 2px;
                position: absolute;
                background-color: $black;
            }

            .item:nth-child(1) {
                top: 12.5px;
                left: 0;
                @include animation(waitLoading 1s ease 0s infinite);
            }

            .item:nth-child(2) {
                top: 8.5px;
                left: 8.5px;
                @include rotate(-45deg);
                @include animation(waitLoading 1s ease -0.12s infinite);
            }

            .item:nth-child(3) {
                top: 0;
                left: 12.5px;
                @include rotate(-90deg);
                @include animation(waitLoading 1s ease -0.24s infinite);
            }

            .item:nth-child(4) {
                top: -8.5px;
                left: 8.5px;
                @include rotate(45deg);
                @include animation(waitLoading 1s ease -0.36s infinite);
            }

            .item:nth-child(5) {
                top: -12.5px;
                left: 0;
                @include animation(waitLoading 1s ease -0.48s infinite);
            }

            .item:nth-child(6) {
                top: -8.5px;
                left: -8.5px;
                @include rotate(-45deg);
                @include animation(waitLoading 1s ease -0.6s infinite);
            }

            .item:nth-child(7) {
                top: 0;
                left: -12.5px;
                @include rotate(-90deg);
                @include animation(waitLoading 1s ease -0.72s infinite);
            }

            .item:nth-child(8) {
                top: 8.5px;
                left: -8.5px;
                @include rotate(45deg);
                @include animation(waitLoading 1s ease -0.84s infinite);
            }
        }

        .wait-text {
            padding: 50px 10px 0;
            font-size: 14px;
            @extend %ellipsis-basic;
            color: $black;
        }
    }

    .header {
        padding-top: 64px;

        .icon {
            color: $blue;
            margin-bottom: 16px;

            .iconfont {
                font-size: 32px;
            }
        }

        > .close {
            -moz-appearance: none;
            -webkit-appearance: none;
            cursor: pointer;
            display: inline-block;
            height: 22px;
            width: 22px;
            position: absolute;
            right: 32px;
            top: 32px;
            @include transition(all 0.3s);

            &:hover {
                &:after,
                &:before {
                    background-color: $gray-dark;
                }
            }
        }

        > .close:after,
        > .close:before {
            content: "";
            display: block;
            height: 2px;
            left: 50%;
            margin-left: -50%;
            margin-top: -1px;
            position: absolute;
            top: 50%;
            width: 24px;
            background-color: $gray-light;
        }

        > .close:before {
            transform: rotate(45deg);
        }

        > .close:after {
            transform: rotate(-45deg);
        }
    }

    .dialog-content {
        overflow-y: auto;
        overflow-x: hidden;
        min-width: 584px;
        word-break: break-all;
        font-size: 16px;
        padding: 0 72px;
        box-sizing: border-box;
        color: $gray-dark;

        &.alert {
            min-height: auto;
            text-align: center;
            line-height: 18px;
            font-size: 14px;
            color: $gray-light;
            word-break: break-word;
        }
    }

    .dialog-input {
        padding: 10px 72px 0;
    }

    .dialog-items {
        padding: 40px 72px 64px;
    }
}

@include keyframes(waitLoading) {
    50% {
        opacity: 0.1;
    }
    100% {
        opacity: 1;
    }
}
</style>
