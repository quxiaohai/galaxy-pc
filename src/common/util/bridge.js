/*********
 * APP对接
 * window.getTitle.postMessage(string)
 * window.toAppPage.postMessage(string) // 前往app页面
 * window.toContactService.postMessage(string)
 * window.toAppDownloadApk.postMessage(string)
 * window.toShareWxSession.postMessage(string)
 * window.getUseLoginMessage.postMessage(string) // 获取登陆信息
 * window.EchatJsBridge.postMessage(string)
 */
const bridge = {
    isApp() {
        return !!window.getUseLoginMessage;
    }
};

export default bridge;
