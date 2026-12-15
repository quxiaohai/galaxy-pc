export default {
    // 模版
    templateInfo: {
        url: '/v1/page-templates',
        proxy: process.env.API
        // cache: true
    },
    // 菜单列表
    menuList: {
        url: '/v1/navs',
        proxy: process.env.API
        // cache: true
    },
    // 新闻列表
    articleList: {
        url: '/v1/news',
        proxy: process.env.API
    },
    // 新闻详情
    articleInfo: {
        url: '/v1/news/{id}',
        proxy: process.env.API
    },
    // 联系我们
    contactUrl: {
        url: '/v1/inquiries',
        proxy: process.env.API
    }
};
