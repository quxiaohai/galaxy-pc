<template>
    <div class="main-product-slide">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">旗舰产品</div>
                <ul class="slide-tabs flex-left">
                    <li @click="onChangeSlide(0)" :class="{active: current === 0}" class="tab w22">全部</li>
                    <li @click="onChangeSlide(1)" :class="{active: current === 1}" class="tab w22">折叠</li>
                    <li @click="onChangeSlide(2)" :class="{active: current === 2}" class="tab w22">通勤</li>
                    <li @click="onChangeSlide(3)" :class="{active: current === 3}" class="tab w22">悬挂</li>
                </ul>
            </div>
            <div class="product-items desktop-done">
                <div class="product-item" v-for="n in 5" :key="n">
                    <div class="cover flex-center">
                        <lazy-image
                            src="/assets/images/home/product-image1.png"
                        />
                    </div>
                    <div class="head-info flex-column">
                        <div class="name">Heybike Ranger 3.0 Pro</div>
                        <div class="desc">
                            旗舰舒适折叠式 20 英寸 x 4 英寸胖胎电动自行车
                        </div>
                        <ul class="param-items flex-top">
                            <li class="item flex-column" v-for="n in 6" :key="n">
                                <span class="text">峰值功率</span>
                                <span class="value w22">750W</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <swiper :options="options" :not-next-tick="notNextTick" class="product-items mobile-done">
                <swiper-slide class="slide-product-item" v-for="n in 5" :key="n">
                    <div class="product-item">
                        <div class="cover flex-center">
                            <lazy-image
                                src="/assets/images/home/product-image1.png"
                            />
                        </div>
                        <div class="head-info flex-column">
                            <div class="name">Heybike Ranger 3.0 Pro</div>
                            <div class="desc">
                                旗舰舒适折叠式 20 英寸 x 4 英寸胖胎电动自行车
                            </div>
                            <ul class="param-items flex-top">
                                <li class="item flex-column" v-for="n in 6" :key="n">
                                    <span class="text">峰值功率</span>
                                    <span class="value w22">750W</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>
<script>

export default {
    name: 'MainProductSlide',
    components: {},
    data() {
        return {
            notNextTick: true,
            current: 0,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false
            }
        };
    },
    methods: {
        handlePrev() {
            this.$refs.boxSwipe.swiper.slidePrev();
        },
        handleNext() {
            this.$refs.boxSwipe.swiper.slideNext();
        },
        onChangeSlide(index) {
            this.current = index;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-product-slide {
    padding: 74px 0 80px;

    .slide-tabs {
        gap: 40px;

        .tab {
            line-height: 48px;
            font-size: $fs20;
            color: $gray;
            position: relative;
            cursor: pointer;
            transition: color 0.3s, transform 0.3s;

            &:before {
                content: '';
                width: calc(100% + 8px);
                height: 2px;
                background: #000000;
                position: absolute;
                left: 0;
                margin-left: -4px;
                bottom: 1px;
                transform: scaleX(0);
                transition: transform .3s;
            }

            &:hover {
                color: $black;
            }

            &.active {
                color: $black;

                &:before {
                    transform: scaleX(1);
                }
            }
        }
    }

    .product-items {
        align-items: stretch;
        gap: 30px 25px;
        padding-top: 26px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);

        &.mobile-done {
            display: none;
        }
    }

    .product-item {
        max-width: 410px;
        height: 100%;
        color: #000000;
        border: 1px solid #EEE;
        background: #FFF;

        .cover {
            padding: 10px 40px;
            height: 280px;
            background-color: $gray-light;

            .image {
                object-fit: contain;
            }
        }

        .head-info {
            padding: 26px 24px;
            gap: 10px;
            align-items: flex-start;

            .name, .desc {
                line-height: 1.2;
            }

            .name {
                font-weight: $fw700;
                font-size: $fs24;
                letter-spacing: -0.48px;
            }

            .desc {
                font-size: $fs14;
                color: rgba($black, 0.7);
            }
        }

        .param-items {
            padding-top: 24px;
            line-height: 1.2;
            flex-wrap: wrap;
            width: 100%;
            gap: 20px 0;

            .item {
                width: 33%;
            }
            .text {
                color: $gray;
            }
            .value {
                padding-top: 3px;
                color: $black;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-product-slide {
        padding: 100px 0 0;

        .title-wrap {
            flex-direction: column;
            align-items: flex-start;
            gap: 40px;
        }

        .page-width {
            padding-right: 0;
        }

        .slide-tabs {
            gap: 45px;

            .tab {
                line-height: 62px;
                font-size: $fs30;
                padding: 0 8px;

                &:before {
                    margin-left: 0;
                    width: 100%;
                    height: 4px;
                    bottom: 0;
                }
            }
        }

        .product-items {
            gap: 0;
            padding-top: 60px;
            &.desktop-done {
                display: none;
            }
            &.mobile-done {
                display: block;
            }
        }

        .slide-product-item {
            width: 624px;
        }

        .product-item {
            max-width: 100%;
            width: 600px;
            height: 774px;
            border-width: 2px;

            .cover {
                padding: 10px 60px;
                height: 400px;
            }

            .head-info {
                padding: 44px 36px;
                gap: 12px;

                .name {
                    font-size: $fs36;
                    letter-spacing: -0.72px;
                }

                .desc {
                    font-size: $fs24;
                }
            }

            .param-items {
                padding-top: 44px;
                gap: 26px 0;

                .text {
                    font-size: $fs20;
                }
                .value {
                    font-size: $fs24;
                    padding-top: 6px;
                }
            }
        }
    }
}
</style>
