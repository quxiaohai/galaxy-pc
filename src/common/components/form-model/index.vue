<!--
 * @Author: narwal-lrx ruixuan.liang@narwal.com
 * @Date: 2022-10-13 17:42:20
 * @LastEditors: narwal-lrx ruixuan.liang@narwal.com
 * @LastEditTime: 2023-03-29 11:51:08
 * @FilePath: \narwal-pc\src\common\components\form-model\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
    <div class="m-form-model">
        <slot />
    </div>
</template>

<script>
import Schema from 'async-validator';
import getLevelData from 'lib/json/getLevelData';

export default {
    name: 'form-model',
    props: {
        model: {
            type: Object,
            required: true
        },
        rules: {
            type: Object,
            required: true
        }
    },
    provide() {
        return {
            formModel: this,
            model: this.model,
            rules: this.rules
        };
    },
    methods: {
        // 往子模块派发事件
        fireChildChange(nodes, errors) {
            nodes.forEach(vNode => {
                // 判断是否组合子模块
                if (vNode.componentOptions?.tag === 'form-model-item') {
                    vNode.componentInstance?.onParentChange(errors);
                } else if (vNode.children?.length && !vNode.componentInstance) {
                    this.fireChildChange(vNode.children, errors);
                }
            });
        },
        // 获取所有子组件的prop
        getChildProp(nodes) {
            const props = [];
            nodes.forEach(vNode => {
                // 判断是否组合子模块
                if (vNode.componentOptions?.tag === 'form-model-item') {
                    const prop = vNode.componentOptions.propsData.prop;
                    if (prop) {
                        props.push(prop);
                    }
                } else if (vNode.children?.length && !vNode.componentInstance) {
                    props.push(...this.getChildProp(vNode.children));
                }
            });

            return props;
        },
        // 清除验证
        clearValidate() {
            this.fireChildChange(this.$slots.default, []);
        },
        // 数据验证
        validate(callback) {
            return new Promise((resolve, reject) => {
                const valid = {};
                const rules = getLevelData(this.rules);
                this.getChildProp(this.$slots.default).forEach(key => {
                    if (rules[key]) {
                        valid[key] = rules[key];
                    }
                });

                const model = getLevelData(this.model);
                const validator = new Schema(valid);
                validator.validate(model, errors => {
                    if (errors) {
                        reject(false);
                        callback && callback(false);
                        return this.fireChildChange(
                            this.$slots.default,
                            errors
                        );
                    }

                    resolve(this.model);
                    callback && callback(this.model);
                    return true;
                });
            });
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';
</style>
