<template>
    <div
        class="narwal-input"
        :style="inputStyle"
        :class="[
            type,
            type === 'textarea' ? 'flex-top' : 'flex-left',
            {
                'no-prefix': !$slots.prefix,
                'shift-down': shiftDown,
                focus: isFocus,
                disabled: disabled,
                mobile: $isMobile
            }
        ]"
    >
        <slot v-if="$slots.prefix" name="prefix" />
        <textarea
            v-if="type === 'textarea'"
            :maxlength="maxLength > 0 ? maxLength : 100000"
            class="u-textarea"
            :class="{ 'pr-40': allowClear }"
            @keyup.enter="keyEnter"
            v-model="content"
            :readonly="readonly"
            :disabled="disabled"
            :placeholder="placeholder"
            autocomplete="off"
            ref="textarea"
            :style="{ fontSize: inputStyle.fontSize }"
            @focus="handleFocus"
            @blur="handleBlur"
        ></textarea>
        <input
            v-else
            class="u-input"
            :class="{ 'pr-40': allowClear }"
            :maxlength="maxLength > 0 ? maxLength : 100000"
            @keyup.enter="keyEnter"
            v-model="content"
            :type="type"
            :disabled="disabled"
            :readonly="readonly"
            :placeholder="placeholder"
            autocomplete="off"
            ref="input"
            @focus="handleFocus"
            :style="{ fontSize: inputStyle.fontSize }"
            @blur="handleBlur"
        />
        <span
            class="allow-clear flex-center"
            :class="{ last: !$slots.suffix }"
            @click="content = ''"
            v-if="allowClear && content.length > 0"
        >
            <i class="iconfont icon-delete"></i>
        </span>
        <span class="sum-text" v-if="maxLength > 0 && type === 'textarea'"
            >{{ content.length }}/{{ maxLength }}</span
        >
        <slot v-if="$slots.suffix" name="suffix" />
    </div>
</template>

<script>
export default {
    name: 'n-input',
    props: {
        icon: String,
        disabled: {
            type: Boolean,
            default: false
        },
        allowClear: {
            type: Boolean,
            default: false
        },
        placeholder: String,
        // 样式
        inputStyle: {
            type: Object,
            default() {
                return {};
            }
        },
        // 是否只读
        readonly: {
            type: Boolean,
            default: false
        },
        type: {
            type: String,
            default: 'text'
        },
        value: [String, Number],
        maxLength: {
            type: Number,
            default: 0
        },
        shiftDown: {
            // 是否下移
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            isFocus: false,
            content: this.value || ''
        };
    },
    watch: {
        content(v) {
            this.$emit('input', v);
        },
        value(v) {
            this.content = v;
        }
    },
    methods: {
        handleFocus(ev) {
            this.$emit('focus', ev);
            this.isFocus = true;
        },
        handleBlur(ev) {
            this.$emit('blur', ev);
            this.isFocus = false;
        },
        keyEnter(ev) {
            this.$emit('enter', ev);
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.narwal-input {
    position: relative;
    display: inline-block;
    height: 56px;
    width: 269px;
    border-radius: 8px;
    border: solid 1px #e8e8e8;
    background-color: $white;
    color: $gray-dark;
    box-sizing: border-box;
    position: relative;
    transition: all 0.3s linear;

    &.shift-down {
        .u-textarea {
            @include translateY(20px);
        }

        .u-input {
            @include translateY(10px);
        }
    }

    &.textarea {
        border-radius: 8px;
        line-height: 28px;
        padding-top: 20px;
        padding-bottom: 20px;
        height: auto;

        .sum-text {
            position: absolute;
            bottom: 0;
            right: 7px;
            font-size: 12px;
            line-height: 20px;
            color: $gray;
        }
    }

    .allow-clear {
        position: absolute;
        top: 8px;
        right: 0;
        width: 40px;
        height: 40px;
        z-index: 10;
        background-image: url('~assets/images/svg/close.svg');
        background-size: 100% 100%;
    }

    .u-input,
    .u-textarea {
        box-sizing: border-box;
        transition: transform 0.3s;
        line-height: 18px;
        @include flex(1);
        border: 0 none;
        background: none;
        font-size: 14px;
        width: 100%;
        height: 100%;
    }

    &.no-prefix {
        .u-input,
        .u-textarea {
            padding-left: 24px;
            padding-right: 24px;
        }
    }

    .u-textarea {
        height: 100%;
        box-sizing: border-box;
        padding: 6px 0;
    }

    &:hover,
    &.focus {
        border-color: $purple;
    }

    //&.focus {
    //    box-shadow: 0 0 0 2px rgba($purple, 0.2);
    //}

    &.disabled {
        background-color: $white-light;
        border-color: $white-light;
        color: $gray-light;
    }

    &.mobile {
        height: 48px;
        &.textarea {
            padding-top: 10px;
            padding-bottom: 10px;
        }
        .allow-clear {
            top: 2px;
        }
    }
    &.mobile.no-prefix {
        .u-input,
        .u-textarea {
            padding-left: 12px;
            padding-right: 12px;
        }
    }

    .u-input.pr-40,
    .u-textarea.pr-40 {
        padding-right: 40px;
    }
    &.mobile.no-prefix {
        .u-input.pr-40,
        .u-textarea.pr-40 {
            padding-right: 40px;
        }
    }
}
.form-model-item.has-error .narwal-input {
    border-color: $orange;
}
</style>
