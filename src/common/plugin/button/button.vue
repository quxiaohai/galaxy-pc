<script>
import { isNumber, isString, isArray } from 'lib/util/dataType';

export default {
    name: 'n-button',
    props: {
        icon: String,
        href: String,
        type: {
            type: String,
            default: 'dark' // light // blue
        },
        // 禁止冒泡
        stop: {
            type: Boolean,
            default: false
        },
        size: {
            type: String,
            default: 'middle' // big|small
        },
        disabled: {
            type: Boolean,
            default: false
        },
        loading: {
            // 加载中，发送中
            type: Boolean,
            default: false
        },
        loadingText: {
            // 加载文字
            type: String,
            default: ''
        },
        option: {
            type: Object,
            default() {
                return {
                    w: null, // 宽
                    h: null, // 高
                    p: null, // 内补白
                    r: null, // 圆角
                    fs: null, // 字体大小
                    c: null, // 字体颜色
                    bg: null, // 背景颜色
                    bc: null // 边框颜色
                };
            }
        }
    },
    watch: {
        option: {
            deep: true,
            handler() {
                this.formatBtn();
            }
        }
    },
    created() {
        this.formatBtn();
    },
    mounted() {},
    render(h) {
        return h(
            this.href ? 'a' : 'span',
            {
                class: [
                    'm-single-btn',
                    this.type,
                    this.size,
                    {
                        disabled: this.disabled,
                        loading: this.getLoading
                    },
                    'flex-center'
                ],
                style: this.style,
                on: {
                    click: this.clickBtn
                },
                attrs: this.href
                    ? {
                          href: this.href,
                          target: '_blank'
                      }
                    : {}
            },
            this.icon
                ? [
                      h('i', {
                          class: ['iconfont', 'icon-' + this.icon],
                          style: {
                              color: this.option.c,
                              fontSize: this.iconFontSize,
                              lineHeight: this.iconFontSize
                          }
                      }),
                      h(
                          'span',
                          this.getLoading
                              ? this.getLoadingText
                              : this.$slots.default
                      )
                  ]
                : this.getLoading
                ? this.getLoadingText
                : this.$slots.default
        );
    },
    data() {
        return {
            iconFontSize: null,
            fnLoading: false,
            style: {}
        };
    },
    computed: {
        getLoading() {
            return this.loading || this.fnLoading;
        },
        getLoadingText() {
            if (this.loadingText === '') {
                return this.$slots.default[0].text + ' ···';
            }
            return this.loadingText;
        }
    },
    methods: {
        /*******
         * 格式数据
         * @param v
         * @returns {string|undefined|*}
         */
        getUnit(v) {
            if (isNumber(v)) {
                return v + 'px';
            } else if (isString(v)) {
                return v;
            } else if (isArray(v)) {
                const arr = [];
                v.forEach(c => arr.push(this.getUnit(c)));
                return arr.join(' ');
            }
            return undefined;
        },
        /***********
         * 格式样式
         */
        formatBtn() {
            const obj = {};
            const map = {
                w: 'width',
                h: 'height',
                p: 'padding',
                r: 'border-radius',
                fs: 'font-size',
                c: 'color',
                bg: 'background-color',
                bc: 'border-color'
            };
            Object.keys(this.option).forEach(k => {
                const v = this.option[k];
                if (map[k]) {
                    obj[map[k]] = this.getUnit(v);
                }
            });

            if (obj.width) {
                obj.paddingLeft = 0;
                obj.paddingRight = 0;
            }
            if (obj.height) {
                obj.paddingTop = 0;
                obj.paddingBottom = 0;
                obj.lineHeight = obj.height;
            }

            this.iconFontSize = this.getUnit(this.option.fs);
            this.style = obj;
        },
        /*******
         * 设置loading状态
         */
        setLoading(bool) {
            this.fnLoading = !!bool;
        },
        /*********
         * 触发按钮
         */
        clickBtn(ev) {
            if (this.disabled) {
                this.$emit('disabled');
            } else if (!this.disabled && !this.getLoading) {
                this.$emit('click', {
                    loading: this.setLoading
                });
            }

            this.stop && ev.stopPropagation();
        }
    }
};
</script>

<style lang="scss" scoped>
@import '../../style/static';

%light {
    background-color: $white;
    border: 1px solid $gray-light;
    color: $gray-light;
}

%purple {
    background-color: $white;
    border: 1px solid $purple;
    color: $purple;
}

.m-single-btn {
    width: 188px;
    border-radius: 48px;
    font-size: $fs14;
    cursor: pointer;
    line-height: 48px;
    height: 48px;
    text-align: center;
    box-sizing: border-box;
    @extend %ellipsis-basic;

    &._flex {
        @extend %flex-center;
    }

    &._inline {
        display: inline-block;
    }

    &.big {
        line-height: 56px;
        height: 56px;
        width: 434px;
        font-size: $fs16;
    }

    &.small {
        width: 112px;
        font-size: $fs12;
        line-height: 32px;
        height: 32px;
    }

    &.dark {
        background: $purple;
        color: $white;

        &:hover {
            box-shadow: 0 4px 12px 0 rgba($purple, 0.35);
        }

        &:active {
            opacity: 0.6;
        }

        &.disabled,
        &.disabled:hover,
        &.disabled:active {
            background: rgba($gray-light, 0.2);
            color: $gray-light;
            box-shadow: none;
        }

        &.loading:hover,
        &.loading:active {
            box-shadow: none;
        }
    }

    &.red {
        background: linear-gradient(
            270deg,
            $red-gradient-start 0%,
            $red-gradient-end 100%
        );
        color: $white;

        &:hover {
            box-shadow: 0 4px 12px 0 rgba($red-gradient-end, 0.35);
        }

        &:active {
            opacity: 0.6;
        }

        &.disabled,
        &.disabled:hover,
        &.disabled:active {
            background: rgba($gray-light, 0.2);
            color: $gray-light;
            box-shadow: none;
        }

        &.loading:hover,
        &.loading:active {
            box-shadow: none;
        }
    }

    &.yellow {
        background: $purple;
        color: $white;

        &:hover {
            box-shadow: 0 4px 12px 0 rgba($yellow-gradient-end, 0.35);
        }

        &:active {
            opacity: 0.6;
        }

        &.disabled,
        &.disabled:hover,
        &.disabled:active {
            background: rgba($gray-light, 0.2);
            color: $gray-light;
            box-shadow: none;
        }

        &.loading:hover,
        &.loading:active {
            box-shadow: none;
        }
    }

    &.light {
        @extend %light;

        &:hover {
            background: rgba($gray-light, 0.1);
        }

        &:active {
            background: rgba($gray-light, 0.3);
        }

        &.disabled,
        &.disabled:hover,
        &.disabled:active {
            background: rgba($gray-light, 0.2);
            border: 1px solid rgba(151, 151, 151, 0.4);
        }

        &.loading:hover,
        &.loading:active {
            @extend %light;
        }
    }

    &.purple {
        @extend %purple;

        &:not(.loading):hover {
            background: rgba($purple, 0.1);
        }

        &:not(.loading):active {
            background: rgba($purple, 0.3);
        }

        &.disabled,
        &.disabled:hover,
        &.disabled:active {
            background: rgba($gray-light, 0.2);
            border: 1px solid rgba(151, 151, 151, 0.4);
        }

        &.loading:hover,
        &.loading:active {
            @extend %purple;
        }
    }

    &.disabled {
        color: $gray-light;
        cursor: not-allowed;
    }

    &.loading {
        opacity: 0.5 !important;
        cursor: not-allowed;
    }
}
</style>
