<template>
    <div class="main-media-menu">
        <div class="page-width">
            <div class="title title-xl">创新科技</div>
            <div class="block-content flex-between-top">
                <div class="media-block-items desktop-done">
                    <div class="block-item w-full h-full active">
                        <img class="image" src="/assets/images/home/card-image1.jpg" alt="insta360" />
                    </div>
                    <div class="block-item w-full h-full">
                        <img class="image"
                             src="https://res.insta360.com/static/infr_base/32fa2b89addc6111bb83439ac7e7d57f/1_2x.jpg"
                             alt="insta360" />
                    </div>
                    <div class="block-item w-full h-full">
                        <img class="image"
                             src="https://res.insta360.com/static/infr_base/32fa2b89addc6111bb83439ac7e7d57f/1_2x.jpg"
                             alt="insta360" />
                    </div>
                </div>
                <div class="text-block-items flex-column">
                    <div v-for="(item, index) in sourceList"
                         :key="index"
                         :class="{active: index === current}"
                         @click="onChangeSlide(index)"
                         class="item">
                        <div class="title flex-between">
                            <span class="name">{{ item.name }}</span>
                            <span class="arrow flex-center">
                                <i class="iconfont icon-arrow-right"></i>
                            </span>
                        </div>
                        <div class="info" ref="info" :style="{height: index === current ? item.height : 0}">
                            <div class="text">{{ item.desc }}</div>
                            <m-button size="small" type="plain-dark" icon="arrow-right">了解更多</m-button>
                            <div class="media-wrap mobile-done">
                                <img class="image" src="/assets/images/home/card-image1.jpg" alt="insta360" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mButton from 'common/components/m-button';

export default {
    name: 'MainMediaMenu',
    components: {
        mButton
    },
    data() {
        return {
            current: 0,
            sourceList: [
                {
                    name: '电池与续航技术',
                    height: 'auto',
                    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术'
                },
                {
                    name: '电机与驱动',
                    height: 0,
                    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术'
                },
                {
                    name: '车架与结构',
                    height: 0,
                    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术'
                },
                {
                    name: '智能互联',
                    height: 0,
                    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术'
                },
                {
                    name: '安全与认证',
                    height: 0,
                    desc: '大容量锂电池、智能 BMS 电池管理系统、双电池并联技术'
                }
            ]
        };
    },
    mounted() {
        this.initMenus();
    },
    methods: {
        onChangeSlide(index) {
            this.current = index;
        },
        initMenus() {
            this.$refs.info.forEach((elem, i) => {
                this.sourceList[i].height = elem.scrollHeight + 'px';
            });
        }
    }
};
</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.main-media-menu {
    background: $white;
    padding: 82px 0 0;

    .block-content {
        margin-top: 34px;
        background: $gray-light;
        align-items: stretch;
    }

    .text-block-items {
        width: 560px;
        padding: 40px;
        align-items: flex-start;
        gap: 20px;

        .item {
            width: 100%;
            background-color: $white;
            padding: 19px 30px;
            cursor: pointer;
            transition: padding 0.3s;

            &.active {
                padding-top: 28px;
                .arrow {
                    transform: rotate(-90deg);
                }
            }

            .title {
                .name {
                    font-size: 20px;
                    font-weight: $fw700;
                    color: $black;
                }

                .arrow {
                    transition: transform 0.3s;
                }

                .iconfont {
                    font-weight: $fw200;
                    font-size: $fs20;
                    color: $gray;
                }
            }

            .info {
                height: 0;
                overflow: hidden;
                text-align: left;
                transition: height 0.3s;

                .text {
                    padding: 10px 0 24px;
                    color: $black;
                    font-size: 14px;
                    line-height: 1.2;
                    word-break: break-word;
                    opacity: 0.7;
                }

                .m-button {
                    padding: 12px 31px;
                    border-width: 1px;

                    > :deep {
                        .button-text {
                            font-size: $fs10;
                        }

                        .iconfont {
                            font-size: $fs8;
                            margin-left: 8px;
                        }
                    }

                }
            }
        }
    }

    .media-block-items {
        flex: 1;
        width: 100%;
        min-height: 560px;

        .block-item {
            height: 100%;
            display: none;

            &.active {
                display: block;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-media-menu {
        padding: 50px 0 0;

        .block-content {
            margin-top: 34px;
            flex-direction: column;
            background: none;
        }

        .text-block-items {
            width: 100%;
            padding: 0;
            gap: 20px;

            .item {
                width: 100%;
                background-color: $gray-light;
                padding: 30px 40px;
                cursor: pointer;
                transition: padding 0.3s;

                &.active {
                    padding-top: 60px;
                    .arrow {
                        transform: rotate(-90deg);
                    }
                }

                .title {
                    .name {
                        font-size: $fs32;
                    }

                    .iconfont {
                        font-size: $fs32;
                    }
                }

                .media-wrap {
                    height: 400px;
                    margin-top: 40px;
                    margin-bottom: 28px;
                }

                .info {
                    .text {
                        padding: 16px 0 20px;
                        font-size: $fs20;
                    }

                    .m-button {
                        padding: 18px 48px;
                        border-width: 2px;

                        > :deep {
                            .button-text {
                                font-size: $fs16;
                            }

                            .iconfont {
                                font-size: $fs12;
                                margin-left: 8px;
                            }
                        }

                    }
                }
            }
        }

        .media-block-items {
            display: none;
        }
    }
}
</style>
