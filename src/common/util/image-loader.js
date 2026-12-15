import { imageReport } from 'common/util/utils';

/*************
 * 图片加载
 * @param option
 * {
 *     base: 默认为空,基本路径
 *     list: []图片列表
 *     timeout: 1000
 * }
 */
export default function(option) {
    const loader = function(src, callback) {
        const now = Date.now();
        const img = new Image();
        img.src = src;
        if (img.complete) {
            callback(img);
        } else {
            img.onload = () => {
                callback(img);
                if ((Date.now() - now) / 1000 >= 10) {
                    imageReport({
                        error: '请求超过10秒',
                        type: 1,
                        pageUrl: window.location.href,
                        resourceUrl: src
                    })
                }
            };
            img.onerror = err => {
                callback(img);
                let msg = '';
                const { downlink, effectiveType, rtt } = window.navigator.connection || {};
                const networkMag = window.navigator.connection ? 
                    `downlink: ${downlink}, effectiveType: ${effectiveType}, rtt: ${rtt}` : '';
                if (
                    err &&
                    err.target &&
                    err.target instanceof HTMLImageElement
                ) {
                    msg = `图片加载失败, ${JSON.stringify(err)}, userAgent: ${
                        window.navigator.userAgent
                    }, ${networkMag}`;
                } else {
                    msg = `${JSON.stringify(err)}, userAgent: ${
                        window.navigator.userAgent
                    }, ${networkMag}`;
                }
                imageReport({
                    error: msg,
                    type: 2,
                    pageUrl: window.location.href,
                    resourceUrl: src
                });
            };
        }

        return img;
    };


    return new Promise(resolve => {

        const images = [], result = [], call = [];

        let count = option.list.length;
        let timer = setTimeout(() => {
            call.forEach(item => {
                item.onload = undefined;
                item.onerror = undefined;
            });
            resolve(call);
        }, option.timeout || 2200);
        option.list.forEach((src, i) => {
            call.push(loader((option.base ? option.base + '/' : '') + src, img => {
                images.push(img);
                result[i] = img;
                if (images.length === count) {
                    clearTimeout(timer);
                    resolve(result);
                }
            }));
        });


    });
}
