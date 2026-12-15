/**
 * 整个框架的路由配置
 */
import Vue from 'vue';
import VueRouter from 'vue-router';
import modules from './modules'
import routerMap from 'common/util/router-map';
import storage from 'lib/util/storage';
import { SCROLL_POS } from 'common/util/constant';
import { bus } from 'lib/comp/bus';

Vue.use(VueRouter);
export const router = new VueRouter({
    mode: 'history',
    fallback: false,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            storage.set(SCROLL_POS, savedPosition);
            return savedPosition;
        } else {
            return { x: 0, y: 0 };
        }
    },
    routes: modules
});

// 设置title, 路由跳转之前
router.beforeEach((to, from, next) => {
    const vm = Vue.prototype;

    // 跳其它页面
    if (to.path !== from.path && from.path !== '/') {
        // 跳转之前，关闭全部layer
        vm.$layer.closeAllDialog();
    }

    vm.$bar.start();
    routerMap.push(to, from);
    vm.$broadcast_.init(to, from);
    vm.$broadcast_.emit('beforeRouteUpdate', {
        to,
        from
    })
    bus.$emit('hide-navigation-header');

    next();
});

router.afterEach(() => {
    Vue.prototype.$bar.finish();
});
