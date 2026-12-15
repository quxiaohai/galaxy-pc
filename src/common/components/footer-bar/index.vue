<template>
    <footer class="m-footer-box">
        <div class="content page-width flex-column">
            <div class="routes-box flex-top">
                <div class="routes" v-for="(menu, index) in menuList" :key="index">
                    <div class="title">{{ menu.name }}</div>
                    <ul class="items">
                        <li v-for="(item, i) in menu.entries" :key="i" class="item">
                            <nav-link class="item" :path="item.linkUrl">
                                {{ item.name }}
                            </nav-link>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="galaxy-box flex-left">
                <i class="iconfont icon-logo"></i>
                <span class="line"></span>
                <a target="_blank" class="heybike" href="https://www.heybike.com/"><i class="iconfont icon-heybike"></i></a>
                <a target="_blank" class="jasion" href="https://www.jasionbike.com/"><i class="iconfont icon-jasion"></i></a>
                <a target="_blank" class="yozma" href="https://yozmasport.com/"><i class="iconfont icon-yozma"></i></a>
            </div>
            <div class="copyright-box flex-between">
                <span>
                    版权2019-2026 星途创新 | 网站地图 | 隐私声明 | 使用条款 |
                    <a
                        target="_blank"
                        class="_href"
                        href="https://beian.miit.gov.cn/#/Integrated/index">
                        粤ICP备2026143732号-1
                    </a>&nbsp;&nbsp;
                    <a
                        target="_blank"
                        class="_href"
                        href="https://beian.miit.gov.cn/#/Integrated/index">
                        粤公网安备44030002018726号
                    </a>
                </span>
                <div class="follow-us flex-left">
                    <a class="wechat-box flex-center">
                        <i class="iconfont icon-wechat"></i>
                        <div class="qr-box">
                            <lazy-image src="/assets/images/comm/galaxy-qr-code.jpg"/>
                        </div>
                    </a>
<!--                    <a-->
<!--                        class="flex-center"-->
<!--                        href="https://weibo.com/u/7038595876"-->
<!--                        target="_blank"-->
<!--                    >-->
<!--                        <i class="iconfont icon-weibo"></i>-->
<!--                    </a>-->
                    <a class="wechat-box flex-center">
                        <i class="iconfont icon-douyin"></i>
                        <div class="qr-box">
                            <lazy-image src="/assets/images/comm/douyin-qr-code.jpg"/>
                        </div>
                    </a>
                    <a class="wechat-box flex-center">
                        <i class="iconfont icon-redbook"></i>
                        <div class="qr-box">
                            <lazy-image src="/assets/images/comm/redbook-qr-code.jpg"/>
                        </div>
                    </a>
                </div>
            </div>
        </div>
        <div class="scroll-top flex-center" @click="handleTop" v-show="showTop">
            <i class="iconfont icon-scroll-top"></i>
        </div>
    </footer>
</template>

<script>
import pageScroll from 'common/util/page-scroll';
import { SCROLL_MAX } from 'common/util/constant';
import storage from 'lib/util/storage';
import { links } from 'common/util/link-url';
import { menus } from 'common/components/navigation-bar/_values/menus';
import NavLink from 'common/components/navigation-bar/nav-link.vue';

export default {
    name: 'footer-box',
    components: { NavLink },
    data() {
        return {
            showTop: false,
            scrollMax: 0,
            jobUrl: links.job
        };
    },
    watch: {
        $route() {
            this.scrollMax = 0;
        }
    },
    computed: {
        menuList() {
            const list = this.$store.state.menuList;
            if (list.length > 0) {
                return list;
            }
            return menus;
        }
    },
    mounted() {
        // pageScroll.on(this.handleScroll);
    },
    methods: {
        // 滚动
        handleScroll(opt) {
            this.showTop = opt.scrollTop > 100;
            if (this.scrollMax < opt.scrollTop) {
                this.scrollMax = opt.scrollTop;
                clearTimeout(this.timer);
                this.timer = setTimeout(() => {
                    storage.session.set(SCROLL_MAX, this.scrollMax);
                }, 100);
            }
        },
        handleTop() {
            pageScroll.scrollTo(0, 0, 300);
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.m-footer-box,
._ {
    width: 100%;
    background-color: $gray-light;
    position: relative;
    z-index: 9;

    .content {
        padding-top: 92px;
        padding-bottom: 92px;
    }

    .title {
        font-size: $fs16;
        color: $black;
        line-height: 1.2;
        font-weight: $fw700;
        white-space: nowrap;
    }

    %link {
        font-size: $fs14;
        color: $gray-simple;
        cursor: pointer;
        transition: color 0.3s;

        &:hover {
            color: $black;
            text-decoration: underline;
        }
    }

    .routes-box {
        gap: 200px;
    }

    .routes {
        width: 96px;

        .title {
            font-weight: 500;
            padding-bottom: 6px;
        }

        .item {
            line-height: 35px;
            @extend %link;
        }

        &.policy-routes {
            width: 220px;
        }
    }

    .galaxy-box {
        padding: 152px 0 40px;
        gap: 48px;

        .iconfont {
            font-size: $fs16;
            color: $gray;
            transition: color 0.3s;

            &:hover {
                color: $black;
            }
        }

        .icon-logo {
            font-size: $fs18;
        }

        .line {
            width: 1.5px;
            height: 20px;
            background: $gray;
            margin-left: -6px;
        }
    }

    .follow-us {
        gap: 12px;

        >a {
            width: 32px;
            height: 32px;
            background: $white;
            border-radius: 30px;
        }

        .iconfont {
            font-size: $fs14;
            color: $gray;
            transition: color 0.3s;
        }

        .wechat-box {
            position: relative;

            .qr-box {
                width: 120px;
                height: 0;
                position: absolute;
                left: -44px;
                bottom: 50px;
                transition: height 0.3s;
                &:before {
                    content: '';
                    width: 0;
                    height: 0;
                    border: 18px solid transparent;
                    border-top-color: $white;
                    position: absolute;
                    left: 50%;
                    transform: translateX(-50%);
                    bottom: -32px;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
            }

            &:hover {
                .iconfont {
                    color: $black;
                }
            }
            &:hover > .qr-box {
                height: 120px;
                &:before {
                    opacity: 1;
                }
            }
        }
    }

    .copyright-box {
        padding-top: 46px;
        border-top: 1px solid #E0E0E0;
        font-size: $fs14;
        color: $gray-simple;
        ._href {
            color: $gray-simple;
            transition: color 0.3s;

            &:hover {
                color: $blue;
            }
        }
    }
}

.scroll-top {
    width: 52px;
    height: 52px;
    border-radius: 100px;
    background-color: $gray-light;
    position: fixed;
    bottom: 60px;
    right: 10px;
    cursor: pointer;
    transition: background-color 0.3s;
    z-index: 99;

    &:hover {
        background: $theme-color;

        .iconfont {
            color: $white;
        }
    }

    .iconfont {
        font-size: $fs24;
        color: $black;
        transition: color 0.3s;
    }
}
</style>
