<template>
    <ul
        class="m-drop-select"
        :class="[{shadow: option.shadow !== false}, theme]"
        :style="option.boxStyle">
        <li
            :style="option.itemStyle"
            class="item flex-between"
            @click="tapMenus(i)"
            v-for="(item, i) in list"
            :key="item.value + '-' + i"
            :class="{disabled: item.disabled, selected: item.value === value}">
            <span>{{ item.label }}</span>
            <span v-if="item.tag" class="tag">
                {{ item.tag }}
                <i v-if="item.value === value" class="iconfont icon-check"></i>
            </span>
            <i
                class="iconfont icon-check"
                v-else-if="option.checked !== false && item.value === value"></i>
        </li>
        <li class="data-empty" :style="option.itemStyle" v-if="empty && list.length === 0">{{ empty }}</li>
    </ul>
</template>

<script>
export default {
    name: 'drop-select',
    model: {
        prop: 'value',
        event: 'select'
    },
    props: {
        // 主题色
        theme: {
            type: String,
            default: 'light'// dark
        },
        visible: {
            type: Boolean,
            default: false
        },
        empty: String,
        // 样式配置
        option: {
            type: Object,
            default() {
                return {
                    shadow: true,// 默认有阴影
                    checked: true,
                    boxStyle: {},
                    itemStyle: {}
                };
            }
        },
        list: {
            type: Array,
            required: true,
            default() {
                return [];
            }
        },
        value: [Number, String]
    },
    watch: {
        visible(v) {
            v && this.scrollTo();
        }
    },
    mounted() {
        this.visible && this.scrollTo();
    },
    methods: {
        scrollTo() {
            const index = this.list.findIndex(r => r.value === this.value);
            this.$el.scrollTop = (parseInt(this.option.itemStyle.lineHeight) + 1) * index;
        },
        tapMenus(i) {
            const obj = this.list[i];
            if (obj.disabled) {
                return;
            }

            this.$emit('select', obj.value);
            this.$emit('change', {
                activeIndex: i,
                data: obj
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import "~common/style/static";

.m-drop-select {
    min-width: 84px;
    padding: 6px 16px;
    backdrop-filter: blur(8px);
    background-color: $white;

    border-radius: 0 0 4px 4px;
    box-sizing: border-box;
    max-height: 250px;
    overflow: auto;

    .data-empty {
        color: $white;
    }

    &.shadow {
        box-shadow: 0 2px 20px 0 rgba(11, 31, 62, 0.08);
        @include translateY(-4px);
        position: relative;

        &:before {
            content: '';
            width: 100%;
            height: 4px;
            top: 0;
            left: 0;
            position: absolute;
            background-color: $white;
        }
    }

    &.dark {
        background: $drop-bg;

        .item {
            border-bottom: 1px solid $white-light;
            color: $white;

            .iconfont {
                color: $white;
            }

            &:hover, &.selected {
                color: $white;
                font-weight: bold;
            }
        }
    }

    .item {
        line-height: 30px;
        width: 100%;
        cursor: pointer;
        color: $gray-light;
        font-size: $fs12;
        @extend %ellipsis-basic;

        .tag {
            position: relative;

            .iconfont {
                position: absolute;
                right: -16px;
            }
        }

        &:last-of-type {
            border: 0 none !important;
        }

        .iconfont {
            font-size: $fs10;
            color: $blue;
        }

        &:hover, &.selected {
            color: $blue;
        }

        &.disabled {
            color: $gray-light;
            cursor: not-allowed;

            &:hover, &:active {
                color: $gray-light;
            }
        }
    }
}
</style>
