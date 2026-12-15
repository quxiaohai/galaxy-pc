import rp3 from 'assets/images/product/heybike/ranger-3.0-pro.jpg';
import venus from 'assets/images/product/heybike/venus.jpg';
import ms3 from 'assets/images/product/heybike/mars-3.0.jpg';
import titan from 'assets/images/product/heybike/titan.jpg';

export const menus = [
    {
        name: '品牌与产品',
        linkUrl: '',
        category: 2,
        visible: false,
        entries: [
            {
                name: 'Heybike',
                linkUrl: '/heybike/products',
                cards: [
                    {
                        name: 'Ranger 3.0 Pro',
                        linkUrl: '/product',
                        id: 10006,
                        imageUrl: rp3
                    },
                    {
                        name: 'VENUS',
                        linkUrl: '/product',
                        id: 10005,
                        imageUrl: venus
                    },
                    {
                        name: 'Mars 3.0',
                        linkUrl: '/product',
                        id: 10004,
                        imageUrl: ms3
                    },
                    {
                        name: 'Titan',
                        linkUrl: '/product',
                        id: 10003,
                        imageUrl: titan
                    }
                ]
            },
            {
                name: 'Jasion',
                linkUrl: '/jasion/products',
                cards: [
                    {
                        name: 'Ranger 3.0 Pro',
                        linkUrl: '/product',
                        id: 10006,
                        imageUrl: rp3
                    },
                    {
                        name: 'VENUS',
                        linkUrl: '/product',
                        id: 10005,
                        imageUrl: venus
                    },
                    {
                        name: 'Mars 3.0',
                        linkUrl: '/product',
                        id: 10004,
                        imageUrl: ms3
                    },
                    {
                        name: 'Titan',
                        linkUrl: '/product',
                        id: 10003,
                        imageUrl: titan
                    }
                ]
            },
            {
                name: 'Yozma',
                linkUrl: '/yozma/products',
                cards: [
                    {
                        name: 'Ranger 3.0 Pro',
                        linkUrl: '/product',
                        id: 10006,
                        imageUrl: rp3
                    },
                    {
                        name: 'VENUS',
                        linkUrl: '/product',
                        id: 10005,
                        imageUrl: venus
                    },
                    {
                        name: 'Mars 3.0',
                        linkUrl: '/product',
                        id: 10004,
                        imageUrl: ms3
                    },
                    {
                        name: 'Titan',
                        linkUrl: '/product',
                        id: 10003,
                        imageUrl: titan
                    }
                ]
            }
        ]
    },
    {
        name: '技术呈现',
        linkUrl: '',
        left: 0,
        visible: false,
        category: 1,
        entries: [
            { name: '核心技术', linkUrl: '/pages/technology' },
            { name: '研发实力', linkUrl: '/pages/development' },
            { name: '智能制造', linkUrl: '/pages/manufacture' }
        ]
    },
    {
        name: '新闻动态',
        linkUrl: '',
        left: 0,
        visible: false,
        category: 1,
        entries: [
            { name: '公司新闻', linkUrl: '/galaxy-blogs' },
            { name: '行业资讯', linkUrl: '/industry-news' },
            { name: '媒体报道', linkUrl: '/product-news' }
        ]
    },
    {
        name: '全球网点',
        linkUrl: '',
        left: 0,
        visible: false,
        category: '1',
        entries: [
            { name: '国内网点', linkUrl: '/china-store' },
            { name: '海外网点', linkUrl: '/china-store' }
        ],
        children: [
            { name: '国内网点', path: '/china-store', select: 'china-store' },
            { name: '海外网点', path: '/china-store', select: 'china-store' }
        ]
    },
    {
        name: '关于我们',
        linkUrl: '',
        left: 0,
        visible: false,
        category: 1,
        entries: [
            { name: '公司简介', linkUrl: '/pages/about-us' },
            { name: '招聘信息', linkUrl: '/pages/recruitment' },
            { name: '联系我们', linkUrl: '/contact-us' },
            {
                name: '商务合作',
                linkUrl: '/business-cooperation'
            }
        ]
    }
];
