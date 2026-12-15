<template>

</template>

<script>
export default {
    name: 'template-8',
    components: {  },
    inject: ['pages'],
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
            selected: null
        };
    },
    watch: {
        list() {
            if (!this.list?.find(item => item.id === this.selected)) {
                this.selected = this.list[0]?.id;
            }
        }
    },
    mounted() {
        if (this.selected === null) {
            this.selected = this.list[0]?.id;
        }
    },
    computed: {
        textStyle() {
            if (this.panel) {
                return {
                    color: this.panel.color
                };
            }
            return null;
        },
        activeStyle() {
            if (this.panel) {
                return {
                    color: this.panel.activeColor
                };
            }
            return null;
        },
        boxStyle() {
            if (this.panel) {
                return {
                    backgroundColor: this.panel.backgroundColor
                };
            }
            return null;
        },
        // 获取标签下的模块
        getTabList() {
            const tabList = [];
            const map = {};
            this.pages.sections?.forEach((item, index) => {
                map[item.id] = {
                    index,
                    ...item
                };
            });
            this.list?.forEach((item, i) => {
                if (item.order) {
                    tabList[i] = item.order.filter(key => map[key]).map(key => map[key]);
                }
            });

            return tabList;
        },
        current() {
            return this.list?.findIndex(item => item.id === this.selected) || 0;
        }
    },
    methods: {
        handleSelect(val) {
            this.selected = val;
            // 缓存数据
            this.$store.commit('CACHE_DATA', {
                path: this.$route.fullPath,
                data: {
                    selected: val
                }
            });
            const scrollTop = pageScroll.getScroll().top;
            const top = getOffset(this.$el).top;
            if (top <= scrollTop) {
                pageScroll.scrollTo(0, top, 0);
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-8 {
    width: 100%;

    &.scroll-x {
        .m-tab-bar {
            width: 100%;
            white-space: nowrap;
            overflow-y: hidden;
            overflow-x: auto;
            display: block;

            .tab {
                padding: 0 24px;
                display: inline-block;
                line-height: 84px;
                height: 100%;

                .label {
                    display: inline-block;
                }

                &.selected {
                    .label {
                        line-height: 1.1;
                        transform: translateY(4px);
                    }
                }
            }
        }
    }

    .m-tab-bar {
        display: flex;
        box-shadow: inset 0px -0.5px 0px rgba(203, 201, 211, 0.5);
        height: 84px;
        box-sizing: border-box;
        justify-content: space-around;
        width: 100vw;
        overflow: hidden;

        &.fixed {
            position: sticky;
            top: var(--tool-bar);
            left: 0;
            z-index: 2;
        }

        .tab {
            height: 100%;

            .label {
                padding: 0 10px;
                position: relative;
                font-size: $fs28;
                color: rgba($purple, 0.2);
                white-space: nowrap;

                //&:before {
                //    content: '';
                //    width: 100%;
                //    height: 8px;
                //    background-color: rgba($purple, 0.3);
                //    @include transition(all 0.5s);
                //    z-index: 1;
                //    border-radius: 8px;
                //    position: absolute;
                //    left: 0;
                //    bottom: 2px;
                //    @include scaleX(0);
                //}
            }

            &.selected {
                .label {
                    font-size: $fs32;
                    color: $blue;
                    font-weight: bold;

                    //&:before {
                    //    @include scaleX(1);
                    //}
                }
            }
        }
    }
}
</style>
