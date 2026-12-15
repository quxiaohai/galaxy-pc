export default {
    // 主商品地址
    productJ1: '/product/detail/6a1193e05b6b47859fb353c59e91b82f',
    // 数据上报
    reportUrl: '/report/access',
    // 邮箱登录
    emailLogin: {
        url: '/v2/user/login/email/pw',
        proxy: process.env.USER
    },
    // 手机登录
    phoneLogin: {
        url: '/v2/user/login/pw',
        proxy: process.env.USER
    },
    // 退出
    logout: {
        url: '/user/logout',
        proxy: process.env.USER
    },
    // 注销账号
    delAccount: {
        url: '/user/delete',
        proxy: process.env.USER
    },
    // 修改个人信息
    userInfo: {
        url: '/v2/user/info',
        proxy: process.env.USER
    },
    // 验证手机号
    verifyPhone: {
        url: '/v2/user/mobile/check_old_mobile',
        proxy: process.env.USER
    },
    // 修改手机号
    updatePhone: {
        url: '/v2/user/mobile/change',
        proxy: process.env.USER
    },
    // 获取区域列表
    areaList: {
        url: '/user/area',
        proxy: process.env.USER
    },
    // 注册
    register: {
        url: '/v2/user/register/email',
        proxy: process.env.USER
    },
    // 发送验证码
    sendEmailCode: {
        url: '/email/code',
        proxy: process.env.USER
    },
    // 发送手机验证码
    sendPhoneCode: {
        url: '/v2/sms/code',
        proxy: process.env.USER
    },
    // 更换邮箱，发送链接
    sendEmailLink: {
        url: '/v2/user/email/change/send_email_link',
        proxy: process.env.USER
    },
    // 验证邮箱
    verifyEmail: {
        url: '/v2/user/email/change/email_link/verify',
        proxy: process.env.USER
    },
    // 更换邮箱
    updateEmail: {
        url: '/v2/user/email/change/email_link',
        proxy: process.env.USER
    },
    // 绑定手机号
    bindPhone: {
        url: '/v2/user/binding_mobile',
        proxy: process.env.USER
    },
    // 修改密码
    updatePwd: {
        url: '/v2/user/password/change',
        proxy: process.env.USER
    },
    // 忘记密码，发送邮件
    pwdSendEmail: {
        url: '/v2/user/password/reset/send_email_link',
        proxy: process.env.USER
    },
    // 验证密码token
    verifyPwdLink: {
        url: '/v2/user/password/reset/email_link/verify',
        proxy: process.env.USER
    },
    // 重置密码
    resetPwd: {
        url: '/v2/user/password/reset/email_link',
        proxy: process.env.USER
    },
    // 商品配置列表
    productPartList: {
        url: '/product/listParts',
        proxy: process.env.API
    },
    // 商品详情
    productDetail: {
        url: '/product/get',
        proxy: process.env.API
    },
    // 虚拟商品列表
    virtualProductList: {
        url: '/product/listVirtualProducts',
        proxy: process.env.API
    },
    // 预约提醒
    productRemind: {
        url: '/product/remind',
        proxy: process.env.API
    },
    // 商品推荐
    productRecommend: {
        url: '/product/recommend',
        proxy: process.env.API
    },
    // 添加到购物车
    addCart: {
        url: '/shoppingCart/addOrUpdate',
        proxy: process.env.API
    },
    // 购物车列表
    cartList: {
        url: '/shoppingCart/list',
        proxy: process.env.API
    },
    // 删除购物车商品
    delCart: {
        url: '/shoppingCart/delete',
        proxy: process.env.API
    },
    // 批量添加购物车
    batchAddCart: {
        url: '/shoppingCart/addOrUpdateList',
        proxy: process.env.API
    },
    // 服务问题列表
    problemList: {
        url: '/problem/indexList',
        proxy: process.env.API
    },
    // 问题分类列表
    classifyList: {
        url: '/problemClass/list',
        proxy: process.env.API
    },
    // 分类下的问题列表
    classProblemList: {
        url: '/problem/listByClassId',
        proxy: process.env.API
    },
    // 获取问题详情
    problemInfo: {
        url: '/problem/getById',
        proxy: process.env.API
    },
    // 热门问题
    problemHot: {
        url: '/problem/hot',
        proxy: process.env.API
    },
    // 地址列表
    addressList: {
        url: '/address/list',
        proxy: process.env.API
    },
    // 添加地址
    addAddress: {
        url: '/address/addOrUpdate',
        proxy: process.env.API
    },
    // 删除地址
    delAddress: {
        url: '/address/delete',
        proxy: process.env.API
    },
    // 地址详情
    addressInfo: {
        url: '/address/getById',
        proxy: process.env.API
    },
    // 省列表
    stateList: {
        url: '/addr/state/list',
        proxy: process.env.BASE,
        cache: true
    },
    // 提交订单
    subOrder: {
        url: '/order/submit',
        proxy: process.env.API
    },
    // 获取运费
    orderFee: {
        url: '/order/computeOrderFee',
        proxy: process.env.API
    },
    // 订单列表
    orderList: {
        url: '/order/list',
        proxy: process.env.API
    },
    // 订单详情
    orderInfo: {
        url: '/order/get',
        proxy: process.env.API
    },
    // 取消订单
    orderCancel: {
        url: '/order/cancel',
        proxy: process.env.API
    },
    // 订单支付中
    payOrder: {
        url: '/order/payOrder',
        proxy: process.env.API
    },
    // 获取支付信息
    getPayUrl: {
        url: '/order/getPayUrl',
        proxy: process.env.API
    },
    // 理由列表
    reasonList: {
        url: '/reason/list',
        proxy: process.env.BASE
    },
    // 售后信息，发送验证码
    saleSendCode: {
        url: '/mail/sendVerificationCode',
        proxy: process.env.API
    },
    // 售后列表
    saleList: {
        url: '/afterSalesOrder/list',
        proxy: process.env.API
    },
    // 售后详情
    saleInfo: {
        url: '/afterSalesOrder/get',
        proxy: process.env.API
    },
    // 售后单取消
    saleCancel: {
        url: '/afterSalesOrder/cancel',
        proxy: process.env.API
    },
    // 配件列表
    accessorsList: {
        url: '/afterSalesOrder/products',
        proxy: process.env.API
    },
    // 提交售后单
    saleAdd: {
        url: '/afterSalesOrder/addOrUpdate',
        proxy: process.env.API
    },
    // 文件上传
    fileUpload: {
        url: '/file/upload',
        proxy: process.env.BASE
    },
    // 图片上传
    imageUpload: {
        url: '/image/upload',
        proxy: process.env.BASE
    },
    // 优惠券列表
    couponList: {
        url: '/coupon/list',
        proxy: process.env.API
    },
    userCouponList: {
        url: '/coupon/myCoupon',
        proxy: process.env.API
    },
    // 绑定优惠券
    bindCoupon: {
        url: '/coupon/bind',
        proxy: process.env.API
    },
    // 购物车商品提交验证
    productVerify: {
        url: '/shoppingCart/checkout',
        proxy: process.env.API
    },
    // 未登录获取购物车数据
    offlineCart: {
        url: '/shoppingCart/listOfflineCart',
        proxy: process.env.API
    }
};
