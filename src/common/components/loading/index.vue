<template>
    <div>
        <slot />
        <div v-if="visible" class="m-loading-box flex-center">
            <div class="loading-text">
                <div class="galaxy"></div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'loading',
    props: {
        visible: {
            type: Boolean,
            default: false
        }
    }
};
</script>

<style lang="scss" scoped>
@import "~common/style/static";

.m-loading-box {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100vh;
    z-index: 99;
    background-color: #f0f0f0;

    .loading-text {
        width: 383px;
        height: 41px;
        background: linear-gradient(90deg, #DDDDDD 25%, #ffffff 37%, #DDDDDD 63%);
        background-size: 400% 100%;
        @include animation(skeleton-loading 1.6s ease infinite);

        .galaxy {
            background: url("~assets/images/comm/galaxy-loading.png") no-repeat;
            width: 383px;
            height: 41px;
            background-size: 100% 100%;
        }
    }

    @include keyframes(skeleton-loading) {
        0% {
            background-position: 100% 50%
        }

        to {
            background-position: 0 50%
        }
    }
}
</style>
