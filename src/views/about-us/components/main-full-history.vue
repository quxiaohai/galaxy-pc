<template>
    <div class="main-full-history">
        <div class="page-width">
            <div class="title-wrap flex-center">
                <div class="title title-xl">发展历程</div>
                <div class="control-box mobile-done:flex flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" theme="light" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" theme="light" class="next" />
                </div>
            </div>
        </div>
        <div class="swiper-wrapper">
            <circle-button @click="handlePrev" opacity size="large" icon="arrow-left" theme="light" class="prev" />
            <swiper
                :options="options"
                class="card-items flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe">
                <swiper-slide class="slide-card-item flex-center" v-for="n in 5" :key="n">
                    <div class="card-item">
                        <div class="cover flex-center">
                            <lazy-image
                                src="/assets/images/home/card-image1.jpg"
                            />
                        </div>
                        <div class="content-info flex-left">
                            <div class="name">2024</div>
                            <div class="desc">
                                累计260,000+ 名用户，发布Polaris、X Series、EC Compact、Helio F。Polaris荣获IF奖、红点奖；Galaxy
                                K荣获红点 奖；Ranger 3.0 Pro荣获美国好设计奖。
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
            <circle-button @click="handleNext" opacity size="large" icon="arrow-right" theme="light" class="next" />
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
                centeredSlides: !this.$isMobile,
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
            };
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

.main-full-history {
    padding: 74px 0 180px;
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
        position: relative;

        .circle-button {
            position: absolute;
            top: 50%;
            left: 50%;
            margin-left: -22px;
            transform: translateY(-50%);
            z-index: 2;

            &.prev {
                transform: translate3d(-548px, -50%, 0);
            }

            &.next {
                transform: translate3d(548px, -50%, 0);
            }
        }
    }

    .card-items {
        align-items: stretch;
    }

    .slide-card-item {
        width: 1024px;
    }

    .swiper-slide-active {
        .card-item {
            &:before {
                opacity: 0;
            }
            .content-info {
                opacity: 1;
            }
        }
    }

    .card-item {
        width: 1000px;
        height: 640px;
        background: rgba($black, 0.35);
        backdrop-filter: blur(15px);
        color: $white;
        position: relative;

        &:before {
            content: '';
            width: 100%;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            background: rgba($black, 0.6);
            transition: opacity 0.5s ease;
        }

        .cover {
            height: 100%;
        }

        .content-info {
            opacity: 0;
            position: absolute;
            width: 100%;
            left: 0;
            bottom: 0;
            height: 120px;
            padding: 0 40px;
            gap: 20px;
            background: rgba(0, 0, 0, 0.50);
            backdrop-filter: blur(15px);
            transition: opacity 1s ease;

            .name {
                font-weight: $fw700;
                font-size: $fs48;
                line-height: 1.2;
                white-space: nowrap;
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
        margin-top: 60px;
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
    .main-full-history {
        padding: 88px 0 80px;
        background-color: #000000;
        background-image: url('/assets/images/home/mb-background-image.jpg');

        .title-wrap {
            padding-bottom: 36px;
            justify-content: space-between;
        }

        .swiper-wrapper {
            padding: 0 0 0 40px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 26px;
        }

        .slide-card-item {
            width: 620px;
            justify-content: flex-start;
        }

        .card-item {
            width: 600px;
            height: 700px;
            &:before {
                display: none;
            }

            .cover {
                height: 400px;
            }

            .content-info {
                flex-direction: column;
                padding: 60px 40px 0;
                gap: 10px;
                position: static;
                align-items: flex-start;
                opacity: 1;

                .name {
                    font-size: $fs36;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.333;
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
