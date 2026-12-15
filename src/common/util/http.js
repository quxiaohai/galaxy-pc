import axios from 'lib/io/axios';
import layer from 'common/plugin/dialog';
import { TOKEN, PID } from 'common/util/constant';
import storage from 'lib/util/storage';
import { router } from 'common/router';
import { getRandom } from 'lib/util/digit';
import { isNumber } from 'lib/util/dataType';
import errorCode from './error-code';

let instance = axios.create({
    timeout: 20000,
    withCredentials: false,
    // baseURL: '/api',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        // 'Content-Type': 'application/x-www-form-urlencoded'
        'Content-Type': 'application/json'
    }
});

const option = {
    waits: [],
    alerts: [],
    requests: [],
    compTimer: null,
    refreshTimer: null
};

const RESPONSE_CODE = {
    suc: [0, 200, 10000],// 成功
    token: [130105, 4006],// token失效
    user: [110106, 111202, 140105]// 无用户
}

const msgMap = Object.assign(errorCode, {
    'timeout': '请求超时~',
    'catch': '数据异常~',
    'err': '请求出错~',
    '401': '未登录或者登陆信息已失效',
    '403': '账号未授权',
    '500': '服务器状态异常，请稍后再试~',
    '504': '网络超时，请稍后再试~',
    '4006': 'token已过期'
});

/********
 * 获取code
 * @param v
 * @param d
 * @private
 */
function _getCode(v, d) {
    v = parseInt(v);
    if (isNumber(v)) {
        return v;
    }
    return d;
}

instance.intercept({
    // 发出请求时的回调函数
    config(p) {
        // 对所有request请求中的OBJECT参数对象统一附加时间戳属性
        p.timestamp = +Date.now();

        if (p.config.wait) {
            option.waits.push(p.key);
            layer.wait(p.config.wait === true ? '加载中' : p.config.wait);
        }

        if (process.env.NODE_ENV !== 'prod') {
            console.log('请求地址--url:' + p.url);
            // console.log('请求密钥--token:' + p.headers.Authorization);
            console.log('请求参数--data:', p.data, '--params:', p.params);
        }

        if (p.config.alert === false) {
            option.alerts.push(p.key);
        }

        return p;
    },

    success(p, req) {
        // 添加一个请求时间差
        p.data.timeDiff = Date.now() - p.timestamp;

        try {
            return ((p, req) => {
                const code = parseInt(p.data.code);

                if (code === 0 || code === 200) {
                    return p.data;
                }

                if (process.env.NODE_ENV !== 'prod') {
                    console.log('请求地址--url:' + p.config.url);
                    console.log('请求时长--time:' + (Date.now() - p.config.timestamp) + 'ms');
                    console.log('响应结果--res:', p.data);
                }

                return Promise.reject(Object.assign({}, p.data, {
                    code: _getCode(code, 500),
                    msg: msgMap[code] || p.data.msg || msgMap.catch
                }));
            })(p, req);
        } catch (e) {
            return Promise.reject({ code: 502, msg: msgMap.timeout });
        }
    },

    //请求失败后的回调函数
    fail(p) {
        // 必须返回响应数据对象，否则后续无法对响应数据进行处理
        const code = _getCode(p.data.code, 500);
        if (code === 401) {
            return { type: -2, code: code, statusText: msgMap['401'], data: p.data };
        } else if (code === 403) {
            return { type: -2, code: code, statusText: msgMap['403'], data: p.data };
        } else if (code === 500) {
            return { type: -2, code: code, statusText: msgMap[code], data: p.data };
        }
        return { type: -2, code: code, statusText: p.data.msg || msgMap.err, data: p.data };
    },
    // 请求完成时的回调函数(请求成功或失败都会被执行)
    complete(res) {
        try {
            (p => {
                const key = p.key;
                const index = option.waits.indexOf(key);
                if (index > -1) {
                    option.waits.splice(index, 1);
                }
                if (option.waits.length === 0) {
                    layer.closeWait();
                }

                clearTimeout(option.compTimer);
                option.compTimer = setTimeout(() => {
                    if (layer.isWait()) {
                        layer.closeWait();
                        option.waits = [];
                        option.alerts = [];
                    }
                }, 5000);

                const err = _getCode(p.data.code, p.status);

                if (process.env.NODE_ENV !== 'prod' && p.config) {
                    console.log(p.config.url, ' --请求时长：' + (Date.now() - p.config.timestamp) + 'ms');
                }

                // 排除需要提示的code
                const exclude = [0, 200, 10000, 130105, 110106, 4006];

                if (!exclude.includes(err)) {
                    const a_i = option.alerts.indexOf(key);
                    if (a_i > -1) {
                        option.alerts.splice(a_i, 1);
                        return;
                    }

                    const msg = msgMap[err] || p.data.msg || p.data.message || p.statusText || msgMap.err;

                    if (msg !== 'OK') {// OK的时候，是请求无返回
                        layer.fail(msg);
                    }
                }
            })(res);
        } catch (res) {
            if (option.waits.length > 0) {
                layer.closeWait();
            }
            option.waits = [];
            option.alerts = [];
            layer.fail(msgMap.timeout);
        }
    }
});

export default instance;
