<template>
    <div class="main-banner-slide">
        <swiper
            :options="options"
            class="box-swipe swiper-no-swiping swiper-home"
            :not-next-tick="notNextTick"
            ref="boxSwipe"
        >
            <swiper-slide class="slide">
                <div class="content flex-column">
                    <div class="title-xl">
                        <p>Yozma IN 10</p>
                        <p>系列</p>
                    </div>
                    <m-button to="/product/s1max" type="plain" icon="arrow-right">
                        了解更多
                    </m-button>
                </div>
                <lazy-image src="/assets/images/index/index-banner.jpg" />
            </swiper-slide>
            <swiper-slide class="slide">
                <div class="content flex-column">
                    <div class="title-xl">
                        <p>Yozma IN 10</p>
                        <p>系列</p>
                    </div>
                    <m-button to="/product/s1max" type="plain" icon="arrow-right">
                        了解更多
                    </m-button>
                </div>
                <lazy-image src="/assets/images/index/index-banner.jpg" />
            </swiper-slide>
        </swiper>
        <circle-button opacity size="large" theme="light" class="prev slide-button" icon="arrow-left" @click="handlePrev"/>
        <circle-button opacity size="large" theme="light" class="next slide-button" icon="arrow-right" @click="handleNext"/>
        <div class="swiper-pagination-home" slot="pagination"></div>
    </div>
</template>

<script>
import mButton from 'common/components/m-button';
import circleButton from 'common/components/circle-button';

export default {
    name: 'MainBanner',
    computed: {

    },
    components: {
        mButton,
        circleButton
    },
    data() {
        return {
            loaded: false,
            notNextTick: true,
            options: {
                pagination: '.swiper-pagination-home',
                initialSlide: 0,
                slidesPerView: 'auto',
                paginationClickable: true,
                noSwiping: true,
                loop: true,
                realIndex: 0,
                autoplay: 5000,
                onInit: () => {
                    this.$nextTick(() => {
                        setTimeout(() => {
                            this.$el.classList.add('active');
                        }, 50);
                    });
                }
            }
        };
    },
    mounted() {
        this.$http.get(this.$api.templateInfo, {
            params: {
                type: 'index'
            }
        })
            .then(res => {});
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

.main-banner-slide {
    width: 100%;
    position: relative;
    aspect-ratio: 1920 / 800;

    &.active {
        ::v-deep {
            .swiper-pagination-bullet-active:before {
                transform: translateX(0);
                opacity: 1;
            }
        }
    }

    .slide-button {
        @include top_center;
        z-index: 100;

        &.prev {
            left: 40px;
        }

        &.next {
            right: 40px
        }
    }

    .box-swipe {
        width: 100%;
        height: 100%;
        position: relative;

        .slide {
            width: 100%;
            height: 100%;
            overflow: hidden;
        }

        .content {
            max-width: $page-width;
            @include center;
            width: 100%;
            gap: 32px;
            align-items: flex-start;
        }

        .title-xl {
            color: $white;
        }
    }

    .swiper-pagination-home {
        position: absolute;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9;
    }

    ::v-deep {
        .swiper-pagination-bullet-active,
        .swiper-pagination-bullet {
            width: 80px;
            height: 2px;
            object-fit: contain;
            background-color: #ffffff;
            margin: 0 6px !important;
            opacity: 1;
            border-radius: 0;
            overflow: hidden;
            position: relative;
        }

        .swiper-pagination-bullet:before {
            content: "";
            width: 100%;
            height: 100%;
            position: absolute;
            background: linear-gradient(90deg, #3A97D9 0%, #79ECCF 100%);
            transform: translateX(-100%);
            transition: transform 5s linear;
            top: 0;
            left: 0;
            opacity: 0;
        }
    }
}

@media screen and (max-width: 799px){
    .main-banner-slide {
        aspect-ratio: 750 / 1000;

        .slide-button {
            top: 43%;
            &.prev {
                left: 40px;
            }

            &.next {
                right: 40px
            }
        }

        .box-swipe {
            .content {
                max-width: 100%;
                padding: 0 80px;
                gap: 32px;
                transform: translate3d(0,0,0);
                left: 0;
                top: auto;
                bottom: 160px;
            }
        }

        .swiper-pagination-home {
            bottom: 50px;
        }

        ::v-deep {
            .swiper-pagination-bullet-active,
            .swiper-pagination-bullet {
                width: 120px;
                height: 3px;
                margin: 0 9px !important;
            }
        }
    }
}
</style>
