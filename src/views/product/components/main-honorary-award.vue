<template>
    <div class="main-honorary-award">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">荣誉奖项</div>
            </div>
            <div class="media-items">
                <div class="media-item flex-center" v-for="n in 6" :key="n">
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
    name: 'MainHonoraryAward',
    components: {},
    data() {
        return {
            notNextTick: true,
            current: 0,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false,
                spaceBetween: 20,
                onSlideChangeEnd: v => {
                    this.current = v.realIndex;
                }
            }
        };
    },
    methods: {
        handlePrev() {
            this.$refs.boxSwipe.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe.swiper.slideNext();
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-honorary-award {
    padding: 74px 0 80px;

    .media-items {
        align-items: stretch;
        gap: 25px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin-top: 32px;

        .media-item {
            height: 300px;
            max-width: 410px;
            background: $gray-light;

            .image {
                width: auto;
                height: auto;
                object-fit: contain;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-honorary-award {
        padding: 90px 0 100px;

        .media-items {
            gap: 20px;
            grid-template-columns: repeat(2, 1fr);
            margin-top: 32px;

            .media-item {
                height: 220px;
                max-width: 325px;

                .image {
                    max-width: 160px;
                    max-height: 86px;
                }
            }
        }
    }
}
</style>
