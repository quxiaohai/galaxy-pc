<template>
    <div class="main-contact">
        <div class="page-width">
            <div class="title title-xl">商务合作</div>
            <div class="intro">
                欢迎加入星途创新全球渠道网络。请留下您的联系方式，我们将尽快与您详细沟通。
            </div>
            <div class="form-content">
                <div class="form-body flex-between-top">
                    <div class="form-item" :class="{error: rules.email}">
                        <div class="name">
                            采购及商务合作<sup>*</sup>
                        </div>
                        <label class="input flex-left">
                            <input v-model="form.email" @input="onChangeVerify('email')" placeholder="请输入您的电子邮箱/电话" type="text"
                                   class="u-input" />
                        </label>
                        <div class="required" v-if="rules.email">请输入电子/电话</div>
                    </div>
                    <div class="form-item" :class="{error: rules.mobile}">
                        <div class="name">
                            公关事务合作<sup>*</sup>
                        </div>
                        <label class="input flex-left">
                            <input v-model="form.mobile" @input="onChangeVerify('mobile')" placeholder="请输入您的电子邮箱/电话" type="text"
                                   class="u-input" />
                        </label>
                        <div class="required" v-if="rules.mobile">请输入您的电子邮箱/电话</div>
                    </div>
                    <div class="form-item fill" :class="{error: rules.companyAddress}">
                        <div class="name">
                            公司名称<sup>*</sup>
                        </div>
                        <label class="input flex-left">
                            <input v-model="form.companyAddress" @input="onChangeVerify('companyAddress')" placeholder="请输入您的公司名称" type="text" class="u-input" />
                        </label>
                        <div class="required" v-if="rules.companyAddress">请输入您的公司名称</div>
                    </div>
                    <div class="form-item fill" :class="{error: rules.content}">
                        <div class="name">
                            在线留言表单<sup>*</sup>
                        </div>
                        <label class="input textarea relative flex-left">
                            <textarea placeholder="请输入您的留言内容" @input="onChangeVerify('content')" v-model="form.content" class="u-textarea" />
                            <span class="text-num">{{ form.content.length }}/500</span>
                        </label>
                        <div class="required" v-if="rules.content">请输入在线留言表单</div>
                    </div>
                </div>
                <div class="submit-success flex-left" v-if="success">
                    <svg class="svg-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"
                         fill="none">
                        <rect x="1.5" y="1.5" width="11" height="11" rx="5.5" fill="#79E85C" stroke="#61D245" />
                        <path d="M10.1213 5.62132L6.58579 9.15685L4.46447 7.03553" stroke="white" stroke-linecap="round"
                              stroke-linejoin="round" />
                    </svg>
                    提交成功！
                </div>
                <div class="form-submit flex-left" @click="onSubmit">
                    <button class="submit flex-center">提交</button>
                </div>
            </div>
        </div>

    </div>
