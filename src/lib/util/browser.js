/*************
 * 判断浏览器
 * @type {string}
 */


const userAgentInfo = navigator.appVersion.toLocaleLowerCase();

const browser = {
    isAndroid: !!userAgentInfo.match(/android/gi),
    isIPhone: !!userAgentInfo.match(/iphone|ipad|ipod/gi),
    isWeChat: !!userAgentInfo.match(/micromessenger/gi),
    isMac: !!userAgentInfo.match(/mac/gi),
    isWin: !!userAgentInfo.match(/windows/gi),
    isHarmony: !!userAgentInfo.match(/harmonyos/gi),
    isHuawei: !!userAgentInfo.match(/huawei/gi)
};

export default {
    ...browser,
    isPc: !browser.isAndroid && !browser.isIPhone && !browser.isWeChat,
    platform() {
        if (browser.isAndroid) {
            return 'Android';
        } else if (browser.isIPhone) {
            return 'IOS';
        } else if (browser.isWeChat) {
            return 'WeChat';
        } else if (browser.isMac) {
            return 'Mac';
        } else if (browser.isWin) {
            return 'Windows';
        } else if (browser.isHarmony) {
            return 'HarmonyOS';
        } else if (browser.isHuawei) {
            return 'Huawei';
        }
        return 'PC';
    }
};
