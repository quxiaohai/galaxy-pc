<template>
    <div class="main-product-card">
        <div class="page-width">
            <div class="title-wrap flex-between">
                <div class="title title-xl">旗舰产品</div>
                <div class="control-box flex-right">
                    <circle-button @click="handlePrev" icon="arrow-left" class="prev" />
                    <circle-button @click="handleNext" icon="arrow-right" class="next" />
                </div>
            </div>
            <swiper
                :options="options"
                class="product-items flex-top"
                :not-next-tick="notNextTick"
                ref="boxSwipe">
                <swiper-slide class="slide-product-item" v-for="n in 5" :key="n">
                    <div class="product-item">
                        <div class="cover flex-center">
                            <lazy-image
                                src="/assets/images/home/product-image1.png"
                            />
                        </div>
                        <div class="head-info flex-column">
                            <div class="name">Heybike Ranger 3.0 Pro</div>
                            <div class="spec">

                                90 英里续航 / 扭矩传感器 / NFC 解锁
                            </div>
                            <span class="tag">高扭矩全地形折叠车</span>
                        </div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>
<script>
import circleButton from 'common/components/circle-button';

export default {
    name: 'MainProductCard',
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
                loop: true,
                autoplayDisableOnInteraction: false,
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

.main-product-card {
    padding: 74px 0 80px;

    .product-items {
        align-items: stretch;
        padding-top: 26px;
    }

    .control-box {
        gap: 20px;
    }

    .slide-product-item {
        width: 325px;
    }

    .product-item {
        width: 305px;
        height: 100%;
        background-color: $gray-light;
        color: #000000;
        padding: 25px 20px;

        .cover {
            height: 200px;

            .image {
                object-fit: contain;
            }
        }

        .head-info {
            padding-top: 28px;
            gap: 10px;
            align-items: flex-start;

            .name, .spec, .tag {
                line-height: 1.2;
            }

            .name {
                font-weight: $fw700;
                font-size: $fs24;
                letter-spacing: -0.48px;
            }

            .spec {
                font-size: $fs12;
            }

            .tag {
                color: #888;
                text-align: center;
                font-size: $fs14;
                min-width: 160px;
                padding: 3px 12px;
                border-radius: 90px;
                border: 1px solid $gray;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-product-card {
        padding: 92px 0 100px;

        .page-width {
            padding-right: 0;
        }

        .title-wrap {
            padding-right: 40px;
        }

        .product-items {
            padding-top: 26px;
        }

        .control-box {
            gap: 28px;
        }

        .slide-product-item {
            width: 500px;
        }

        .product-item {
            width: 480px;
            height: 600px;
            padding: 56px 30px 0;

            .cover {
                height: 280px;
            }

            .head-info {
                padding-top: 84px;
                gap: 11px;

                .name {
                    font-size: $fs36;
                    letter-spacing: -0.72px;
                }

                .spec {
                    font-size: $fs20;
                }

                .tag {
                    font-size: $fs20;
                    min-width: 160px;
                    padding: 6px 28px;
                    border-radius: 90px;
                    border-width: 1.6px;
                }
            }
        }
    }
}
</style>
