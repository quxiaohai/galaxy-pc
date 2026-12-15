<template>
    <button @click="onClick" class="circle-button flex-center" :class="[size, theme, {opacity: opacity}]" :disabled="disabled">
        <i class="iconfont" :class="`icon-${icon}`" />
    </button>
</template>

<script>
export default {
    name: 'circle-button',
    props: {
        icon: {
            type: String,
            default: 'arrow-left',
        },
        size: {
            type: String,
            default: 'default'
        },
        theme: {
            /// 显示主题，接收[light, dark]
            type: String,
            default: 'dark'
        },
        disabled: {
            type: Boolean,
            default: false
        },
        opacity: {
            type: Boolean,
            default: false
        }
    },
    methods: {
        onClick(ev) {
            if (this.disabled) return false;
            this.$emit('click', ev);
        }
    }
};
</script>

<style scoped lang="scss">
@import '~common/style/_variable.scss';

.circle-button, ._ {
    background: none;
    outline: none;
    --border-color: 255, 255, 255;
    --border-opacity-color: rgb(var(--border-color));
    border: 2px solid var(--border-opacity-color);
    --size: 40px;
    border-radius: 100px;
    width: var(--size);
    height: var(--size);

    &[disabled] {
        cursor: not-allowed;
        opacity: 0.4;
    }

    &.opacity {
        --border-opacity-color: rgba(var(--border-color), 0.4);
        transition: border-color 0.3s;
    }

    &.large {
        --size: 44px;

        .iconfont {
            font-size: $fs18;
            font-weight: $fw500;
        }
    }

    &:not([disabled]):hover {
        --border-opacity-color: rgb(var(--border-color));

        .iconfont {
            transform: translateX(2px) scale(1.1);
            &.icon-arrow-left {
                transform: translateX(-2px) scale(1.1);
            }
        }
    }

    .iconfont {
        color: rgb(var(--border-color));
        font-size: $fs16;
        font-weight: $fw400;
        transition: transform 0.3s;
    }

    &.dark {
        --border-color: 0, 0, 0;
    }
}

@media screen and (max-width: 799px){
    .circle-button {
        border-width: 2px;
        --size: 56px;

        &.large {
            --size: 64px;

            .iconfont {
                font-size: $fs24;
            }
        }

        .iconfont {
            font-size: $fs22;
        }
    }
}
</style>
