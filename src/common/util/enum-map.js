/****************
 * 枚举类型集合
 */

/**********
 * @列表转map
 * @param list
 * @returns {{}}
 * @private
 */
export const LIST_TO_MAP = function(list) {
    const map = {};
    list.forEach(item => {
        map[item.value] = item.label;
    });
    return map;
};

/*************
 * @map转列表
 * @param map
 * @returns {*}
 * @constructor
 */
export const MAP_TO_LIST = function(map = {}) {
    const list = [];
    Object.keys(map).forEach(key => {
        list.push({
            value: key,
            label: map[key]
        });
    });
    return list;
};

/**********
 * 列表转序号
 * @param list
 * @constructor
 */
export const LIST_TO_SERIAL = function(list) {
    const map = {};
    list.forEach((item, i) => {
        map[item.value] = i;
    });
    return map;
};

/********
 * @国家
 * @type {[{label: string, id: number}, {label: string, id: number}, {label: string, id: number}]}
 */
export const COUNTRY_LIST = [
    // {ch: '中国', label: 'China', value: 44},
    // {label: '香港', value: 2},
    { ch: '美国', label: 'United States', value: 226 }
];

export const COUNTRY_NEW_LIST = [
    { ch: '中国', label: 'China', value: 44 },
    // {label: '香港', value: 2},
    { ch: '美国', label: 'United States', value: 226 },
    { ch: '加拿大', label: 'CANADA', value: 40 }
];

/********
 * @海外国家
 * @type {[{label: string, id: number}, {label: string, id: number}, {label: string, id: number}]}
 */
export const REGION_LIST = [
    { ch: '美国', label: 'United States', value: 226 },
    { ch: '加拿大', label: 'CANADA', value: 40 }
];

export const COUNTRY_MAP = LIST_TO_MAP(COUNTRY_NEW_LIST);

/*********
 * @币种
 * @type {{'1': string, '2': string, '3': string}}
 */
export const CURRENCY_TAG_MAP = {
    1: '￥',
    2: 'HK$',
    3: '$'
};

export const CURRENCY_LIST = [
    { label: '人民币', value: 1, country: 44 },
    // {label: '港币', value: 2, country: 2},
    { label: '美元', value: 3, country: 226 }
];

/*********
 * 区号
 * @type {*[]}
 */
export const AREA_CODE_LIST = [
    {
        label: '+1',
        tag: 'United States',
        value: '1'
    },
    {
        label: '+86',
        tag: 'China',
        value: '86'
    }
];

/************
 *订单状态
 *******/
//订单状态:-1-删除0-无效订单1-待付款2-待发货3-已发货4-已完成5-仅退款6-退款退货7-部分退款8-部分退款退货
export const ORDER_STATUS_LIST = [
    {
        en: 'Deleted',
        value: -1,
        label: '删除'
    },
    {
        en: 'Canceled',
        value: 0,
        label: '已取消'
    },
    {
        en: 'Pending payment',
        value: 1,
        label: '待付款'
    },
    {
        en: 'Pending shipment',
        value: 2,
        label: '待发货'
    },
    {
        en: 'Shipped',
        value: 3,
        label: '全部发货'
    },
    {
        en: 'Completed',
        value: 4,
        label: '已完成'
    },
    {
        en: 'Refunded',
        value: 5,
        label: '仅退款'
    },
    {
        en: 'Refund return',
        value: 6,
        label: '退款退货'
    },
    {
        en: 'Partial refund',
        value: 7,
        label: '部分退款'
    },
    {
        en: 'Partial refund return',
        value: 8,
        label: '部分退款退货'
    },
    {
        value: 9,
        en: 'Approved',
        label: '审核通过'
    },
    {
        value: 10,
        label: '取消中的订单',
        ch: '取消中的订单'
    },
    {
        value: 11,
        label: '部分发货'
    },
    {
        value: 12,
        label: '待发货'
    }
];
export const ORDER_STATUS_MAP = LIST_TO_MAP(ORDER_STATUS_LIST);

/**************
 * 订单流程
 * @type {*[]}
 * 订单状态：1-删除0-无效订单1-待付款2-待发货3-已发货4-已完成5-仅退款6-退款退货7-部分退款8-部分退款退货
 * 支付状态：1无效数据0未支付1已支付2支付中3支付失败4退款中5退款成功6退款失败7已取消
 */
