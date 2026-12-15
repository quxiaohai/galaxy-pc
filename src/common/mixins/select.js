/**********
 *国家，省选择
 ***/

export default {
    data() {
        return {
            map: {
                stateList: [],
                cityList: [],
                areaList: []
            },
            // 配置
            config: {
                city: 'cityId',// 市
                area: 'regionsId',// 区
                key: null// 层级 form[key]
            }
        };
    },
    mounted() {
        this.initStateData();
    },
    methods: {
        // 初始化省
        async initStateData() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.areaList, {
                    params: { pid: 0 }
                })
            );

            if (err) {
                return;
            }


            this.map.stateList = res.data.map(r => {
                return {
                    value: r.id,
                    label: r.name
                };
            });
        },
        // 清除市
        clearCity() {
            this.map.cityList = [];
            const key = this.config?.key;
            const city = this.config?.city || 'cityId';
            if (key) {
                this.form[key][city] = '';
            } else {
                this.form[city] = '';
            }
        },
        // 清除区
        clearArea() {
            this.map.areaList = [];
            const key = this.config?.key;
            const area = this.config?.area || 'regionsId';
            if (key) {
                this.form[key][area] = '';
            } else {
                this.form[area] = '';
            }
        },
        /************
         * 加载市
         * @returns {Promise<void>}
         */
        async loadCityList(id, noClear) {
            // 清除数据
            if (!noClear) {
                this.clearCity();
                this.clearArea();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.areaList, {
                    params: { pid: id }
                })
            );

            if (err) {
                return;
            }

            this.map.cityList = res.data.map(r => {
                return {
                    code: r.code,
                    value: r.id,
                    label: r.name
                };
            });
        },
        /************
         * 加载区
         * @returns {Promise<void>}
         */
        async loadAreaList(id, noClear) {

            // 清除数据
            if (!noClear) {
                this.clearArea();
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.areaList, {
                    params: { pid: id }
                })
            );

            if (err) {
                return;
            }

            this.map.areaList = res.data.map(r => {
                return {
                    value: r.id,
                    label: r.name
                };
            });
        },
        // 更换省
        handleChangeState() {
            this.form.stateId = undefined;
        }
    }
};