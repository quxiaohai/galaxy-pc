<template>
    <div :style="boxStyle" class="phone-template-14">
        <div class="page-width">
            <div class="title title-xl">{{ panel.title }}</div>
            <div class="block-content flex-between-top">
                <div class="media-block-items desktop-done">
                    <page-link :url="item.imageUrl || item.buttonUrl" class="block-item"
                               v-for="(item, index) in sourceList" :key="item.id" :class="{active: index === current, opacity: index === selected}">
                        <media-show :url="item.mediaUrl" />
                    </page-link>
                </div>
                <div class="text-block-items flex-column">
                    <div v-for="(item, index) in sourceList"
                         :key="index"
                         :class="{active: index === current && visible}"
                         @click="onChangeSlide(index)"
                         class="item">
                        <div class="title flex-between">
                            <span class="name">{{ item.title }}</span>
                            <span class="arrow flex-center">
                                <i class="iconfont icon-arrow-right"></i>
                            </span>
                        </div>
                        <div class="info flex-column" ref="info" :style="{height: index === current && visible ? item.height : 0}">
                            <div class="text">{{ item.desc }}</div>
                            <m-button :href="item.buttonUrl" size="small" type="plain-dark" icon="arrow-right">
                                {{ item.buttonText }}
                            </m-button>
                            <page-link :url="item.imageUrl" class="media-wrap mobile-done">
                                <media-show :url="item.mediaUrl" />
                            </page-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import pageLink from 'common/components/page-link';
import mediaShow from 'common/components/media-show';
import mButton from 'common/components/m-button';

export default {
    name: 'template-14',
    components: {
        pageLink,
        mediaShow,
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
            selected: 0,
            current: 0,
            visible: true,
            sourceList: []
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
    mounted() {
        this.onChangeData();
    },
    watch: {
        list() {
            this.onChangeData();
        },
        current() {
            setTimeout(() => {
                this.selected = this.current;
            }, 80);
        }
    },
    methods: {
        onChangeData() {
            const list = [];
            this.list.forEach((item, i) => {
                list.push({
                    ...item,
                    height: i === 0 ? 'auto' : 0
                });
            });
            this.sourceList = list;
            this.$nextTick(() => {
                this.initMenus();
            });
        },
        onChangeSlide(index) {
            if (this.current === index) {
                this.visible = !this.visible;
            } else {
                this.visible = true;
            }
            this.current = index;
        },
        initMenus() {
            this.$refs.info?.forEach((elem, i) => {
                this.sourceList[i].height = (elem.scrollHeight + 2) + 'px';
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-14 {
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
                align-items: flex-start;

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
            opacity: 0;
            transition: opacity 0.5s;

            &.opacity {
                opacity: 1;
            }

            &.active {
                display: block;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-14 {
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
