<template>
    <append-to-body
        class="vc-layout-header-wrap"
        :class="{ fullheight: active }"
    >
        <div class="vc-layout-header flex-between">
            <div class="nav-logo-wrap flex-center" @click="toHome">
                <i class="iconfont icon-logo" />
            </div>
            <div class="menu-btn" @click="toogle">
                <span class="menu-btn-line atop" :class="{ active: active }" />
                <span class="menu-btn-line center" :class="{ active: active }" />
                <span class="menu-btn-line abtm" :class="{ active: active }" />
            </div>
        </div>
        <div class="menu-wrap" :class="{ active: active }">
            <div class="menu-items flex-column">
                <div
                    @click="menuClickHandler(index)"
                    class="menu-item"
                    :class="{ selected: current === index }"
                    v-for="(item, index) in menuList"
                    :key="index">
                    {{ item.name }}
                </div>
            </div>
            <template v-for="(item, index) in menuList">
                <nl-collapse class="menu-children-products" :visible="current === index" :key="index">
                    <template v-if="item.entries">
                        <template v-for="product in item.entries">
                            <accordion-details v-if="product.cards && product.cards.length > 0" :key="product.key" open>
                                <template slot="title">
                                    {{ product.name }}<i class="iconfont icon-arrow-right"></i>
                                </template>
                                <template v-for="child in product.cards">
                                    <nav-link class="product-item" :path="child.linkUrl" :key="child.id">
                                        <template v-if="child.imageUrl">
                                            <div class="product-image flex-center">
                                                <lazy-image :src="child.imageUrl" />
                                            </div>
                                        </template>
                                        <div class="product-title">
                                            {{ child.name }}
                                        </div>
                                    </nav-link>
                                </template>
                            </accordion-details>
                            <nav-link v-else class="flex-between children-link summary-content" :path="product.linkUrl" :key="product.id">
                                {{ product.name }}<i class="iconfont icon-arrow-right"></i>
                            </nav-link>
                        </template>
                    </template>
                    <template v-else>
                        <nav-link
                            class="nav-children-item"
                            :path="child.linkUrl"
                            v-for="(child, index) in item.entries" :key="'sub_' + index">
                            {{ child.name }}
                        </nav-link>
                    </template>
                </nl-collapse>
            </template>
        </div>
    </append-to-body>
</template>
<script>
import NlCollapse from 'common/components/nl-collapse';
import accordionDetails from 'common/components/accordion-details';
import AppendToBody from 'common/components/append-to-body';
import { menus } from 'common/components/navigation-bar/_values/menus';
import { bus } from 'lib/comp/bus';
import navLink from 'common/components/navigation-bar/nav-link.vue';

export default {
    name: 'navigation-m-bar',
    components: { navLink, AppendToBody, NlCollapse, accordionDetails },
    data() {
        return {
            /// 是否显示菜单
            active: false,
            /// 菜单
            menus: menus,
            current: 0,
            imageCDN: process.env.ASSETS_CDN + '/images/country/flags'
        };
    },
    computed: {
        // 当前目录选中标识
        currentTag() {
            return this.$route.meta?.selected || 'none';
        },
        menuList() {
            const list = this.$store.state.menuList;
            if (list.length > 0) {
                return list;
            }
            return menus;
        }
    },
    created() {
        bus.$on('hide-navigation-header', this.close);
    },
    destroyed() {
        bus.$off('hide-navigation-header', this.close);
    },
    methods: {
        /**
         * @description: 点击菜单，展开关闭
         * @param item {object} 菜单项信息
         */
        menuClickHandler(index) {
            this.current = index;
        },
        /**
         * @description: 判断是跳转还是展开
         */
        judgeLinkCollapse(item) {
            return !item.entries || !item.entries.length;
        },
        /**
         * @description: 切换菜单展示状态
         */
        toogle() {
            this.active = !this.active;
        },
        /**
         * @description: 关闭菜单
         */
        close() {
            if (!this.active) return;
            this.active = false;
        },
        /**
         * @description: 打开右侧菜单
         */
        openShopping() {
            this.$refs.shoppingBox?.open();
        },
        /// 前往首页
        toHome() {
            this.$router.push('/index');
        },
        /// 获取当前项是否选中
        getSelected(item) {
            if (!item.children) {
                return this.currentTag === item.select;
            } else {
                let result = false;
                item.children.forEach(_item => {
                    if (this.currentTag === _item.select) result = true;
                });
                return result;
            }
        }
    }
};
</script>
<style lang="scss" scoped>
@import '~common/style/_variable.scss';

