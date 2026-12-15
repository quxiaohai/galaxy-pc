<template>
    <div class="main-menu-media">
        <div class="page-width">
            <div class="title title-xl">电机与驱动</div>
            <div class="block-content flex-between-top">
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
                            <div class="media-wrap mobile-done">
                                <img class="image" src="/assets/images/home/card-image1.jpg" alt="insta360" />
                            </div>
                        </div>
                    </div>
                </div>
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
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'MainMediaMenu',
    components: {
    },
    data() {
        return {
            current: 0,
            sourceList: [
                {
                    name: '大扭矩中置/轮毂电机',
                    height: 'auto',
                    desc: '中置靠减速齿轮 + 变速系统放大轮上扭矩，持续爬坡强；轮毂电机是轮内直驱，起步瞬时扭矩猛，结构简单免维护'
                },
                {
                    name: '扭矩传感器',
                    height: 0,
                    desc: '中置靠减速齿轮 + 变速系统放大轮上扭矩，持续爬坡强；轮毂电机是轮内直驱，起步瞬时扭矩猛，结构简单免维护'
                },
                {
                    name: '智能助力算法',
                    height: 0,
                    desc: '中置靠减速齿轮 + 变速系统放大轮上扭矩，持续爬坡强；轮毂电机是轮内直驱，起步瞬时扭矩猛，结构简单免维护'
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
@import '~common/style/static';

.main-menu-media {
    background: $white;
    padding: 82px 0 0;

    .block-content {
        margin-top: 26px;
        align-items: stretch;
    }

    .text-block-items {
        width: 640px;
        min-width: 640px;
        padding: 15px 40px 0;
        align-items: flex-start;

        .item {
            width: 100%;
            cursor: pointer;
            transition: padding 0.3s;

            &.active {
                .arrow {
                    transform: rotate(-90deg);
                }
            }

            .title {
                border-bottom: 1px solid #E0E0E0;
                padding: 36px 0 28px;
                .name {
                    font-size: $fs24;
                    color: $black;
                }

                .arrow {
                    transition: transform 0.3s;
                }

                .iconfont {
                    font-weight: $fw200;
                    font-size: $fs24;
                    color: $gray;
                }
            }

            .info {
                height: 0;
                overflow: hidden;
                text-align: left;
                transition: height 0.3s;

                .text {
                    padding: 18px 0 4px;
                    color: $gray-simple;
                    font-size: $fs16;
                    line-height: 1.5;
                    word-break: break-word;
                }
            }
        }
    }

    .media-block-items {
        flex: 1;
        width: 100%;
        min-height: 480px;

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
    .main-menu-media {
        padding: 50px 0 0;

        .block-content {
            flex-direction: column;
            background: none;
            margin-top: 0;
        }

        .text-block-items {
            width: 100%;
            padding: 0;

            .item {
                width: 100%;
                cursor: pointer;
                transition: padding 0.3s;

                &.active {
                    .arrow {
                        transform: rotate(-90deg);
                    }
                }

                .title {
                    padding: 36px 0 34px;
                    .name {
                        font-size: $fs36;
                    }

                    .iconfont {
                        font-size: $fs32;
                    }
                }

                .media-wrap {
                    height: 480px;
                    margin-bottom: 4px;
                }

                .info {
                    .text {
                        padding: 30px 0 28px;
                        font-size: $fs24;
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
