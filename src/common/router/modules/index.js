export default [
    {
        path: '/',
        name: '首页',
        meta: { selected: 'index' },
        component: () => import('views/index/index.vue')
    },
    {
        path: '/pages/:key',
        name: '{page-title}',
        meta: { selected: 'pages' },
        component: () => import('views/pages/index.vue')
    },
    {
        path: '/jasion/:key',
        name: '{jasion-title}',
        meta: { selected: 'jasion' },
        component: () => import('views/jasion/index.vue')
    },
    {
        path: '/heybike/:key',
        name: '{heybike-title}',
        meta: { selected: 'heybike' },
        component: () => import('views/heybike/index.vue')
    },
    {
        path: '/yozma/:key',
        name: '{yozma-title}',
        meta: { selected: 'yozma' },
        component: () => import('views/yozma/index.vue')
    },
    {
        path: '/contact-us',
        name: '联系我们',
        meta: { selected: 'contact-us' },
        component: () => import('views/contact-us/index.vue')
    },
    {
        path: '/business-cooperation',
        name: '商务合作',
        meta: { selected: 'business-cooperation' },
        component: () => import('views/business-cooperation/index.vue')
    },
    {
        path: '/galaxy-blogs',
        name: '新闻动态',
        meta: { selected: 'galaxy-blogs' },
        component: () => import('views/galaxy-blogs/index.vue')
    },
    {
        path: '/galaxy-blogs/:id',
        name: '新闻动态详情',
        meta: { selected: 'galaxy-blogs' },
        component: () => import('views/galaxy-blogs/article/index.vue')
    },
    {
        path: '/industry-news',
        name: '行业资讯',
        meta: { selected: 'industry-news' },
        component: () => import('views/industry-news/index.vue')
    },
    {
        path: '/industry-news/:id',
        name: '行业资讯详情',
        meta: { selected: 'industry-news' },
        component: () => import('views/industry-news/article/index.vue')
    },
    {
        path: '/product-news',
        name: '媒体报道',
        meta: { selected: 'product-news' },
        component: () => import('views/product-news/index.vue')
    },
    {
        path: '/product-news/:id',
        name: '媒体报道详情',
        meta: { selected: 'product-news' },
        component: () => import('views/product-news/article/index.vue')
    },
    {
        path: '/china-store',
        name: '海外网点',
        meta: { selected: 'china-store' },
        component: () => import('views/china-store/index.vue')
    },
    {
        path: '/recruitment',
        name: '招聘信息',
        meta: { selected: 'recruitment' },
        component: () => import('views/recruitment/index.vue')
    },
    {
        path: '/*',
        name: 'redirect',
        redirect: '/'
    }
]