.vc-layout-header-wrap {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: $navigation-bar-m-height;
    transition: height 0.5s;
    z-index: 999;
    overflow: hidden;

    &.fullheight {
        height: 100vh;
    }

    .vc-layout-header {
        position: relative;
        width: 100%;
        height: $navigation-bar-m-height;
        background-color: $white;
        z-index: 10;
        padding: 0 48px 0 40px;

        .nav-logo-wrap {
            .iconfont {
                font-size: $fs32;
                color: $black;
            }
        }

        .menu-btn {
            width: 43px;
            height: $navigation-bar-m-height;
            z-index: 8;
            position: relative;

            .menu-btn-line {
                display: block;
                width: 100%;
                height: 3px;
                background-color: $black;
                transition: all 0.5s ease;
                overflow: hidden;

                &.atop {
                    margin-top: 35px;

                    &.active {
                        transform: rotate(45deg) translate3d(11px, 10px, 0);
                    }
                }

                &.center {
                    margin-top: 11px;

                    &.active {
                        transform: scaleX(0);
                    }
                }

                &.abtm {
                    margin-top: 11px;

                    &.active {
                        margin-top: 12px;
                        transform: rotate(-45deg) translate3d(9px, -10px, 0);
                    }
                }
            }
        }
    }

    .menu-wrap {
        width: 100%;
        height: 100vh;
        background-color: $gray-light;
        overflow: hidden;
        padding: 60px 0 $navigation-bar-m-height;

        .menu-items {
            position: absolute;
            width: 210px;
            border-right: 1px solid #D1D1D1;
            gap: 76px;
            height: 100%;
        }

        .menu-item {
            height: 52px;
            line-height: 1.2;
            padding-left: 40px;
            color: $gray-simple;
            font-size: $fs28;
            transition: color 0.5s;
            position: relative;
            z-index: 5;

            &:before {
                content: '';
                width: 4px;
                height: 28px;
                background: $theme-color;
                position: absolute;
                left: 24px;
                top: 4px;
                opacity: 0;
                transition: opacity 0.5s;
            }

            &.selected {
                color: $black;

                &:before {
                    opacity: 1;
                }
            }
        }

        .menu-children-products {
            width: 100%;
            height: 100%;
            overflow-y: scroll;
            -webkit-overflow-scrolling: touch;
            padding: 0 40px 0 240px;

            :deep .content {
                display: flex;
                flex-direction: column;
            }

            .accordion-details {
                margin-bottom: 56px;

                &.active {
                    :deep .summary-content .iconfont {
                        transform: rotate(90deg);
                    }
                }
            }



            :deep .summary-content {
                font-size: $fs24;
                line-height: 1.2;
                color: $black;
                padding-bottom: 20px;

                .iconfont {
                    font-size: $fs24;
                    transition: transform 0.3s;
                }
            }

            .children-link {
                padding-bottom: 78px;
            }

            :deep .details-content {
                display: grid;
                grid-template-columns: 1fr 1fr;
                align-items: stretch;
                gap: 20px;
                overflow: hidden;
                transition: height 0.3s ease;
            }

            .product-item {
                height: 200px;
                max-width: 225px;
                padding: 27px 20px 20px;
                background: $white;
            }

            .product-image {
                width: 100%;
                height: 106px;

                .image {
                    object-fit: contain;
                }
            }

            .product-title {
                font-size: $fs20;
                color: $black;
                opacity: 0.8;
                line-height: 1.2;
                padding-top: 26px;
                text-align: center;
            }
        }

        .nav-children-item {
            font-size: $fs24;
            color: rgba($black, 0.8);
            line-height: 1.2;
            padding: 40px 0;
            border-bottom: 1px solid #D1D1D1;

            &:first-of-type {
                padding-top: 0;
            }
        }
    }
}
</style>
