<template>
    <div class="phone-template-3" :style="boxStyle">
        <swiper
            v-if="dots"
            class="box-swipe swiper-no-swiping swiper-home"
            ref="boxSwipe"
            :not-next-tick="notNextTick"
            :options="options">
            <swiper-slide
                v-for="item in bannerList"
                class="slide"
                :key="item.id">
                <div class="content flex-column">
                    <div class="title-xl" v-html="item.title.replace('\n', '<br/>')">
                    </div>
                    <m-button type="plain" :href="item.buttonUrl" icon="arrow-right">
                        {{ item.buttonText }}
                    </m-button>
                </div>
                <page-link class="media flex-center" :url="item.imageUrl">
                    <template v-if="item.mobileImg">
                        <lazy-image :src="item.mobileImg" class="mobile-done" />
                        <lazy-image :src="item.desktopImg" class="desktop-done" />
                    </template>
                    <lazy-image
                        v-else
                        :src="item.desktopImg" />
                </page-link>
            </swiper-slide>
        </swiper>
        <circle-button
            v-if="dots"
            opacity
            size="large"
            theme="light"
            class="prev slide-button"
            icon="arrow-left"
            @click="handlePrev"
        />
        <circle-button
            v-if="dots"
            opacity
            size="large"
            theme="light"
            class="next slide-button"
            icon="arrow-right"
            @click="handleNext"
        />
        <div class="swiper-pagination-home flex-center" slot="pagination"></div>
    </div>
</template>

<script>
import pageLink from 'common/components/page-link';
import mButton from 'common/components/m-button';
import circleButton from 'common/components/circle-button';

export default {
    name: 'phone-template-3',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: Object
    },
    data() {
        return {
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
    components: {
        pageLink,
        mButton,
        circleButton
    },
    computed: {
        bannerList() {
            return this.list?.filter((item) => !!item.desktopImg) || [];
        },
        // 点数
        dots() {
            return this.bannerList?.length || 0;
        },
        boxStyle() {
            if (this.panel) {
                return {
                    background: this.panel.backgroundColor,
                    '--aspect-ratio':
                        this.panel.desktopHeight > 0 ? `1920 / ${this.panel.desktopHeight}` : '1920 / 800',
                    '--mb-aspect-ratio':
                        this.panel.mobileHeight > 0 ? `750 / ${this.panel.mobileHeight}` : '750 / 1000'
                };
            }
            return null;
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
@import '~common/style/static';

.phone-template-3 {
    width: 100%;
    position: relative;
    aspect-ratio: var(--aspect-ratio);

    &.active {
        ::v-deep {
            .swiper-pagination-bullet-active:before {
                transform: translateX(0);
                opacity: 1;
            }
        }
    }

    .swiper-pagination-home {
        width: 100%;
    }

    .media {
        height: 100%;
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

@media screen and (max-width: 799px) {
    .phone-template-3 {
        aspect-ratio: var(--mb-aspect-ratio);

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
                transform: translate3d(0, 0, 0);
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
