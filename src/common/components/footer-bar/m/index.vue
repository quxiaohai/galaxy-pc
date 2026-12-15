<template>
    <footer class="m-footer-box">
        <div class="menu-wrap">
            <div
                class="menu-item-wrap"
                v-for="(item, index) in menuList"
                :key="index"
            >
                <!--          跳转          -->
                <template v-if="judgeLinkCollapse(item)">
                    <nav-link
                        :href="item.linkUrl"
                        class="menu-item item-flex"
                        :class="{
                                selected: getSelected(item)
                            }"
                    >
                        <span class="item-row-1">{{ item.name }}</span>
                    </nav-link>
                </template>
                <template v-else>
                    <div
                        class="menu-item item-flex"
                        @click="menuClickHandler(item)"
                    >
                        <span class="item-row-1">{{ item.name }}</span>
                        <i
                            :class="{ up: item.visible }"
                            class="arrow iconfont icon-plus"
                        />
                    </div>
                </template>
                <nl-collapse class="menu-children" :visible="item.visible">
                    <nav-link
                        v-for="(_item, _index) in item.entries"
                        :key="_index"
                        :href="_item.linkUrl"
                        class="menu-sub-item"
                        :class="{
                                selected: getSelected(_item)
                            }"
                    >
                        {{ _item.name }}
                    </nav-link>
                </nl-collapse>
            </div>
        </div>
        <div class="follow-us flex-left">
            <a class="wechat-box flex-center">
                <i class="iconfont icon-wechat"></i>
                <div class="qr-box">
                    <lazy-image src="/assets/images/comm/heybike-qr-code.png" />
                </div>
            </a>
            <a
                class="flex-center"
                href="https://weibo.com/u/7038595876"
                target="_blank"
            >
                <i class="iconfont icon-weibo"></i>
            </a>
            <a
                class="flex-center"
                href="https://www.douyin.com/user/MS4wLjABAAAA1qZ8ZTXJrD-dUND7TIxE6zGS0UhzswzSX4H6MFkm_i7hOkWdINdSb6MomuRRvSBj"
                target="_blank"
            >
                <i class="iconfont icon-douyin"></i>
            </a>
            <a
                class="flex-center"
                href="https://www.xiaohongshu.com/user/profile/5d520a9a000000001103a0d0?xhsshare=CopyLink&appuid=5f92d1b600000000010004ac&apptime=1664164164"
                target="_blank">
                <i class="iconfont icon-redbook"></i>
            </a>
        </div>
        <div class="galaxy-box flex-left">
            <a target="_blank" class="heybike" href="https://www.heybike.com/"><i class="iconfont icon-heybike"></i></a>
            <a target="_blank" class="jasion" href="https://www.jasionbike.com/"><i class="iconfont icon-jasion"></i></a>
            <a target="_blank" class="yozma" href="https://yozmasport.com/"><i class="iconfont icon-yozma"></i></a>
        </div>
        <div class="copyright-box">
            版权2019-2026 星途创新 | 网站地图 | 隐私声明 | 使用<br />条款 |
            <a
                target="_blank"
                class="_href"
                href="https://beian.miit.gov.cn/#/Integrated/index">
                粤ICP备2026143732号-1
            </a>
        </div>
    </footer>
</template>

<script>
import NlCollapse from 'common/components/nl-collapse';
import { menus } from 'common/components/navigation-bar/_values/menus';
import NavLink from 'common/components/navigation-bar/nav-link.vue';

export default {
    name: 'footer-m-box',
    components: { NavLink, NlCollapse },
    data() {
        return {
            /// 菜单
            visible: true,
            wechatUrl: process.env.ASSETS_CDN + '/images/comm/wechat.png'
        };
    },
    computed: {
        // 当前目录选中标识
        current() {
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
    methods: {
        /**
         * @description: 点击菜单，展开关闭
         * @param item {object} 菜单项信息
         */
        menuClickHandler(item) {
            item.visible = !item.visible;
        },
        /**
         * @description: 判断是跳转还是展开
         */
        judgeLinkCollapse(item) {
            return !item.entries || !item.entries.length;
        },
        /// 获取当前项是否选中
        getSelected(item) {
            if (!item.children) {
                return this.current === item.select;
            } else {
                let result = false;
                item.children.forEach(_item => {
                    if (this.current === _item.select) result = true;
                });
                return result;
            }
        },
        handleClick() {
            this.$imageDialog.show({ source: this.wechatUrl, title: '星途 微信公众号' });
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.m-footer-box {
    padding: 16px 40px 76px;
    background-color: $gray-light;
    z-index: 21;
    position: relative;

    .menu-item-wrap {
        border-bottom: 1px solid #D1D1D1;
    }

    .menu-wrap {
        width: 100%;

        .menu-item {
            width: 100%;
            height: 100px;
            line-height: 100px;
            color: rgba($black, 0.8);
            font-size: $fs28;
        }

        .menu-children :deep .content {
            padding-bottom: 6px;
        }

        .menu-sub-item {
            position: relative;
            display: flex;
            padding-left: 58px;
            height: 64px;
            line-height: 1.5;
            color: rgba($black, 0.8);
            font-size: $fs24;
        }

        .arrow {
            display: inline-block;
            font-size: $fs24;
            transition: transform 0.5s;
        }

        .arrow.up {
            transform: rotate(45deg);
        }

        .arrow.sub {
            position: absolute;
            top: 0;
            right: 80px;
        }
    }

    .galaxy-box {
        padding: 78px 0 28px;
        gap: 48px;

        .iconfont {
            font-size: $fs20;
            color: $gray;
            transition: color 0.3s;

            &:hover {
                color: #3a97d9;
            }
        }

        .icon-logo {
            font-size: $fs18;
        }
    }

    .follow-us {
        padding-top: 100px;
        gap: 30px;

        > a {
            width: 64px;
            height: 64px;
            background: $white;
            border-radius: 60px;
        }

        .iconfont {
            font-size: $fs28;
            color: $gray;
        }

        .wechat-box {
            position: relative;

            .qr-box {
                width: 240px;
                height: 0;
                position: absolute;
                left: 0;
                bottom: 94px;
                transition: height 0.3s;

                &:before {
                    content: '';
                    width: 0;
                    height: 0;
                    border: 18px solid transparent;
                    border-top-color: $white;
                    position: absolute;
                    left: 14px;
                    bottom: -32px;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
            }

            &:hover > .qr-box {
                height: 240px;

                &:before {
                    opacity: 1;
                }
            }
        }
    }

    .copyright-box {
        padding-top: 26px;
        line-height: 1.5;
        border-top: 1px solid $gray;
        font-size: $fs20;
        color: $gray;

        ._href {
            color: $gray;
            transition: color 0.3s;

            &:hover {
                color: $blue;
            }
        }
    }
}

.item-flex {
    display: flex;
}

.item-row-1 {
    flex: 1;
}
</style>
