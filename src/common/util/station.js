/*************
 * @站点数据处理
 */
export default {
    getPath(obj) {
        const type = obj.linkType;
        if (type === 1 || type === 2) {// 站内路径|站外路径
            return obj.redirectionUrlPc;
        } else if (type === 4) {// 自定义页面
            const pageType = obj.customPageType;
            if (pageType === 1) {// 产品主页
                return `/product/index/${obj.customPageKeyword}`;
            } else if (pageType === 2) {// 产品列表页
                return `/product/list/${obj.customPageKeyword}`;
            } else if (pageType === 3) {// 富文本页
                return `/rich/${obj.customPageKeyword}`;
            }
        } else if (type === 3) {// 商品详情页
            return `/product/detail/${obj.productSerialNumber}`;
        }
        return '';
    },
    createSeo(obj) {
        const header = document.querySelector('head');
        let meta = document.createElement('meta');
        meta.name = obj.name;
        meta.content = obj.content;
        header.appendChild(meta);
    }
};