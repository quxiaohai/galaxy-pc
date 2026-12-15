import { links } from 'common/util/link-url';

export const menusFooter = [
    {
        name: '品牌与产品',
        children: [
            {
                name: 'Heybike',
                path: '/product',
                select: 'product'
            },
            {
                name: 'Jasion',
                path: '/product',
                select: 'product'
            },
            {
                name: 'Yozma',
                path: '/product',
                select: 'product'
            }
        ]
    },
    {
        name: '技术呈现',
        children: [
            { name: '核心技术', path: '/technology', select: 'technology' },
            { name: '研发实力', path: '/development', select: 'development' },
            { name: '智能制造', path: '/manufacture', select: 'manufacture' }
        ]
    },
    {
        name: '新闻动态',
        children: [
            { name: '公司新闻', path: '/blogs', select: 'blogs' },
            { name: '行业资讯', path: '/blogs', select: 'blogs' }
        ]
    },
    {
        name: '全球网点',
        children: [
            { name: '国内网点', path: '/china-store', select: 'china-store' },
            { name: '海外网点', path: '/china-store', select: 'china-store' }
        ]
    },
    {
        name: '关于我们',
        children: [
            { name: '公司简介', path: '/about-us', select: 'about-us' },
            { name: '招聘信息', path: '/recruitment', select: 'recruitment' },
            { name: '联系我们', path: '/contact-us', select: 'contact-us' },
            {
                name: '商务合作',
                path: links.job,
                target: '_blank',
                select: 'recruitment'
            }
        ]
    }
];
