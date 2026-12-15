/****
 * runtime
 */

import storage from 'lib/util/storage';
import { TOKEN, USER, LANGUAGE } from 'common/util/constant';
import { isObject, isString } from 'lib/util/dataType';
import station from 'common/util/station';
import env from 'lib/comp/env';

export default {
    verify(user) {
        return isObject(user) && !!storage.get(TOKEN);
    },
    /****
     *
     * @param state 状态码
     * @returns {Promise<unknown>}
     */
    isLogin(state) {
        if (state === Boolean) {
            return this.verify(storage.get(USER));
        } else {
            return new Promise((resolve, reject) => {
                if (this.verify(storage.get(USER))) {
                    resolve(this.getUser());
                } else {
                    reject({ path: '/login', query: { url: location.pathname + location.search } });
                }
            });
        }
    },
    getUser() {
        let user = storage.get(USER);
        return this.verify(user) ? user : null;
    },
    setUser(user) {
        storage.set(USER, user);
    },
    /*********
     * 是否要跳转
     */
    jump() {
        if (location.href.includes('/member')) {
            location.href = '/index';
            return true;
        }
        return false;
    },
    /********
     * 获取语言标识
     * @returns {*}
     */
    getLanguage() {
        return this.getSite().split('-')[1];
    },
    /************
     * 存储站点语言标识ca-en
     * @param lang
     */
    setLanguage(lang) {
        if (isString(lang)) {
            storage.cookie.set(LANGUAGE, lang);
        } else {
            storage.cookie.clear(LANGUAGE);
        }
    },
    // 获取站点标识
    getSite(url) {
        let site = null;
        if (isString(url)) {
            const arr = url.match(station.reg);
            site = arr ? arr[0] : null;
        } else {
            site = env.isClient() ? window.__GLOBAL_SITE__ : global.__GLOBAL_SITE__;
        }

        return site || storage.cookie.get(LANGUAGE) || station.global;
    }
};
