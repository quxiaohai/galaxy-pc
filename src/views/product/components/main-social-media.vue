<template>
    <div class="main-social-media">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">媒体推荐</div>
            </div>
            <div class="media-items">
                <div class="media-item flex-center" v-for="n in 8" :key="n">
                    <lazy-image
                        :src="`/assets/images/product/social-media-icon${n}.png`"
                    />
                </div>
            </div>
        </div>
    </div>
</template>
<script>

export default {
    name: 'MainSocialMedia',
    components: {},
    data() {
        return {
        };
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-social-media {
    padding-top: 70px;

    .media-items {
        align-items: stretch;
        gap: 24px;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        margin-top: 26px;

        .media-item {
            height: 150px;
            background: $white;
            max-width: 302px;
            border: 2px solid #EEE;

            .image {
                width: auto;
                height: auto;
                object-fit: contain;
            }
        }
    }
}

@media screen and (max-width: 799px) {

    .main-social-media {
        padding-top: 92px;

        .media-items {
            gap: 20px;
            grid-template-columns: repeat(2, 1fr);
            margin-top: 32px;

            .media-item {
                height: 150px;
                max-width: 325px;
                border-width: 3px;

                .image {
                    max-width: 200px;
                    max-height: 57px;
                }
            }
        }
    }
}
</style>
