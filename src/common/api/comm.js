/*********
 * 通用接口
 */
export default {
    // 订阅
    subscribe: {
        url: '/subscribe',
        proxy: process.env.API
    },
    // 站点菜单列表
    stationList: {
        url: '/customPage/getAllSite',
        proxy: process.env.API
    },
    // 获取所有菜单
    getNavMenu: {
        url: '/siteMenu/getBySite',
        proxy: process.env.API
    },
    // 获取自定义页面详情
    getCustomInfo: {
        url: '/customPage/getByPageKeyword',
        proxy: process.env.API
    }
}