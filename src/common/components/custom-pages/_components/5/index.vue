<template>
    <div :style="boxStyle" class="phone-template-5">
        <div class="page-width">
            <div v-if="panel.title" class="title title-xl">{{ panel.title }}</div>
            <div v-if="panel.intro" class="intro">{{ panel.intro }}</div>
            <div class="slide-items desktop-done flex-left" :class="`slide-count${list.length}`">
                <nav-link
                    :path="item.imageUrl || item.buttonUrl"
                    v-for="(item, index) in list"
                    :key="item.id"
                    @mouseenter.native="mouseenter(index)"
                    class="slide-item"
                    :class="{ active: active === index }"
                >
                    <lazy-image :src="item.desktopImg" />
                    <div class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">{{ item.title }}</div>
                            <div class="text">{{ item.text }}</div>
                        </div>
                        <m-button :href="item.buttonUrl" v-if="item.buttonText" size="small" type="plain" icon="arrow-right">{{
                                item.buttonText
                            }}
                        </m-button>
                    </div>
                </nav-link>
            </div>
            <swiper :options="options" :not-next-tick="notNextTick" class="slide-items mobile-done:flex">
                <swiper-slide class="slide-item" v-for="item in list" :key="item.id">
                    <lazy-image :src="item.mobileImg || item.desktopImg" />
                    <nav-link :path="item.buttonUrl" class="info-wrap flex-between">
                        <div class="text-info">
                            <div class="name title-l">{{ item.title }}</div>
                            <div class="text">{{ item.text }}</div>
                        </div>
                        <m-button v-if="item.buttonText" size="small" type="plain" icon="arrow-right">{{
                                item.buttonText
                            }}
                        </m-button>
                    </nav-link>
                </swiper-slide>
            </swiper>
        </div>
    </div>
</template>

<script>
import mButton from 'common/components/m-button';
import NavLink from 'common/components/navigation-bar/nav-link.vue';

export default {
    name: 'template-5',
    components: {
        NavLink,
        mButton
    },
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        return {
            active: 0,
            notNextTick: true,
            options: {
                initialSlide: 0,
                slidesPerView: 'auto',
                centeredSlides: false,
                autoplayDisableOnInteraction: false
            }
        };
    },
    computed: {
        boxStyle() {
            if (this.panel?.backgroundColor) {
                return {
                    backgroundColor: this.panel.backgroundColor
                };
            }
            return null;
        }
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

.phone-template-5 {
    .title {
        padding-top: 74px;
    }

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

    .slide-count4 {
        .slide-item {
            width: 188px;

            &.active {
                width: 668px;
            }
        }

        .info-wrap {
            width: 668px;
        }
    }

    .slide-item {
        position: relative;
        width: 224px;
        height: 500px;
        overflow: hidden;
        cursor: pointer;
        transition: all 0.7s cubic-bezier(0, 0, 0.2, 1);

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
    .phone-template-5 {
        .title {
            padding-top: 74px;
        }
        .page-width {
            padding-right: 0;
        }

        .intro {
            font-size: 30px;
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
