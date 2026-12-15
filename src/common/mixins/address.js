import { LIST_TO_MAP } from 'common/util/enum-map';
import regular from 'lib/form/regular';

/***********
 * 添加地址
 */
export default {
    data() {
        return {
            checked: false,
            form: {
                stateId: '',
                cityId: '',
                regionsId: '',
                name: '',
                detailAddr: '',
                phone: '',
                phoneAreaCode: '86'
            }
        };
    },
    computed: {
        // 表单验证
        rules() {
            return {
                name: [
                    { required: true, message: '请输入收货人' },
                    { max: 20, message: '收货人最大20个字符' }
                ],
                detailAddr: [
                    { required: true, message: '请输入详细地址' },
                    { max: 100, message: '地址最大100个字符' }
                ],
                stateId: [
                    { required: true, message: '请选择省' }
                ],
                cityId: [
                    { required: true, message: '请选择市' }
                ],
                regionsId: [
                    { required: true, message: '请选择区' }
                ],
                phone: [
                    {
                        required: true,
                        validator: (rule, value, callback) => {
                            if (value === '') {
                                return callback('请输入手机号');
                            } else if (parseInt(this.form.phoneAreaCode) === 86) {
                                if (!regular.mobile(value)) {
                                    return callback('请输入11位正确的手机号');
                                }
                            }
                            callback();
                        }
                    }

                ]
            };
        }
    },
    methods: {
        /*******
         * 切换area_code
         */
        handleSelectArea(opt) {
            this.form.phoneAreaCode = opt.data.value;
            if (opt.state === 'drop') {
                this.$refs.mobile?.onFieldChange();
            }
        },
        // 添加地址
        async addAddress(loading) {

            const form = Object.assign({}, this.form);
            form.isDefault = this.checked ? 1 : 0;
            form.stateName = LIST_TO_MAP(this.map.stateList)[form.stateId];
            form.cityName = LIST_TO_MAP(this.map.cityList)[form.cityId];
            form.regionsName = LIST_TO_MAP(this.map.areaList)[form.regionsId];
            form.phoneAreaCode = form.phoneAreaCode || 86;

            const [res, err] = await this.$http.awaitTo(
                this.$http.lock.post(this.$api.addAddress, form, {
                    loading: loading
                })
            );

            if (err) {
                return;
            }

            this.$layer.success(this.type === 1 ? '添加成功' : '更新成功');
            if (location.href.includes('member')) {
                this.$router.push('/member/address');
            } else {
                this.$emit('send', { isDefault: this.form.isDefault });
                this.root.hide();
            }
        },
        // 提交
        handleSubmit({ loading }) {
            this.$refs.ruleForm.validate(valid => {
                if (valid) {
                    this.addAddress(loading);
                } else {
                    return false;
                }
            });
        },
        // 加载地址详情
        async loadAddressInfo(id) {
            if (!id) {
                return false;
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.wait.get(this.$api.addressInfo, {
                    params: { id: id }
                })
            );

            if (err) {
                this.$router.push('/member/address');
                return;
            }

            this.form = res.data;
            this.loadCityList(this.form.stateId, true);
            this.loadAreaList(this.form.cityId, true);
            this.checked = this.form.isDefault;
        }
    }
};