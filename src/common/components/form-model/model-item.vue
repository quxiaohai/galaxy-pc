<template>
    <div class="form-model-item" :class="{ 'has-error': showAni }">
        <slot />
        <transition v-if="showAni" name="slide" @after-leave="afterLeave">
            <div class="form-explain" v-show="showMsg">{{ message }}</div>
        </transition>
    </div>
</template>

<script>
import Schema from 'async-validator';
import filterData from 'lib/json/filterData';

export default {
    name: 'form-model-item',
    props: {
        prop: String
    },
    inject: ['formModel'],
    data() {
        return {
            value: null,
            showAni: false, // 显示动画
            showMsg: false, // 显示信息
            message: null, // 错误信息
            intercept: false // 是否拦截
        };
    },
    computed: {
        model() {
            return this.formModel.model;
        },
        rules() {
            return this.formModel.rules;
        },
        current() {
            return filterData(this.model, this.prop);
        }
    },
    watch: {
        model() {
            this.intercept = true;
        },
        current() {
            if (this.intercept) {
                this.intercept = false;
                return false;
            }
            this.onFieldChange(true);
        },
        prop() {
            this.initValid();
        }
    },
    mounted() {
        this.initValid();
    },
    methods: {
        // 动画结束，初始化数据
        afterLeave() {
            this.showAni = false;
            this.message = null;
        },
        // 初始化数据
        initValid() {
            if (!this.prop) {
                this.value = null;
                this.validator = null;
                this.showMsg = false;
                return false;
            }

            const valid = {};
            this.value = filterData(this.model, this.prop);
            valid[this.prop] = filterData(this.rules, this.prop);

            if (valid[this.prop]) {
                this.validator = new Schema(valid);
            }
        },
        // 接受爸爸组件调用，显示成功或者失败
        onParentChange(errors) {
            const obj = errors.find(r => r.field === this.prop);
            if (!obj) {
                this.showMsg = false;
                return false;
            }
            this.showAni = true;
            this.$nextTick(() => {
                this.message = obj.message;
                this.showMsg = true;
            });
        },
        /***********
         * 显示错误信息
         * @param errorMsg 错误信息，默认为空
         */
        onShowErrorMsg(errorMsg) {
            this.showAni = true;
            this.$nextTick(() => {
                this.message = errorMsg;
                this.showMsg = true;
            });
        },
        /*********
         * 验证model
         * @param isChange 是否监听值有变化，默认false
         * @returns {boolean}
         */
        onFieldChange(isChange) {
            if (!this.prop || !this.validator) {
                this.showMsg = false;
                return false;
            }

            if ((isChange && this.value !== this.current) || !isChange) {
                const obj = {};
                obj[this.prop] = this.current;
                this.value = this.current;
                this.validator.validate(obj, errors => {
                    if (errors) {
                        this.showAni = true;
                        this.$nextTick(() => {
                            this.message = errors[0]?.message;
                            this.showMsg = true;
                        });
                        return false;
                    }
                    this.showMsg = false;
                });
            }
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.form-model-item {
    position: relative;

    &.has-error {
        .form-explain {
            color: $orange;
        }
    }

    .form-explain {
        position: absolute;
        left: 0;
        bottom: -24px;
        height: 22px;
        color: $gray-dark;
        font-size: $fs14;
        line-height: 24px;
        transform: translateY(0);
        opacity: 1;
        transition: color 0.3s cubic-bezier(0.215, 0.61, 0.355, 1);
    }

    .slide-enter-active,
    .slide-leave-active {
        transition: all 0.2s linear;
    }

    .slide-enter,
    .slide-leave-to {
        transform: translateY(-20%) !important;
        opacity: 0 !important;
    }
}
</style>
