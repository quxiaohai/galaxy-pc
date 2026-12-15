<template>
    <div class="m-navigation-bar-wrap">
        <append-to-body class="m-navigation-bar" :class="{ hidden: !showBar }">
            <div class="bar-wrap flex-between">
                <div class="title flex-left" v-href="'/index'">
                    <i class="iconfont icon-logo"></i>
                </div>
                <ul class="navs flex-left">
                    <li
                        v-for="(item, index) in menuList"
                        :key="index"
                        class="nav-item"
                        @mouseenter="mouseenter(index, $event)"
                        @mouseleave="mouseleave"
                        :class="{
                            selected: getSelected(item)
                        }">
                        <nav-link
                            class="nav-item-text"
                            :path="item.linkUrl"
                        >
                            {{ item.name }}<i v-if="item.entries.length" class="iconfont icon-arrow-down"></i>
                        </nav-link>
                    </li>
                </ul>
            </div>
        </append-to-body>
        <!--        -->
        <div v-for="(item, index) in menuList" :key="index">
            <append-to-body v-if="item.category === 2">
                <div
                    class="nav-children offset flex-center"
                    @mouseenter="mouseenter(index)"
                    @mouseleave="mouseleave"
                    :class="{ show: active === index }"
                >
                    <menuTab
                        :products="item.entries"
                        :show="active === index"
                    />
                </div>
            </append-to-body>
            <template v-else>
                <append-to-body v-if="item.entries">
                    <div
                        class="nav-children small offset flex-column"
                        @mouseenter="mouseenter(index)"
                        @mouseleave="mouseleave"
                        :style="{left: `${item.left}px`}"
                        :class="{ show: active === index }">
                        <template v-for="(_item, _index) in item.entries">
                            <nav-link
                                :key="'sub_' + _index"
                                class="nav-children-item"
                                :path="_item.linkUrl"
                                :class="{
                                    selected: getSelected(_item)
                                }"
                            >
                                <template v-if="_item.imageUrl">
                                    <div class="nav-children-item-image">
                                        <img :src="_item.imageUrl" alt="" />
                                    </div>
                                </template>
                                <div class="nav-children-item-text flex-center">
                                    {{ _item.name }}
                                    <template v-if="_item.tag">
                                        <span
                                            class="nav-children-item-tag"
                                            :style="_item.tag"
                                        />
                                    </template>
                                </div>
                            </nav-link>
                        </template>
                    </div>
                </append-to-body>
            </template>
        </div>
    </div>
</template>

<script>
import pageScroll from 'common/util/page-scroll';
import { menus } from 'common/components/navigation-bar/_values/menus';
import AppendToBody from 'common/components/append-to-body';
import navLink from './nav-link';
import menuTab from './menu-tab';

