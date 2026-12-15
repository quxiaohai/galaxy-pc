import storage from 'lib/util/storage';
import { MENU_LIST } from 'common/util/constant';

export default {
    /************
     * @菜单
     * @param state
     * @param data
     */
    stationMenu(state, data) {
        const menus = data || [];
        menus.forEach(item => {
            item.left = 0;
            item.visible = false;
        });
        state.menuList = menus;
        storage.set(MENU_LIST, menus);
    },
    /*********
     * @更新屏目size
     * @param state
     * @param opt
     */
    resize(state, opt) {
        state.screenWidth = opt.width;
        state.screenHeight = opt.height;
    }
};
