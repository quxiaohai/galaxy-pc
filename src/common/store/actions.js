import Vue from 'vue';
import storage from 'lib/util/storage';
import { MENU_LIST } from 'common/util/constant';

export default {
    /*****************
     * @desc 获取菜单
     * @param store
     * @param option
     * @returns {Promise<void>}
     */
    async getMenuList(store) {
        const vm = Vue.prototype;
        const [res, err] = await vm.$http.awaitTo(
            vm.$http.get(
                vm.$api.menuList,
                {},
                { alert: false }
            )
        );
        if (err) {
            const menuList = storage.get(MENU_LIST);
            if (menuList) {
                store.commit('stationMenu', menuList);
            }
            return;
        }

        store.commit('stationMenu', res.data || []);
    }
};
