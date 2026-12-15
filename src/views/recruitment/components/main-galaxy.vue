<template>
    <div class="main-galaxy">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">在星途</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" class="next" />
                </div>
            </div>
        </div>
        <div class="page-width swiper-wrapper">
            <swiper
                :options="options"
                class="card-items flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe">
                <swiper-slide class="slide-card-item" v-for="n in 5" :key="n">
                    <div class="card-item">
                        <lazy-image
                            src="/assets/images/home/card-image1.jpg"
                        />
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>
<script>
import circleButton from 'common/components/circle-button';

export default {
    name: 'MainDevelopmentHistory',
    components: {
        circleButton
    },
    data() {
        return {
            notNextTick: true,
            current: 0,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false,
                loop: true,
                onSlideChangeEnd: v => {
                    this.current = v.realIndex;
                }
            }
        };
    },
    computed: {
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

.main-galaxy {
    padding: 74px 0 80px;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-wrapper {
        padding-right: 0;
    }

    .control-box {
        gap: 20px;
    }

    .slide-card-item {
        width: 620px;
    }

    .card-item {
        width: 600px;
        height: 400px;
    }
}

@media screen and (max-width: 799px) {
    .main-galaxy {
        padding: 96px 0 99px;

        .title-wrap {
            padding-bottom: 36px;
        }

        .control-box {
            gap: 28px;
        }

        .slide-card-item {
            width: 620px;
        }

        .card-item {
            width: 600px;
            height: 400px;
        }
    }
}
</style>
