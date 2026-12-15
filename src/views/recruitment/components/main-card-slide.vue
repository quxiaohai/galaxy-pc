<template>
    <div class="main-card-slide">
        <div class="page-width">
            <div class="title title-xl">品牌矩阵</div>
            <div class="intro">点击任意城市，直达在招职位</div>
            <div class="slide-items desktop-done flex-left">
                <div
                    @mouseenter="mouseenter(1)"
                    class="slide-item" :class="{active: active === 1}">
                    <lazy-image src="/assets/images/home/card-image2.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">深圳</div>
                        </div>
                        <m-button href="https://app.mokahr.com/m/recommendation-recruitment/galaxy/149102#/home" size="small" type="plain" icon="arrow-right">查看岗位</m-button>
                    </div>
                </div>
                <div
                    @mouseenter="mouseenter(2)"
                    class="slide-item" :class="{active: active === 2}">
                    <lazy-image src="/assets/images/home/card-image1.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">长沙</div>
                        </div>
                        <m-button href="https://app.mokahr.com/m/recommendation-recruitment/galaxy/149102#/home" size="small" type="plain" icon="arrow-right">查看岗位</m-button>
                    </div>
                </div>
                <div
                    @mouseenter="mouseenter(3)"
                    class="slide-item" :class="{active: active === 3}">
                    <lazy-image src="/assets/images/home/card-image3.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">嘉兴</div>
                        </div>
                        <m-button href="https://app.mokahr.com/m/recommendation-recruitment/galaxy/149102#/home" size="small" type="plain" icon="arrow-right">查看岗位</m-button>
                    </div>
                </div>
            </div>
            <swiper
                :options="options"
                :not-next-tick="notNextTick"
                class="slide-items mobile-done:flex">
                <swiper-slide
                    class="slide-item">
                    <lazy-image src="/assets/images/home/card-image2.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">HEYBIKE</div>
                            <div class="text">骑乐无穷</div>
                        </div>
                        <m-button size="small" type="plain" icon="arrow-right">了解更多</m-button>
                    </div>
                </swiper-slide>
                <swiper-slide
                    class="slide-item">
                    <lazy-image src="/assets/images/home/card-image1.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">YOZMA</div>
                            <div class="text">骑乐无穷</div>
                        </div>
                        <m-button size="small" type="plain" icon="arrow-right">了解更多</m-button>
                    </div>
                </swiper-slide>
                <swiper-slide
                    class="slide-item">
                    <lazy-image src="/assets/images/home/card-image3.jpg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">JASION</div>
                            <div class="text">骑乐无穷</div>
                        </div>
                        <m-button size="small" type="plain" icon="arrow-right">了解更多</m-button>
                    </div>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>
<script>
import mButton from 'common/components/m-button/index.vue';

export default {
    name: 'MainCardSlide',
    computed: {

    },
    components: {
        mButton
    },
    data() {
        return {
            active: 1,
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
        mouseenter(index) {
            this.active = index;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.main-card-slide {
    padding-top: 74px;

    .intro {
        font-size: 16px;
        line-height: 1.2;
        padding: 20px 0 4px;
        color: rgba($black, 0.7);
    }

    .slide-items {
        padding-top: 26px;
        gap: 16px;
    }

    .slide-item {
        position: relative;
        width: 224px;
        height: 500px;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.7s cubic-bezier(0, 0, .2, 1);

        &.active {
            width: 800px;
        }

        &:before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            background: rgba($black, 0.35);
        }
    }

    .info-wrap {
        position: absolute;
        width: 800px;
        bottom: 0;
        left: 0;
        padding: 30px;
        z-index: 2;
    }

    .text-info {
        color: $white;

        .text {
            padding-top: 2px;
            line-height: 1.2;
            font-weight: $fw700;
            font-size: $fs16;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-card-slide {
        padding-top: 74px;

        .intro {
            font-size: 30px;
        }

        .page-width {
            padding-right: 0;
        }

        .slide-items {
            padding-top: 36px;
            gap: 0;
        }

        .slide-item {
            width: 616px;
            height: 720px;
            padding-right: 16px;
            &:before {
                width: 600px;
            }
        }

        .info-wrap {
            width: 600px;
            padding: 30px 30px 36px;
        }

        .text-info {
            .name {
                font-size: $fs36;
            }
            .text {
                padding-top: 7px;
                font-size: $fs24;
            }
        }
    }
}
</style>
