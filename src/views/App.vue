<template>
    <div
        :class="{
            'm-galaxy-wrap': !isMobile,
            'm-galaxy-mobile-wrap': isMobile,
            fixed: $route.meta.fixed
        }"
    >
        <navigation-m-bar v-if="isMobile" />
        <navigation-bar v-else :scroll="$route.meta.scroll" />
        <div class="router-box" :style="routerStyle">
            <router-view />
        </div>
        <footer-bar v-show="!isMobile" v-if="$route.meta.footer !== false" />
        <footer-m-box v-show="isMobile" v-if="$route.meta.footer !== false" />
    </div>
</template>
<script>
import footerBar from 'common/components/footer-bar';
import navigationBar from 'common/components/navigation-bar';
import { bus } from 'lib/comp/bus';
import sizeMixin from 'common/mixins/size';
import { PID } from 'common/util/constant';
import storage from 'lib/util/storage';
import query from 'lib/json/query';
import NavigationMBar from 'common/components/navigation-bar/m';
import FooterMBox from 'common/components/footer-bar/m';
import { isMobile } from 'common/util/utils';
export default {
    name: 'Galaxy',
    mixins: [sizeMixin],
    components: {
        FooterMBox,
        NavigationMBar,
        navigationBar,
        footerBar
    },
    data() {
        return {
            isRouterShow: false
        };
    },
    computed: {
        routerStyle() {
            if (this.$route.meta.fixed) {
                return {
                    minHeight: '100px'
                };
            }
            const screenHeight = this.$store.state.screenHeight;
            return {
                minHeight: Math.max(300, screenHeight - 200) + 'px'
            };
        },
        isMobile() {
            return this.$store.state.screenWidth < 800 && isMobile();
        }
    },
    async created() {
        // 绑定请求刷新
        bus.$on('REFRESH.REQUEST', this.refreshRequest);
        this.initModel();
        this.$store.dispatch('getMenuList');
    },
    methods: {
        /**********
         * 刷新页面请求
         * @returns {Promise<void>}
         */
        async refreshRequest() {
            this.$layer.closeAllDialog();
            this.isRouterShow = false;
            this.$nextTick(() => {
                this.isRouterShow = true;
            });
        },
        initModel() {
            if (
                /macintosh|mac os x/i.test(
                    navigator.userAgent.toLocaleLowerCase()
                )
            ) {
                document.body.classList.add('mac-os');
            } else {
                document.body.classList.add('win-os');
            }

            const obj = query.parse(location.href.split('?')[1]);

            if (obj.pid) {
                storage.session.set(PID, obj.pid);
            }
        },
        supportWebp() {
            const supportsWebp = ({ createImageBitmap, Image }) => {
                if (!createImageBitmap || !Image) return Promise.resolve(false);
                return new Promise(resolve => {
                    const image = new Image();
                    image.onload = () => {
                        createImageBitmap(image)
                            .then(() => {
                                resolve(true);
                            })
                            .catch(() => {
                                resolve(false);
                            });
                    };
                    image.onerror = () => {
                        resolve(false);
                    };
                    image.src =
                        'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA=';
                });
            };

            const webpIsSupported = () => {
                let memo = null;
                return () => {
                    if (!memo) {
                        memo = supportsWebp(window);
                    }
                    return memo;
                };
            };

            webpIsSupported()()
                .then(res => {
                    this.$store.dispatch('setSupportWebp', !!res);
                })
                .catch(err => {
                    console.log(err);
                });
        },
        // 判断当前机器时间，确定要不要展示新品的入口
        setShowNewProduct() {
            try {
                let d1 = new Date();
                // 展示时间
                let d2 = '2023/10/08 12:00:00';
                d2 = d2.replace(/-/g, '/');
                d2 = new Date(d2);
                if (d1.valueOf() > d2.valueOf()) {
                    this.$store.dispatch('setNewProductShow', true);
                }
            } catch (error) {
                console.warn(error);
            }
        },
        // 判断当前机器时间，确定要不要展示直播的入口
        setShowLive() {
            try {
                let d1 = new Date();
                // 展示时间
                let d2 = '2023/08/18 10:00:00';
                d2 = d2.replace(/-/g, '/');
                d2 = new Date(d2);
                if (d1.valueOf() > d2.valueOf()) {
                    this.$store.dispatch('setLiveShow', false);
                }
            } catch (error) {
                console.warn(error);
            }
        },
        // 判断当前机器时间，确定要不要展示新用服页面
        setNarwalCare() {
            try {
                let d1 = new Date();
                // 展示时间
                let d2 = '2023/10/17 10:00:00';
                d2 = d2.replace(/-/g, '/');
                d2 = new Date(d2);
                if (d1.valueOf() > d2.valueOf()) {
                    this.$store.dispatch('setNewNarwalCareShow', true);
                }
            } catch (error) {
                console.warn(error);
            }
        }
    }
};
</script>

<style lang="scss">
@import '~common/style/common';
@import '~common/style/_font';

body {
    background-color: $white;
}

.m-galaxy-wrap {
    min-height: 100vh;
    min-width: 1200px;
    padding-top: $navigation-bar-height;

    &.fixed {
        position: fixed;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        z-index: 10;
    }
}

.m-galaxy-mobile-wrap {
    min-height: 100vh;
    min-width: 375px;
    padding-top: $navigation-bar-m-height;
}
</style>
