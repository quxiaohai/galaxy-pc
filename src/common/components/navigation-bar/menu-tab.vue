<template>
    <div class="menu-tab flex-top">
        <div class="menu-tab-item-wrapper flex-column">
            <div
                class="menu-tab-item flex-between"
                :class="{ active: active === item.key }"
                v-for="item in tabList"
                :key="item.key"
                @click="handleChange(item)"
            >
                {{ item.label }}
                <nav-link :path="item.linkUrl"><i class="iconfont icon-circle-right"></i></nav-link>
            </div>
        </div>
        <div class="content-wrapper flex-top">
            <template v-for="item in activeTabValues">
                <div
                    class="nav-children-item"
                    :key="item.id"
                >
                    <nav-link :path="item.linkUrl">
                        <template v-if="item.imageUrl">
                            <div class="nav-children-item-image">
                                <img :src="item.imageUrl" alt="" loading="lazy" />
                            </div>
                        </template>
                        <div class="nav-children-item-text">
                            <span class="lanting-baseline">
                                {{ item.name }}
                            </span>
                            <template v-if="item.tag">
                                <span
                                    class="nav-children-item-tag"
                                    :style="item.tag"
                                />
                            </template>
                        </div>
                    </nav-link>
                </div>
            </template>
        </div>
    </div>
</template>

<script>
import navLink from './nav-link';

export default {
    name: 'menu-tab',
    props: {
        products: {
            type: Array,
            default: () => []
        },
        show: {
            type: Boolean,
            default: false
        }
    },
    components: {
        navLink
    },
    data() {
        return {
            active: 0
        };
    },
    computed: {
        tabList() {
            return this.products.map((item, index) => ({
                label: item.name,
                key: index,
                value: item.cards || []
            }));
        },
        activeTabValues() {
            return this.tabList?.[this.active]?.value || [];
        }
    },
    watch: {
        show(v) {
            if (v) {
                this.active = 0;
            }
        }
    },
    methods: {
        handleChange(item) {
            this.active = item.key;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.menu-tab {
    width: $page-width;
    gap: 79px;

    .menu-tab-item-wrapper {
        cursor: pointer;
        width: 300px;

        .menu-tab-item {
            width: 100%;
            height: 50px;
            color: $black;
            font-weight: $fw600;
            font-size: $fs14;
            line-height: 1.2;
            padding: 0 20px;
            box-sizing: border-box;
            transition: background-color 0.3s;

            &.active {
                background: $gray-light;

                .iconfont {
                    transform: translate3d(0, 0, 0);
                    opacity: 1;
                }
            }

            .iconfont {
                font-weight: $fw200;
                font-size: $fs28;
                color: $gray;
                opacity: 0;
                transform: translate3d(-8px, 0, 0);
                transition: transform .3s ease-in-out, opacity .2s, color .3s;

                &:hover {
                    color: #3a97d9;
                }
            }
        }
    }

    .content-wrapper {
        flex: 1;
        gap: 20px;
        flex-wrap: wrap;

        .nav-children-item {
            width: 210px;
            cursor: pointer;

            .nav-children-item-text {
                font-size: $fs14;
                font-weight: $fw600;
                padding-top: 6px;
            }

            .nav-children-item-tag {
                margin-left: 5px;
            }

            .nav-children-item-image {
                width: 100%;
                aspect-ratio: 21 / 15;
                background: #f7f7f7;
                padding: 10px;

                img {
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
}
</style>