</template>
<script>
export default {
    name: 'MainContact',
    computed: {},
    components: {},
    data() {
        return {
            success: false,
            form: {
                type: 2,
                email: '',
                mobile: '',
                companyAddress: '',
                content: ''
            },
            rules: {
                email: false,
                mobile: false,
                companyAddress: false,
                content: false
            }
        };
    },
    methods: {
        onChangeVerify(key) {
            this.rules[key] = false;
        },
        async onSubmit() {
            let isVerify = true;
            Object.keys(this.form).forEach(key => {
                if (key === 'type') {
                    return false;
                }
               const value = this.form[key].trim();
               if (!value) {
                   this.rules[key] = true;
                   isVerify = false;
               }
            });

            if (!isVerify) {
                return false;
            }

            const [res, err] = await this.$http.awaitTo(
                this.$http.post(this.$api.contactUrl, this.form, {
                    wait: true
                })
            );

            if (err) {
                return null;
            }

            this.success = true;
            this.form = {
                email: '',
                mobile: '',
                companyAddress: '',
                content: '',
                type: 2
            };
        }
    }
};
</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.main-contact {
    padding: 72px 0 0;

    .intro {
        color: $gray-simple;
        font-size: $fs16;
        line-height: 1.2;
        padding-top: 16px;
    }

    .form-content {
        .form-body {
            width: 100%;
            color: #181623;
            flex-wrap: wrap;
        }

        .form-item {
            padding-top: 48px;
            width: calc(50% - 40px);
            position: relative;

            &.fill {
                width: 100%;
            }

            &.error {
                .required {
                    transform: translateY(0);
                    opacity: 1;
                }

                .input {
                    border-color: #f00;
                }
            }

            .name {
                font-size: $fs24;
                font-weight: $fw700;
                line-height: 1.2;
                padding-bottom: 13px;
                color: $gray-simple;

                sup {
                    display: inline-block;
                    transform: translateY(5px);
                    color: #f00;
                }
            }

            .required {
                color: #f00;
                position: absolute;
                font-size: $fs14;
                margin-top: 8px;
                opacity: 0;
                transform: translateY(-4px);
                transition: opacity 0.3s;
                transition-property: opacity, transform;
            }

            .text {
                display: block;
            }


            .input {
                border-radius: 5px;
                border: 1px solid #C5C5C5;
                background: #fff;
                width: 100%;
                height: 46px;
                padding: 0 20px;
            }

            .textarea {
                height: 300px;

                .text-num {
                    font-size: 14px;
                    position: absolute;
                    right: 9px;
                    bottom: 5px;
                    color: #afb1b4;
                }

                .u-textarea {
                    padding: 12px 0;
                    height: 100%;
                    line-height: 1.2;
                }
            }

            .u-input,
            .u-textarea {
                line-height: 46px;
                border: none;
                outline: none;
                background: none;
                flex: 1;
                width: 100%;
                font-size: 14px;
                color: rgba(255, 255, 255, 0.8);
                box-sizing: border-box;
                color: #181623;

                &:-webkit-autofill {
                    transition: background-color 5000s ease-in-out 0s; //动画延迟
                    -webkit-box-shadow: 0 0 0 1000px transparent inset !important; //阴影覆盖
                }

                &:focus {
                    outline: none;
                    border: none;
                    box-shadow: 0 0 0 2px transparent; //iview Input组件聚焦时会出现边框--去除边框
                }

                &::placeholder,
                &.placeholder {
                    color: #9E9E9E;
                }
            }
        }

        .submit-success {
            padding-top: 20px;
            color: #181623;
            font-size: 20px;
            font-weight: 400;

            .svg-icon {
                width: 24px;
                height: 24px;
                margin-right: 5px;
            }
        }

        .form-submit {
            padding: 40px 0 20px;

            .submit {
                min-width: 180px;
                height: 60px;
                background: $theme-color;
                color: #ffffff;
                cursor: pointer;
                font-size: $fs16;
                font-weight: 700;
                border: 0 none;

                &.disabled {
                    opacity: 0.5 !important;
                    cursor: not-allowed;
                }

                &:hover {
                    opacity: 0.8;
                }
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-contact {
        padding: 88px 0 0;

        .intro {
            font-size: $fs24;
            line-height: 1.5;
            padding-top: 30px;
        }

        .form-content {
            .form-item {
                padding-top: 48px;
                width: 100%;

                &:first-of-type {
                    padding-top: 38px;
                }

                .name {
                    font-size: $fs32;
                    padding-bottom: 28px;
                }

                .input {
                    border-radius: 5px;
                    border-width: 1px;
                    height: 80px;
                    padding: 0 20px;
                }

                .textarea {
                    height: 320px;

                    .text-num {
                        font-size: $fs24;
                    }

                    .u-textarea {
                        padding: 20px 0;
                    }
                }

                .u-input,
                .u-textarea {
                    line-height: 76px;
                    font-size: $fs24;
                }
            }

            .submit-success {
                padding-top: 20px;
                font-size: 24px;
                .svg-icon {
                    width: 28px;
                    height: 28px;
                    margin-right: 6px;
                    transform: translateY(2px);
                }
            }

            .form-submit {
                padding: 58px 0 42px;

                .submit {
                    min-width: 240px;
                    height: 80px;
                    font-size: $fs22;
                }
            }
        }
    }
}
</style>