export default {
    name: 'navigation-bar',
    props: {
        scroll: {
            type: Boolean,
            default: false
        }
    },
    components: { AppendToBody, navLink, menuTab },
    data() {
        return {
            scrollX: 0,
            scrollY: 0,
            showBar: true,
            active: null,
            imageCDN: process.env.ASSETS_CDN + '/images'
        };
    },
    computed: {
        menuList() {
            const list = this.$store.state.menuList;
            if (list.length > 0) {
                return list;
            }
            return menus;
        },
        // 获取偏移样式
        getStyle() {
            return {
                transform: `translate3d(-${this.scrollX}px, ${-this.scrollY}px, 0)`
            };
        },
        // 当前目录选中标识
        current() {
            return this.$route.meta?.selected || 'none';
        }
    },
    mounted() {
        // 监听滚动事件
        pageScroll.on(this.handleScroll);
        this.$root.$on('TOGGLE.BAR', this.handleToggleBar);
    },
    methods: {
        handleToggleBar(bool) {
            this.showBar = bool;
        },
        /*****
         * scroll事件回调
         * @param opts
         */
        handleScroll(opts) {
            this.scrollX = opts.scrollLeft;
            if (this.scroll) {
                this.scrollY = Math.min(400, opts.scrollTop);
            } else {
                this.scrollY = 0;
            }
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
        /// 鼠标移入
        mouseenter(index, ev) {
            this.active = index;
            if (ev) {
                this.menuList[index].left = ev.target.getBoundingClientRect().left - 42;
            }
        },
        /// 鼠标移出
        mouseleave() {
            this.active = null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';
@media screen and (min-width: 1920px) {
    .m-navigation-bar .bar-wrap, ._ {
        --nav-max-right: 400px;
    }
}

.m-navigation-bar,
._ {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    min-width: 860px;
    height: $navigation-bar-height;
    background-color: $white;
    z-index: 999;
    transition: transform 0.3s linear;
    --nav-max-right: 20.8vw;

    &.hidden {
        transform: translate3d(0, -$navigation-bar-height, 0);
    }

    .bar-wrap {
        width: 100%;
        max-width: 1720px;
        height: $navigation-bar-height;
        margin: 0 auto;
        padding: 0 20px;
    }

    .title {
        cursor: pointer;

        .iconfont {
            font-size: $fs20;
            color: $black;
        }
    }

    .navs {
        gap: 90px;
        padding-right: var(--nav-max-right);
    }

    .nav-item {
        line-height: $navigation-bar-height;
        height: $navigation-bar-height;
        color: $black;
        cursor: pointer;
        white-space: nowrap;

        .nav-item-text {
            display: block;
            height: 100%;
            font-size: $fs14;
            font-weight: $fw700;
            position: relative;

            &:hover {
                color: #3A97D9;
            }

            .iconfont {
                font-size: $fs8;
                right: -20px;
                top: 1px;
                position: absolute;
            }

            &:before {
                content: '';
                height: 2px;
                width: 100%;
                background: $black;
                position: absolute;
                left: 0;
                bottom: 0;
                transform: scaleX(0);
                transition: transform 0.3s linear;
                transform-origin: left center;
            }
        }

        &.selected .nav-item-text,
        &:hover .nav-item-text {
            &:before {
                transform: scaleX(1);
            }
        }
    }
}

.nav-link-child-items,
._ {
    width: 243px;
    line-height: 50px;
    background-color: $white-light;
    border-radius: 12px;
    box-shadow: 3px 3px 18px rgba($black, 0.15);
    overflow: hidden;

    .img {
        width: 32px;
        height: 20px;
        margin-right: 8px;
    }

    .link {
        width: 100%;
        line-height: 50px;
        font-size: $fs12;
        color: $black;
        box-sizing: border-box;
        padding-left: 30px;

        &:hover {
            background-color: $page-gray;
        }
    }
}

.nav-children,
._ {
    position: fixed;
    left: 0;
    width: 100%;
    padding: 40px 0 20px;
    transition: transform 0.5s;
    background-color: $white;
    box-shadow: 0 1px 2px rgba(150, 150, 150, 0.3);
    z-index: 900;

    &.offset {
        top: $navigation-bar-height;
        transform: translateY(-520px);
    }

    &.small {
        width: 150px;
        padding: 0;
    }

    .nav-children-item {
        cursor: pointer;
        height: 50px;

        .nav-children-item-text {
            font-size: $fs14;
            height: 50px;
            line-height: 1.2;
            text-align: center;
            font-weight: $fw600;
            transition: background-color 0.3s, color 0.3s;
            color: $gray-simple;

            .nav-children-item-tag {
                margin-left: 5px;
            }
        }

        .nav-children-item-image {
            width: 250px;
            height: 250px;

            img {
                width: 100%;
                height: 100%;
            }
        }

        &.selected .nav-children-item-text,
        &:hover .nav-children-item-text {
            color: $black;
            background: $gray-light;
        }
    }
}

.nav-children.show {
    transform: translateY(0);
}

.overlay-items {
    box-sizing: border-box;
    width: 144px;
    border-radius: 12px;
    background-color: $white;
    box-shadow: 2px 4px 20px rgba(82, 52, 179, 0.1);

    .item {
        padding: 0;
        line-height: 50px;
        font-size: 12px;
        cursor: pointer;
        color: $black;

        .icon {
            margin-right: 8px;
        }

        &:first-of-type {
            border-radius: 12px 12px 0 0;
        }

        &:last-of-type {
            border-radius: 0 0 12px 12px;
        }

        &:hover {
            background-color: $page-gray;
        }
    }
}
</style>
