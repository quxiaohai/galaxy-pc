<template>
    <div class="main-development-history">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">发展历程</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" theme="light" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" theme="light" class="next" />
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
                        <div class="cover flex-center">
                            <lazy-image
                                src="/assets/images/home/card-image1.jpg"
                            />
                        </div>
                        <div class="content-info flex-column">
                            <div class="name">2024</div>
                            <div class="desc">
                                累计200,000+ 名用户，发布Hero、Hauler、Galaxy 系列。Hero荣获法国设计奖；Galaxy T、Galaxy K荣获德国设计。
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
        <div class="page-width flex-center">
            <div class="progress">
                <div :style="getStyle" class="progress-bar"></div>
            </div>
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
        getStyle() {
            return {
                transform: `translateX(-${(4 - this.current) * 100 / 5}%)`
            }
        }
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

.main-development-history {
    padding: 74px 0 80px;
    background-color: #000000;
    background-image: url('/assets/images/home/background-image.jpg');
    background-repeat: no-repeat;
    background-position: center bottom;
    background-size: contain;
    overflow: hidden;

    .title {
        color: $white;
    }

    .title-wrap {
        padding-bottom: 26px;
    }

    .swiper-wrapper {
        padding-right: 0;
    }

    .card-items {
        align-items: stretch;
    }

    .control-box {
        gap: 20px;
    }

    .slide-card-item {
        width: 620px;
    }

    .card-item {
        width: 600px;
        height: 100%;
        background: rgba($black, 0.35);
        backdrop-filter: blur(15px);
        color: $white;

        .cover {
            height: 400px;
        }

        .content-info {
            padding: 35px 40px;
            gap: 10px;

            .name {
                font-weight: $fw700;
                font-size: 24px;
                line-height: 1.2;
            }

            .desc {
                font-size: $fs16;
                line-height: 1.5;
                word-break: break-word;
                color: $white;
                opacity: 0.7;
            }
        }
    }

    .progress {
        margin-top: 40px;
        background: #D9D9D9;
        width: 400px;
        height: 2px;
        overflow: hidden;

        .progress-bar {
            background: $theme-color;
            width: 100%;
            height: 2px;
            transform: translateX(-100%);
            transition: transform 0.5s;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-development-history {
        padding: 74px 0 80px;
        background-color: #000000;
        background-image: url('/assets/images/home/mb-background-image.jpg');

        .title-wrap {
            padding-bottom: 26px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 20px;
        }

        .slide-card-item {
            width: 620px;
        }

        .card-item {
            width: 600px;
            height: 700px;

            .cover {
                height: 400px;
            }

            .content-info {
                padding: 60px 40px 0;
                gap: 10px;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.41;
                }
            }
        }

        .progress {
            margin-top: 60px;
            width: 400px;
            height: 3px;

            .progress-bar {
                height: 3px;
            }
        }
    }
}
</style>
