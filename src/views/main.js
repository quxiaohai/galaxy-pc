import Vue from 'vue';
import App from './App.vue';
import swiper from 'common/plugin/swiper';
import { router } from 'common/router';
import store from 'common/store';
import http from 'common/util/http';
import lazyImage from 'common/plugin/lazy-image';
import preview from 'common/plugin/media-preview';
import api from 'common/api';
import layer from 'common/plugin/dialog';
import button from 'common/plugin/button';
import defaultFull from 'common/components/default-full';
import broadcast from 'lib/comp/broadcast';
import ProgressBar from 'common/components/progress-bar';
import 'common/directives/hover';
import 'common/directives/href';
import 'common/directives/resize';
import 'common/util/fix';
import dropdown from 'common/components/dropdown/index';
import viewport from 'lib/util/viewport';
import { isMobile } from 'common/util/utils';
// import 'lib/console/vconsole.min';

// global progress bar
const bar = (Vue.prototype.$bar = new Vue(ProgressBar).$mount());
document.body.appendChild(bar.$el);

Vue.component(defaultFull.name, defaultFull);
Vue.component(dropdown.name, dropdown);
Vue.use(lazyImage);
Vue.use(swiper);
Vue.use(button);
Vue.use(preview);
Vue.config.productionTip = false;
// 全局请求
Vue.prototype.$http = http;
// 全局API
Vue.prototype.$api = api;
// 全局弹框组件
Vue.prototype.$layer = layer;
// 当前作用域广播消息传播
Vue.prototype.$broadcast_ = broadcast;

// 屏幕信息
Vue.prototype.$viewport = viewport;

// 当前是否是移动端
Vue.prototype.$isMobile = isMobile();

// 屏幕适配
// viewport.init();

// 应用程序
new Vue({
    el: '#app',
    router,
    store,
    data() {
        return {
            Bus: new Vue()
        };
    },
    render: h => h(App)
});