export const ORDER_FLOW = {
    success: {
        entity: [
            { label: 'Place an Order', ch: '下单' },
            { label: 'Paid successfully', ch: '支付成功', status: 2 },
            { label: 'Shipped', ch: '发货', status: 9 },
            { label: 'Completed', ch: '已完成', status: 4 }
        ],
        virtual: [
            { label: 'Place an Order', ch: '下单' },
            { label: 'Paid successfully', ch: '支付成功', status: 4 },
            { label: 'Completed', ch: '已完成', status: 4 }
        ]
    },
    cancel: {
        paid: [
            { label: 'Place an Order', ch: '下单' },
            { label: 'Canceled', en: '已取消', status: 0 }
        ],
        nonPaid: [
            { label: 'Place an Order', ch: '下单' },
            { label: 'Paid successfully', ch: '支付成功', status: [2, 4] },
            // {label: 'Shipped', ch: '发货', status: 9},
            { label: 'Apply for Refund', en: '取消订单-发起退款', status: 10 },
            { label: 'Refund done', en: '退款已到账', status: 0 },
            { label: 'Canceled', en: '已取消', status: 0 }
        ]
    }
};


/*************
 * 售后状态
 * @type {{'11': string, '12': string, '13': string, '14': string, '-1': string, '15': string, '16': string, '0': string, '1': string, '2': string, '3': string, '4': string, '5': string, '6': string, '7': string, '8': string, '9': string, '10': string}}
 */
export const SALE_STATUS_MAP = {
    '-1': 'Delete',
    0: '草稿',
    1: 'Pending review',
    2: 'Rejected',
    3: 'Confirm reception',
    4: 'Confirm refund',
    5: 'Return label',
    6: 'In transit',
    7: 'Pending refund',
    8: 'Pending shipping',
    9: 'Shipped',
    10: 'Pending repair',
    11: 'In repair',
    12: 'Shipping review',
    13: '待配货',
    14: '已出库',
    15: 'Canceled',
    16: 'Conclude order'

};

/*************
 * 售后进度条
 * @type {*[]}
 */
export const SALE_PROCESS_LIST = [
    { operateType: [-2], label: 'Edit', status: [] },
    { operateType: [-1], label: 'Rejected', status: [] },
    { operateType: [0], label: '保存草稿', status: [] },
    {
        operateType: [1],
        label: 'Place an order',
        status: [1, 2, 3, 4, 5, 11, 12]
    },
    { operateType: [2], label: 'Approved', status: [1, 2, 3, 4, 5, 11, 12] },
    { operateType: [3], label: 'Confirm reception', status: [1] },
    { operateType: [4, 7], label: 'Confirm refund', status: [1] },
    { operateType: [5], label: 'Return label', status: [2, 3, 11] },
    { operateType: [6], label: 'Inbound check', status: [2, 3, 11] },
    { operateType: [4, 7], label: 'Refund', status: [11] },
    { operateType: [8, 10], label: 'Shipped', status: [2] },
    { operateType: [9], label: 'In repair', status: [3] },
    { operateType: [11], label: 'Shipping review', status: [4, 5] },
    { operateType: [8, 10], label: 'Shipped', status: [3, 4, 5, 12] },
    { operateType: [12], label: '配货', status: [] },
    { operateType: [13], label: '出库', status: [] },
    { operateType: [14], label: 'Canceled', status: [] },
    {
        operateType: [15],
        label: 'Conclude order',
        status: [1, 2, 3, 4, 5, 11, 12]
    }
];

/****************
 * @服务类型
 * @type {{Exchange: number, '1': string, '2': string, '3': string, returnGoods: number, Return: number, '4': string, '5': string, renewal: number, Service: number, warranty: number, Repair: number}}
 */
export const SERVICE_TYPE = {
    1: 'Returns',
    2: 'Exchange',
    3: 'Repairs',
    4: 'Reissue',
    5: 'Gift',
    returnGoods: 1,
    Return: 1,
    renewal: 2,
    Exchange: 2,
    Service: 3,
    Repair: 3,
    warranty: 3
};

/*************
 * @产品类型
 * @type {{Station: number, Accessories: number, '1': string, '2': string, '3': string, '4': string, Unit: number, Robot: number}}
 */
export const PRODUCT_TYPE = {
    Robot: 2,
    Station: 4,
    Unit: 1,
    Accessories: 3,
    2: 'Robot',
    4: 'Station',
    1: 'Unit',
    3: 'Accessories'
};

/***************
 * 购买平台
 * @type {{amazon: number, other: number, narwal: number, '501': string, '502': string, '999': string, Amazon: number}}
 */
export const PLATFORM = {
    501: 'narwal',
    502: 'Amazon',
    999: 'other',
    other: 999,
    amazon: 502,
    Amazon: 502,
    narwal: 501
};

export const EXPRESS_STATUS = {
    0: '暂无轨迹信息',
    1: '已揽收',
    2: '在途中',
    201: '到达派件城市',
    202: '派件中',
    211: '已放入快递柜或驿站',
    3: '已签收',
    301: '正常签收',
    302: '派件异常后最终签收',
    304: '代收签收',
    311: '已取出快递柜或驿站',
    4: '问题件',
    401: '发货无信息',
    402: '超时未签收',
    403: '超时未更新',
    404: '拒收（退件）',
    405: '派件异常',
    406: '退货签收',
    407: '退货未签收',
    412: '快递柜或驿站超时未取',
    10: '待揽件'
};
