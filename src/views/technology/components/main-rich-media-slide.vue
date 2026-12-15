<template>
    <div class="main-rich-media-slide">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">电池与续航技术</div>
            </div>
            <div class="swiper-desktop desktop-done flex-top">
                <div class="slide-content flex-column">
                    <div class="slide-wrap flex-column" :class="{active: n === current + 1}" v-for="n in 5" :key="n">
                        <div class="name">大容量锂电池{{n}}</div>
                        <div class="desc">
                            大容量锂电池一般指大单体电芯（百 Ah 级）或者由多串多并电芯组成的电池组，常见分为磷酸铁锂 LFP、三元
                            NMC两大路线，家用储能、房车、户外电源、光伏离网、电动车、电网储能最常用。<br />
                            大容量锂电池一般指大单体电芯（百 Ah 级）或者由多串多并电芯组成的电池组，常见分为磷酸铁锂 LFP、三元
                            NMC两大路线，家用储能、房车、户外电源、光伏离网、电动车、电网储能最常用。
                        </div>
                    </div>
                    <div class="control-box flex-left">
                        <circle-button @click="handlePrev" :disabled="current === 0" icon="arrow-left" class="prev" />
                        <circle-button @click="handleNext" :disabled="current === 4" icon="arrow-right" class="next" />
                    </div>
                </div>
                <swiper
                    :options="options"
                    class="card-items flex-top"
                    :not-next-tick="notNextTick"
                    ref="boxSwipe1">
                    <swiper-slide class="card-item" v-for="n in 5" :key="n">
                        <div class="media flex-center">
                            <lazy-image
                                src="/assets/images/home/card-image1.jpg"
                            />
                        </div>
                    </swiper-slide>
                </swiper>
            </div>
            <swiper
                :options="options"
                class="card-items mobile-done:flex flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe2">
                <swiper-slide class="slide-card-item" v-for="n in 5" :key="n">
                    <div class="card-item">
                        <div class="cover flex-center">
                            <lazy-image
                                src="/assets/images/home/card-image1.jpg"
                            />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">大容量电池</div>
                            <div class="desc">
                                骨传导是指通过颞骨传递声波信号的一种方式。与传统的气传导耳机不同，骨传导耳机若想达到出色的音质水平，具有极高的声学技术
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>
<script>
import circleButton from 'common/components/circle-button/index.vue';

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
                onSlideChangeEnd: v => {
                    this.current = v.realIndex;
                }
            }
        };
    },
    computed: {},
    methods: {
        handlePrev() {
            this.$refs.boxSwipe1.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe1.swiper.slideNext();
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.main-rich-media-slide {
    padding: 74px 0 80px;
    background-color: #ffffff;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-desktop {
        background: $gray-light;
        position: relative;
        height: 480px;
    }

    .slide-content {
        height: 100%;
        justify-content: space-between;
        padding: 56px 40px 40px;
    }

    .slide-wrap {
        gap: 18px;
        display: none;

        &.active {
            display: flex;
        }

        .name {
            font-size: $fs32;
            font-weight: $fw700;
            color: $black;
            line-height: 1.2;
        }

        .desc {
            color: $gray-simple;
            font-size: $fs16;
            line-height: 1.5;
        }
    }

    .card-items {
        min-width: 640px;
        width: 640px;
        height: 480px;
    }

    .control-box {
        gap: 20px;
    }

    .card-item {
        width: 100%;
        height: 100%;

        .media {
            height: 100%;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-rich-media-slide {
        padding: 74px 0 80px;

        .title-wrap {
            padding-bottom: 36px;
        }

        .page-width {
            padding-right: 0;
        }

        .slide-card-item {
            width: 616px;
        }

        .card-items {
            width: 100%;
            min-width: auto;
            height: auto;
        }

        .card-item {
            width: 600px;
            background: $gray-light;

            .cover {
                height: 480px;
            }

            .content-info {
                padding: 36px 40px 42px;
                gap: 16px;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    color: $gray-simple;
                    line-height: 1.41;
                }
            }
        }
    }
}
</style>
