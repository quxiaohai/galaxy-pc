<template>
    <div class="main-dislocation-slide">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">车架与结构</div>
            </div>
            <div class="swiper-desktop desktop-done flex-left">
                <div class="slide-box flex-top" :style="slideStyle">
                    <div class="slide-item" v-for="n in 5" :key="n" :class="{active: selected === n - 1}">
                        <div class="slice-info">
                            <lazy-image
                                src="/assets/images/home/card-image1.jpg"
                            />
                            <div class="name">航空铝合金车架</div>
                        </div>
                    </div>
                </div>
                <div class="control-box flex-right">
                    <circle-button @click="onSlidePrev" :disabled="selected === 0" icon="arrow-left" class="prev" />
                    <circle-button @click="onSlideNext" :disabled="selected === 4" icon="arrow-right" class="next" />
                </div>
            </div>
            <swiper
                :options="options"
                class="card-items mobile-done:flex flex-top"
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
                            <div class="name">航空铝合金车架</div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
            <div class="mobile-done:flex dots flex-center">
                <span v-for="n in 5" class="dot" :key="n" :class="{active: n === current + 1}"></span>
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
            selected: 0,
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
            };
        },
        slideStyle() {
            return {
                transform: `translateX(-${this.selected * 290}px)`
            }
        }
    },
    methods: {
        onSlidePrev() {
            this.selected -= 1;
            this.selected = Math.max(0, this.selected);
        },
        onSlideNext() {
            this.selected += 1;
            this.selected = Math.min(4, this.selected);
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-dislocation-slide {
    padding: 74px 0 80px;
    background-color: $white;
    overflow: hidden;

    .title-wrap {
        padding-bottom: 26px;
    }

    .control-box {
        position: absolute;
        right: 0;
        bottom: 0;
    }

    .swiper-desktop {
        padding-right: 0;
        overflow: hidden;
        position: relative;
    }

    .slide-box {
        transition: transform 0.5s linear;
        height: 702px;
    }

    .slide-item {
        width: 290px;
        height: 480px;
        white-space: nowrap;
        padding-right: 16px;
        transition: width 0.5s linear, height 0.5s linear;

        &.active {
            width: 716px;
            height: 702px;
        }

        .slice-info {
            width: 100%;
            height: 100%;
            position: relative;
            background: $black;
        }

        .name {
            width: 100%;
            left: 0;
            bottom: 0;
            position: absolute;
            color: $white;
            font-size: $fs24;
            line-height: 1.2;
            padding: 30px;
        }
    }

    .control-box {
        gap: 20px;
    }
}

@media screen and (max-width: 799px) {
    .main-dislocation-slide {
        padding: 74px 0 80px;

        .page-width {
            padding-right: 0;
        }

        .title-wrap {
            padding-bottom: 32px;
        }

        .card-items {
            gap: 20px;
        }

        .control-box {
            gap: 20px;
        }

        .slide-card-item {
            width: 616px;
        }

        .card-item {
            width: 600px;
            height: 670px;

            .cover {
                width: 100%;
                height: 100%;
            }

            .content-info {
                position: absolute;
                bottom: 0;
                left: 0;
                padding: 40px;

                .name {
                    font-size: $fs36;
                    color: $white;
                    line-height: 1.2;
                }
            }
        }

        .dots {
            padding-top: 40px;
            gap: 16px;

            .dot {
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: #E0E0E0;
                transition: background-color 0.3s;

                &.active {
                    background: #000000;
                }
            }
        }
    }
}
</style>
