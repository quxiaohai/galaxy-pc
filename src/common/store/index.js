import Vuex from 'vuex';
import Vue from 'vue';
import actions from './actions';
import getters from './getters';
import mutations from './mutations';
import storage from 'lib/util/storage';
import { MENU_LIST } from 'common/util/constant';

Vue.use(Vuex);

const store = new Vuex.Store({
    state: {
        route: null,
        cookies: null,
        // 屏宽
        screenWidth: window.innerWidth,
        // 屏高
        screenHeight: window.innerHeight,
        menuList: storage.get(MENU_LIST) || []
    },
    getters,
    actions,
    mutations
});

export default store;
