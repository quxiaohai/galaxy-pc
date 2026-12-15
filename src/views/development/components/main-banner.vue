<template>
    <div class="main-banner">
        <div class="content flex-column">
            <div class="title-xl">
                <p>{{ desc ? '实验室' : '研发实力'}}</p>
            </div>
            <div v-if="desc" class="intro">{{ desc }}</div>
        </div>
        <lazy-image src="/assets/images/home/banner-image.jpg" class="desktop-done" />
        <lazy-image src="/assets/images/home/mb-banner-image.jpg" class="mobile-done" />
    </div>
</template>

<script>
export default {
    name: 'MainBanner',
    props: {
        desc: String
    },
    computed: {},
    components: {},
    data() {
        return {};
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-banner {
    width: 100%;
    position: relative;
    aspect-ratio: 1920 / 640;

    .content {
        max-width: $page-width;
        @include center;
        width: 100%;
        gap: 32px;
        align-items: flex-start;
    }

    .title-xl {
        color: $white;
        line-height: 1.333;
    }

    .intro {
        color: rgba($white, 0.7);
        line-height: 1.5;
        margin-top: -18px;
        font-size: 16px;
    }
}

@media screen and (max-width: 799px) {
    .main-banner {
        width: 100%;
        position: relative;
        aspect-ratio: 750 / 500;

        .content {
            gap: 32px;
            left: 0;
            bottom: 0;
            top: auto;
            transform: translate3d(0, 0, 0);
            padding: 40px;
        }

        .title-xl {
            font-size: $fs48;
        }

        .intro {
            margin-top: -18px;
            font-size: 28px;
        }
    }
}
</style>
