/***************
 * @数据上报
 * @param option
 */
import {REPORT_DATA, SID, COOKIE, SCROLL_MAX, REPORT_NUM_MAP} from 'common/util/constant';
import storage from 'lib/util/storage';
import {getRandom} from 'lib/util/digit';
import base64 from 'lib/str/base64';
import runtime from 'common/runtime';
import md5 from 'lib/str/md5';
import Vue from 'vue';
import browser from 'lib/util/browser';

const dataReport = {
    /***********
     * @数据上报
     * @private
     */
    __report() {
        const reports = storage.get(REPORT_DATA) || [];
        const user = runtime.getUser() || {};

        let sidObj = storage.get(SID);
        const now = Date.now();
        // 是否超过一次会话，超过重置
        if (!sidObj || (now - sidObj.now) / 1000 > 600) {
            sidObj = {
                sid: now + getRandom(3),
                accessSource: document.referrer,
                now: now
            };
        } else {
            sidObj.now = now;
            sidObj.accessSource = document.referrer;
        }
        storage.set(SID, sidObj);

        const vm = Vue.prototype;

        const failed = [];

        // 上报次数集合
        const numMap = storage.get(REPORT_NUM_MAP) || {};

        reports.forEach(item => {
            // 页面停留，第一次不上报,离开再上报
            if (item.eventId === 3003 && item.status) {
                failed.push(item);
                return false;
            }

            if (!numMap[item.eventId]) {
                numMap[item.eventId] = 1;
            }

            if (!item.sNum) {
                // 第几次上报
                item.sNum = numMap[item.eventId];
                numMap[item.eventId]++;
            }
            // 上报客户端时间戳
            item.rTime = now;
            // 会话ID
            item.sid = sidObj.sid;
            // uuid
            item.uuid = user.uuid;
            // 验证码
            item.tk = item.rTime + 'Narwal';

            if (process.env.NODE_ENV !== 'prod') {
                console.log(item, 'report');
            }

            const data = {};
            Object.keys(item).forEach(key => {
                data[key] = base64.encode(item[key] + '');
            });

            vm.$http.post(vm.$api.reportUrl, data, {alert: false})
                .catch(res => {
                    item.rNum++;
                    failed.push(item);
                });
        });

        storage.set(REPORT_NUM_MAP, numMap);
        storage.set(REPORT_DATA, failed);

    },
    /*********
     * @实际上报调用
     * @param option
     */
    push(option = {}) {
        if (true) {
            return;
        }

        const reports = storage.get(REPORT_DATA) || [];
        // cookie
        let cookie = storage.get(COOKIE);
        if (!cookie) {
            // 没了cookie就重置,16位
            cookie = md5(Date.now() + getRandom(16));
            storage.set(COOKIE, cookie);
        }

        // 页面停留统计
        if (option.eventId === 3003) {
            const obj = reports.filter(item => item.page === option.page)[0];

            // 当已经记录了页面开始时间，再创建进行拦截
            if ((obj && option.status === 'start') || (!obj && option.status === 'end')) {
                return;
            } else if (obj && option.status === 'end') {
                obj.leaveTime = option.leaveTime;
                const max = storage.session.get(SCROLL_MAX) || 0;
                obj.completion = ((max + window.innerHeight) * 100 / document.body.scrollHeight).toFixed(2);
                obj.stayTime = (obj.leaveTime - obj.inTime) / 1000;
                delete obj.status;
                storage.set(REPORT_DATA, reports);
                storage.session.clear(SCROLL_MAX);
                return dataReport.__report();
            }
        }

        const data = {
            ...option,
            cookie: cookie,
            useAgent: navigator.userAgent,
            // 浏览器语言
            bLan: navigator.language,
            // 官网设置语言
            language: 'zh',
            // 终端平台类型
            platform: browser.platform(),
            // 接口协议
            apiVer: 'V1.0',
            // 数据来源
            sType: 'PC',
            // 站点
            site: 'zh-cn',
            // 第几次上传,默认第一次，失败加1
            rNum: 1
        };

        reports.push(data);
        storage.set(REPORT_DATA, reports);
        dataReport.__report();
    }
};

export default dataReport;