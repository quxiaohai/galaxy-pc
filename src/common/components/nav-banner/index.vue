<template>
    <div class="nav-banner-box _" :class="{ fixed, visible }">
        <div class="box flex-between">
            <div class="title">{{ title }}</div>
            <div class="info flex-left">
                <span class="link" @click="handleScrollTop">概述</span>
                <span class="link" @click="handleScrollParams">参数</span>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'nav-banner',
    props: {
        title: {
            type: String,
            default: ''
        },
        fixed: {
            type: Boolean,
            default: false
        },
        visible: {
            type: Boolean,
            default: true
        }
    },
    methods: {
        handleScrollTop() {
            this.$emit('scroll', 0);
        },
        handleScrollParams() {
            this.$emit('params');
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.nav-banner-box {
    width: 100%;
    position: absolute;
    background-color: rgba($white, 0.85);
    height: 70px;
    border-top: 1px solid rgba($white, 0.85);
    z-index: 11;
    transition: all 0.3s linear;
    opacity: 0;
    box-sizing: border-box;

    &.visible,
    &:hover {
        opacity: 1;
    }

    &._ {
        top: $navigation-bar-height - 10px;
        .box {
            padding-top: 10px;
        }

        &.fixed {
            position: fixed;
            top: -10px;
            left: 0;
        }
    }

    .box {
        max-width: $navigation-bar-width;
        width: 100%;
        @include center;
    }

    .title {
        color: $black;
        font-size: $fs20;
    }

    .info {
        .link {
            color: $black;
            font-size: $fs14;
            margin: 0 20px;
            cursor: pointer;

            &:hover {
                color: $purple;
            }
        }

        .btn {
            margin-left: 34px;
        }
    }
}
</style>
