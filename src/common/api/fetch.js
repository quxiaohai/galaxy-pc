import Vue from 'vue';
import verifyCodeCrypto from 'common/util/verify-code-crypto';

/// 获取json
export function getJSON(value, def) {
    if (!value) return def;
    try {
        return JSON.parse(value);
    } catch (e) {
        return def;
    }
}


/*****************
 * 获取模板数据
 * @constructor
 */
export async function PAGES_CONFIG({ type, path }) {
    const vm = Vue.prototype;
    const [res, err] = await vm.$http.awaitTo(
        vm.$http.get(vm.$api.templateInfo, {
            params: {
                type,
                path
            }
        })
    );

    if (err || !res.data) {
        return {
            template: [],
            pageColor: '#FFFFFF'
        };
    }

    res.data.sections = getJSON(res.data.template);
    return res.data;
}
