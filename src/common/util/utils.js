import { isString } from 'lib/util/dataType';
import http from 'common/util/http';
import api from 'common/api';
import bridge from 'common/util/bridge';

// 验证用户浏览器是否是微信内置浏览器
export function isWeiXinFun() {
    const ua = navigator.userAgent.toLowerCase();
    const list = ua.match(/MicroMessenger/i) || [];
    return list[0] === 'micromessenger';
}

// 判断是否为移动端
export function isMobile() {
    const reg = /(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|HarmonyOS|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i;
    if (navigator.userAgent.match(reg)) {
        return true;
    } else return document.documentElement.clientWidth < 800;
}

// 验证浏览器是不是ios终端
export function isIOS() {
    const u = navigator.userAgent;
    return !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
}

// 判断是否为夸克浏览器
export function isQuarkFun() {
    const ua = navigator.userAgent.toLowerCase();
    return ua.indexOf('quark') > -1;
}

// 验证用户浏览器是否是QQ浏览器
export function isQQFun() {
    const ua = navigator.userAgent.toLowerCase();
    return ua.indexOf('mqqbrowser') > -1;
}

// 判断是否为UC浏览器
export function isUCFun() {
    const ua = navigator.userAgent.toLowerCase();
    return ua.indexOf('ucbrowser') > -1;
}

// 判断是否为VIVO浏览器
export function isVIVOFun() {
    const ua = navigator.userAgent.toLowerCase();
    return ua.indexOf('vivo') > -1;
}

// 检查文件类型
export function checkType(url, typeReg) {
    if (isString(url)) {
        url = url.toLowerCase();
        const index1 = url.indexOf('?');
        const _url = index1 > -1 ? url.slice(0, index1) : url;
        const index2 = _url.indexOf('.');
        return index2 > -1 ? typeReg.test(_url.substr(index2)) : false;
    } else {
        return false;
    }
}

// 复制内容到粘贴版
export function copyText(text, callback) {
    try {
        let input = document.createElement('input');
        let body = document.body;
        input.setAttribute('style', 'position:fixed;top:-100px;left:0;');
        input.value = text;
        body.appendChild(input);
        if (navigator.userAgent.match(/ipad|iphone/i)) {
            let range = document.createRange();
            range.selectNodeContents(input);
            let selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            input.setSelectionRange(0, 999999);
        } else {
            input.select();
        }
        document.execCommand('copy');
        body.removeChild(input);
        if (callback) {
            callback(text);
        }
    } catch (e) {
        console.error(e);
    }
}

// 全屏代码
// 进入全屏
export function fullScreen(elem) {
    const requestMethod =
        elem.requestFullScreen ||
        elem.webkitRequestFullScreen ||
        elem.mozRequestFullScreen ||
        elem.msRequestFullScreen;
    if (requestMethod) {
        requestMethod.call(elem);
        return true;
    } else {
        return false;
    }
}

// 退出全屏
export function exitFullScreen() {
    const elem = document;
    const requestMethod =
        elem.cancelFullScreen ||
        elem.exitFullscreen ||
        elem.webkitCancelFullScreen ||
        elem.mozCancelFullScreen ||
        elem.msExitFullscreen;
    if (requestMethod) {
        requestMethod.call(elem);
        return true;
    } else {
        return false;
    }
}

// 获取页面滚动高度
export function getPageScroll() {
    return (
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0
    );
}

// 检查0-1的值
export function checkRatioValue(value) {
    if (value <= 0) return 0;
    if (value >= 1) return 1;
    return value;
}

/***********
 * 图片数据上报
 *  errorInfo: 错误信息 ,
 *  errorType (integer, optional): 错误类型 1请求超时 2地址错误 3其他 ,
 *  pageUrl (string, optional): 错误页面url ,
 *  source (integer, optional): 错误平台来源 1.小程序 2.APP 3.H5, 4.PC ,
 *  url (string, optional): 错误资源地址
 * @returns {Promise<void>}
 */
export function imageReport({ error, type, pageUrl, resourceUrl }) {
    http.post(
        api.resourceError,
        {
            errorInfo: error,
            errorType: type,
            pageUrl,
            source: isMobile() ? 3 : 4,
            url: resourceUrl
        },
        {
            alert: false
        }
    );
}

/**
 * 判断浏览器是否支持webp格式
 * @return {[Boolean]}
 */
export function isSupportWebp() {
    try {
        return (
            document
                .createElement('canvas')
                .toDataURL('image/webp')
                .indexOf('data:image/webp') === 0
        );
    } catch (err) {
        return false;
    }
}

/**
 * 验证浏览器是不是安卓终端
 * @returns
 */
export function isAndroid() {
    return navigator.userAgent.indexOf('Android') > 0;
}

/**
 * 移动端不自动播放视频的浏览器
 * 夸克浏览器
 * QQ浏览器-非微信浏览器
 * UC浏览器
 * 微信安卓浏览器
 * App iOS浏览器
 * VIVO 浏览器
 * @returns
 */
export function isNotSupportH5Video() {
    return (
        isMobile() &&
        (isQuarkFun() ||
            (isQQFun() && !isWeiXinFun()) ||
            isUCFun() ||
            (isWeiXinFun() && isAndroid()) ||
            (bridge.isApp() && !isAndroid()) ||
            isVIVOFun())
    );
}
