/**********
 *@售后下拉数据处理
 ***/
import regular from 'lib/form/regular';

export default {
    data() {
        return {
            time: 59,
            isSend: false,
            sendCount: 0
        };
    },
    mounted() {
        this._cacheMap = {};
        this.loadProductList();
    },
    computed: {
        parentReasonList() {
            return this.map.reasonList.filter(r => r.parentId === 0);
        },
        childReasonList() {
            return this.map.reasonList.filter(r => r.parentId !== 0 && r.parentId === this.form.parentReasonId);
        },
        // 服务类型
        serviceList() {
            const arr = [
                {type: 'blue', id: 1, label: '30-day return'},
                {type: 'blue', id: 2, label: '45-day exchange'},
                {type: 'blue', id: 3, label: 'Send-in repair'}
            ];
            if (this.form.serviceType > 0) {
                arr[this.form.serviceType - 1].type = 'dark';
            }
            return arr;
        },
        // 购买渠道
        platformList() {
            return [
                {value: 502, label: 'Amazon'},
                {value: 501, label: 'Website'},
                {value: 999, label: 'other'}
            ];
        },
        // 产品类型
        productList() {
            return [
                {value: 1, type: [1, 2, 3], label: 'Unit'},
                {value: 2, type: [2, 3], label: 'Robot'},
                {value: 4, type: [3], label: 'Station'},
                {value: 3, type: [1], label: 'Accessories'}
            ].filter(r => r.type.includes(this.form.serviceType));
        },
        // 产品类型名称
        productTitle() {
            switch (this.form.serviceType) {
                case 1:
                    return 'Refund type';
                case 2:
                    return 'Exchange type';
                case 3:
                    return 'Repair type';
            }
            return '';
        },
        // 理由名称
        reasonTitle() {
            switch (this.form.serviceType) {
                case 1:
                    return 'Reason for return';
                case 2:
                    return 'Reasons';
                case 3:
                    return 'Reasons for repair';
            }
            return '';
        },
        // 配件名称
        accessorsTitle() {
            switch (this.form.serviceType) {
                case 1:
                    return 'Item returned';
                case 2:
                    return 'Exchange goods';
                case 3:
                    return 'Repair goods';
            }
            return '';
        },
        // 是否显示机器SN码
        snShow() {
            const type = this.form.productType;
            return type === 1 || type === 2 || type === 3;
        },
        sizes() {
            return {
                col1: [888, 'rect'],
                col2: [432, 'rect'],
                col3: [280, 'rect'],
                verify: [696, 'rect']
            };
        },
        // 表单验证
        rules() {
            const rule = [{required: true, message: 'Please check the base information'}];
            const snValidator = (rule, value, callback) => {
                // 当平台为其它，且类型不为配件时，需要填snCode
                if (this.form.platform === 999 || this.form.productType !== 3) {
                    if (value === '') {
                        callback(rule.msg);
                        return;
                    }
                }
                callback();
            };

            return {
                orderCode: [
                    {
                        required: true,
                        validator: (rule, value, callback) => {
                            // 平台非其它，需要填订单号
                            if (this.form.platform !== 999) {
                                if (value === '') {
                                    return callback('Please enter order number');
                                } else if (this.form.platform === 502) {
                                    // 平台切换到 amazon 的时候，做一次订单校验
                                    if (!/^\d{3}-\d{7}-\d{7}$/.test(value)) {
                                        return callback('Please enter correct order number');
                                    }
                                }
                            }
                            callback();
                        }
                    }
                ],
                orderCodeUri: [
                    {
                        required: true,
                        validator: (rule, value, callback) => {
                            // 平台非其它，需要上传订单图片
                            if (this.form.platform !== 999 && value === '') {
                                callback('Please upload order image');
                            } else {
                                callback();
                            }
                        }
                    }
                ],
                serviceType: rule,
                platform: rule,
                productType: rule,
                parentReasonId: [{required: true, message: 'Please select the reasons'}],
                reasonId: [{required: true, message: 'Please select the reasons'}],
                mailVerificationCode: [{required: true, len: 6, message: 'Invalid email security code'}],
                productList: [{
                    required: true,
                    validator: (rule, value, callback) => {
                        if (this.form.productType === 3) {
                            if (value.length === 0) {
                                return callback('need accessors!');
                            }
                        }
                        callback();
                    }
                }],
                snCode: [{
                    required: true,
                    validator: snValidator
                }],
                snCodeUri: [{
                    required: true,
                    validator: snValidator
                }],
                narwalUserAddr: {
                    email: [
                        {required: true, message: 'Please enter email address'},
                        {type: 'email', message: 'Please enter correct email address'}
                    ],
                    phone: [
                        {required: true, message: 'Please enter phone number'},
                        {pattern: /^(1?|(1\-)?)\d{10,12}$/, message: 'Please enter correct phone number'}
                    ],
                    zipCode: [
                        {required: true, message: 'Please enter zip code'},
                        {pattern: /^\d{5}(-\d{4})?$/, message: 'Please enter correct zip code'}
                    ],
                    name: [
                        {required: true, message: 'Please enter full name'},
                        {min: 3, message: 'Please enter correct full name'}
                    ],
                    detailAddr: [
                        {required: true, message: 'Please enter the detailed address'}
                    ],
                    cityName: [
                        {required: true, message: 'Please enter a city name'}
                    ],
                    countryId: [
                        {required: true, message: 'Please select country'}
                    ],
                    stateId: [
                        {required: true, message: 'Please select state'}
                    ]
                }
            };
        }
    },
    methods: {
        /************
         * @加载理由
         * @returns {Promise<void>}
         */
        async loadReasonList(type) {
            this.form.parentReasonId = '';
            this.form.reasonId = '';

            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.reasonList, {
                    type: type
                })
            );

            if (err) {
                return;
            }

            this._cacheMap[type] = res.data.map(r => {
                return {
                    parentId: r.parentId,
                    value: r.id,
                    label: r.reasonEnglish
                };
            });
            this.map.reasonList = this._cacheMap[type];
        },
        /*********
         * @更换理由
         */
        handleChangeReason() {
            this.form.reasonId = '';
        },
        /************
         * 加载配件列表
         * @returns {Promise<void>}
         */
        async loadProductList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.accessorsList, {
                    params: {type: 3}
                })
            );

            if (err) {
                return;
            }

            const result = [];

            res.data.forEach(item => {
                if (item.id) {
                    item.number = 0;
                    result.push(item);
                }
            });

            this.map.accessorsList = result;
            this.productDataMap();
        },
        // 更换州
        handleChangeState(id) {
            if (this._cacheMap[id]) {
                this.map.stateList = this._cacheMap[id];
            } else {
                this.loadStateList(id);
            }
            this.form.stateId = undefined;
        },
        /********
         * 启动计时
         */
        startTimer() {
            this.timer = setInterval(() => {
                this.time--;
                if (this.time === 0) {
                    clearInterval(this.timer);
                    this.isSend = false;
                }
            }, 1000);
        },
        /***********
         * 发送验证码
         */
        handleSendCode({loading}) {
            if (this.isSend) return;

            if (!regular.email(this.form.narwalUserAddr.email)) {
                return this.$layer.warning('Please enter the correct email address');
            }

            this.$http.post(this.$api.saleSendCode, {
                email: this.form.narwalUserAddr.email,
                type: 1
            }, {loading}).then(() => {
                this.time = 59;
                this.isSend = true;
                this.sendCount++;
                this.startTimer();
                this.$layer.success('Verification code sent successfully');
            });
        }
    }
};