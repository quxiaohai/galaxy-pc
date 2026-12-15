<template>
    <div
        v-if="type === 'select' && !showSearch"
        :class="{open: show, disabled: disabled, 'shift-down': labelShow}"
        :style="inputStyle"
        class="narwal-select n-input-box">
        <n-dropdown
            class="dropdown-select"
            v-model="show"
            :disabled="disabled"
            :offset="{left: -25}"
            trigger="click">
            <div class="n-select flex-between" :class="{disabled: disabled}">
                <span class="label" :title="getLabel" v-if="getLabel">{{ getLabel }}</span>
                <span class="placeholder" v-else>{{ placeholder }}</span>
                <i class="iconfont icon-down"></i>
            </div>
            <drop-select
                theme="dark"
                v-model="dropValue"
                :option="opts"
                :visible="show"
                slot="overlay"
                @hide="show = false"
                @change="handleDrop"
                :list="dropList" />
        </n-dropdown>
        <span
            class="label-name"
            :style="labelStyle"
            :class="{show: labelShow}"
            v-if="label">{{ label }}</span>
    </div>
    <label v-else class="n-input-box" @click="handelListen">
        <input-text
            type="textarea"
            v-if="type === 'textarea'"
            v-model="value"
            :disabled="disabled"
            @focus="handleFocus"
            @blur="handleBlur"
            :shift-down="labelShow"
            :max-length="maxLength"
            :input-style="inputStyle"
            :placeholder="placeholder" />
        <template v-else-if="type === 'select' && showSearch">
            <n-dropdown
                v-model="show"
                :disabled="disabled"
                class="dropdown-search"
                @change="v => v && $refs.inputText.$refs.input.focus()"
                trigger="click">
                <input-text
                    @click.native="handelListen"
                    :value="selectLabel"
                    ref="inputText"
                    :shift-down="labelShow"
                    :max-length="maxLength"
                    :disabled="disabled"
                    @focus="handleFocus"
                    @blur="handleBlur"
                    @input="handleInputText"
                    :input-style="inputStyle"
                    :class="{open: show}"
                    :placeholder="selectPlaceholder">
                    <i v-if="show" slot="suffix" @click="handelListen" class="iconfont icon-search"></i>
                    <i v-else slot="suffix" @click="handelListen" class="iconfont icon-down"></i>
                </input-text>
                <drop-select
                    theme="dark"
                    v-model="dropValue"
                    :option="opts"
                    :visible="show"
                    :light-text="lightText"
                    slot="overlay"
                    @hide="show = false"
                    @change="handleDrop"
                    :list="dropList" />
            </n-dropdown>
        </template>
        <template v-else-if="type === 'complete'">
            <n-dropdown
                v-model="show"
                :disabled="disabled"
                trigger="click">
                <input-text
                    @click.native.prevent.stop="() => $refs.inputText.$refs.input.focus()"
                    v-model="value"
                    ref="inputText"
                    :shift-down="labelShow"
                    :max-length="maxLength"
                    :disabled="disabled"
                    @focus="handleFocus"
                    @blur="handleBlur"
                    :input-style="inputStyle"
                    :class="{open: isFocus}"
                    :placeholder="placeholder">
                    <i
                        v-if="icon"
                        slot="prefix"
                        class="iconfont prefix-icon"
                        :class="`icon-${icon}`"></i>
                </input-text>
                <drop-select
                    theme="dark"
                    slot="overlay"
                    :option="opts"
                    @hide="show = false"
                    @change="handleDrop"
                    :list="dropList" />
            </n-dropdown>
        </template>
        <input-text
            v-else
            v-model="value"
            :max-length="maxLength"
            :disabled="disabled"
            @focus="handleFocus"
            @blur="handleBlur"
            ref="inputText"
            :shift-down="labelShow"
            :type="type === 'password' && isPwd ? 'password' : 'text'"
            :input-style="inputStyle"
            :placeholder="placeholder">
            <n-dropdown
                slot="prefix"
                v-if="type === 'phone'"
                :disabled="disabled"
                v-model="show"
                trigger="click">
                <span class="dropdown-link flex-center" :class="{disabled: disabled, open: show}">
                    {{ getLabel }}
                    <i class="iconfont icon-down"></i>
                </span>
                <drop-select
                    theme="dark"
                    v-model="dropValue"
                    :option="opts"
                    :visible="show"
                    slot="overlay"
                    :list="dropList">
                    <lazy-image
                        slot="tag"
                        mode="aspectFill"
                        class="country-icon"
                        slot-scope="{item}"
                        :src="`/assets/flag/${item.tag.trim().toLocaleLowerCase()}.svg`" />
                </drop-select>
            </n-dropdown>
            <i
                v-else-if="icon"
                slot="prefix"
                class="iconfont prefix-icon"
                :class="`icon-${icon}`"></i>
            <i
                v-if="type === 'password'"
                slot="suffix"
                class="iconfont custom-eye-icon"
                :class="`icon-eye-${isPwd ? 'close' : 'open'}`"
                @click="handleTogglePwd"></i>
            <span v-else-if="$slots.suffix" slot="suffix">
                <slot name="suffix" />
            </span>
        </input-text>
        <span
            class="label-name"
            :style="labelStyle"
            :class="{show: labelShow}"
            v-if="label">{{ label }}</span>
    </label>
</template>

<script>
import dropSelect from 'common/components/drop-select';
import merge from 'lib/json/merge';
import cursor from 'lib/util/cursor';
import debounce from 'lib/util/debounce';
import { isArray, isNumber, isUndefined } from 'lib/util/dataType';
import { AREA_CODE_LIST, LIST_TO_MAP, LIST_TO_SERIAL } from 'common/util/enum-map';
import runtime from 'common/runtime';
import getOffset from 'lib/dom/getOffset';
import inputText from './input';

export default {
    name: 'n-input-group',
    model: {
        prop: 'val',
        event: 'change'
    },
    props: {
        val: [String, Number],
        /*******
         * 格式字符
         * format: {
         *      '4-7': {reg: /^(\d{3})(\d+)$/, str: '$1-$2'},
         *      '8-10': {reg: /^(\d{3})(\d{3})(\d+)$/, str: '($1)$2-$3'},
         * }
         * key代表长度区间，reg正则，str需要替换成
         */
        format: Object,
        // 标签，聚焦，或者有值的时候显示
        label: String,
        placeholder: String,
        // 去除空格
        trim: {
            type: Boolean,
            default: true
        },
        // 是否为数字
        number: Boolean,
        // 最大多长
        maxLength: Number,
        // 是否禁用
        disabled: {
            type: Boolean,
            default: false
        },
        // 下拉框是否可搜索，只对下拉框有效
        showSearch: {
            type: Boolean,
            default: false
        },
        // 区域码
        areaCode: {
            type: [Number, String],
            default: '1'
        },
        // 国家，只有在type为phone的时候有效，为了处理根据国家，自动选择区号
        country: String,
        // 前置icon
        icon: {
            type: String,
            default: ''
        },
        // 类型phone, textarea, text, password，select, complete
        type: {// 默认text
            type: String,
            default: 'text'
        },
        // 大小
        size: {// 如果是数组，分别为宽，高[440, 48]
            type: [Number, Array],
            default: 440
        },
        option: {
            type: Object,
            default() {
                return {};
            }
        },
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    components: {
        dropSelect,
        inputText
    },
    watch: {
        val(v) {
            if (this.type === 'select') {
                this.dropValue = v;
            } else {
                this.value = v;
            }
        },
        size() {
            const obj = this.getSize();
            this.opts.boxStyle.width = obj.width;
            this.opts.boxStyle.borderRadius = obj.radius;
            this.opts.itemStyle.lineHeight = obj.height;
        },
        value(v) {
            this.handleListenerValue(v);
        },
        areaCode(v) {
            // 区域选择
            if (this.type === 'phone') {
                this.dropValue = parseInt(v);
            }
        },
        // 监听国家变化
        country() {
            this.byCountrySelectArea();
        },
        dropValue() {
            // 初始化时，完成值的派发
            if (this.type !== 'select') {
                this.handleDrop();
            }
        },
        getLabel(v) {
            // 只对选择框有效
            if (this.type === 'select') {
                if (v) {
                    this.showLabel();
                } else {
                    this.hideLabel();
                }
            }

            // 如果类型是phone，需要重置label位置
            if (this.type === 'phone') {
                this.$nextTick(() => {
                    this.resetLabelPosition(this.$refs.inputText?.$refs?.input);
                });
            }
        },
        // 监听complete模式列表是否有数据，如果有数据，且聚效，即显示
        dropList(v) {
            if (this.type !== 'complete') {
                return false;
            }

            if (v.length > 0) {
                this.show = this.isFocus;
            } else {
                this.show = false;
            }
        }
    },
    data() {
        const obj = this.getSize();
        const dropValue = this.type === 'select' ? this.val : parseInt(this.areaCode);

        return {
            value: this.val,
            // select下拉框，输入值
            selectInputText: '',
            // 是否显示dropSelect
            show: false,
            // 下拉选择值
            dropValue: dropValue,
            isFocus: false,
            // 是否明文还是密码
            isPwd: true,
            // 是否显示label
            labelShow: false,
            labelStyle: null,
            opts: merge(true, {
                checked: this.type === 'select',
                shadow: false,
                boxStyle: {
                    padding: '0 16px',
                    width: obj.width,
                    borderRadius: obj.radius
                },
                itemStyle: {
                    lineHeight: obj.height,
                    padding: '0 8px',
                    fontSize: '14px'
                }
            }, this.option || {}),
            // 全部数据
            allList: []
        };
    },
    computed: {
        // 自定义样式
        inputStyle() {
            return {
                height: this.opts.itemStyle.lineHeight,
                width: this.opts.boxStyle.width
            };
        },
        // drop数据
        dropList() {
            if (this.type === 'complete') {
                return this.list;
            } else if (this.type === 'select') {
                if (!this.showSearch || this.selectInputText === '') {
                    return this.list;
                }
                return this.list.filter(r => (r.label + '').toLocaleLowerCase().includes(this.selectInputText));
            }
            return this.allList.length > 0 ? this.allList : AREA_CODE_LIST;
        },
        // 标亮字符
        lightText() {
            if (!this.showSearch || this.selectInputText === '') {
                return null;
            }
            return this.selectInputText;
        },
        dropListMap() {
            return LIST_TO_MAP(this.dropList);
        },
        dropListSerial() {
            return LIST_TO_SERIAL(this.dropList);
        },
        getLabel() {
            const val = this.dropListMap[this.dropValue];
            return !isUndefined(val) ? val : '';
        },
        // 选择框label显示
        selectLabel() {
            // 如果是下拉框显示,返回空
            if (this.show && this.showSearch) {
                return '';
            }
            return this.getLabel;
        },
        // 选择框placeholder
        selectPlaceholder() {
            if (this.getLabel && this.showSearch) {
                return this.getLabel;
            }
            return this.placeholder;
        }
    },
    mounted() {
        if (this.type !== 'select') {
            this.debounce = debounce(this.formatTrim, 1200);
            this.handleListenerValue(this.value, true);
        } else if (this.getLabel) {
            this.showLabel();
        }

        if (this.type === 'phone') {
            this.loadAreaList();
        }
    },
    methods: {
        // 监听下拉是否离焦
        handelListen(ev) {
            if (this.type === 'select' && this.show) {
                ev.preventDefault();
                ev.stopPropagation();
            }
        },
        // 根据国家，重选区域
        byCountrySelectArea() {
            if (this.country) {
                const name = this.country.toLocaleLowerCase().trim();

                const obj = this.allList.find(r => r.tag.toLocaleLowerCase().indexOf(name) === 0);
                this.dropValue = obj?.value || this.dropValue;
            }
        },
        // 清除无效值并返回空
        invalidToEmpty(val) {
            if (isUndefined(val) || val === null) {
                return '';
            }
            return val;
        },
        // 重置label位置， 只有icon或者类型为phone的才需要
        resetLabelPosition(node) {
            if (node && (this.type === 'phone' || !!this.icon)) {
                const left = getOffset(node).left - getOffset(this.$el).left;
                this.labelStyle = { left: left + 'px' };
            }
        },
        /**********
         *  @监听value变化
         *  @param v 值
         *  @param isInit 是否初始化
         **/
        handleListenerValue(v, isInit) {

            if (isUndefined(v) || v === '' || v === null) {
                this.hideLabel();
            } else {
                if (!this.labelStyle) {
                    this.resetLabelPosition(this.$refs.inputText?.$refs?.input);
                }

                this.showLabel();
            }

            if (this._lastValue === v || isInit) {
                return false;
            }

            let res = this.invalidToEmpty(v) + '';
            // 去除空格
            if (this.trim && this.debounce) {
                this.debounce();
            }

            // 去除非数字并格式化为数字
            if (this.number) {
                res = res.replace(/[^0-9]/ig, '');
            }

            // 格式字符
            if (this.format) {
                res = this.formatInputText(res);
            }

            this._lastValue = res;
            this.value = res;
            this.$emit('change', res);

            if (this.type === 'complete') {
                this.$emit('search', res);
            }
        },
        /**********
         * 格式文本
         * @param val
         */
        formatInputText(val) {
            try {
                const len = val.length;
                let result = val;
                Object.keys(this.format).forEach(key => {
                    const arr = key.split('-');
                    const min = arr[0] || 0;
                    const max = arr[1] || Number.MAX_VALUE;
                    if (len >= min && len <= max) {
                        const obj = this.format[key];
                        result = val.replace(obj.reg, obj.str);
                    }
                });

                return result;
            } catch (e) {
                return val;
            }

        },
        // 聚焦
        handleFocus(ev) {
            this.resetLabelPosition(ev.target);

            if (this.type === 'complete' && this.dropList.length > 0) {// 是否自动补全模式
                this.show = true;
            } else if (this.type === 'select') {
                this.show = true;
            }

            this.isFocus = true;
        },
        // 离焦
        handleBlur() {
            this.isFocus = false;
            if (this.value === '') {
                this.hideLabel();
            }

            // 如果是选择框，就关闭下拉
            if (this.type === 'select') {
                // 防止没有点到数据
                setTimeout(() => {
                    this.show = false;
                }, 160);

                // 如果实际值也为值，需要手动清除value的值
                if (this.getLabel === '') {
                    this.$refs.inputText.content = '';
                }

                setTimeout(() => {
                    this.selectInputText = '';
                }, 500);
            }
        },
        // 输入字符
        handleInputText(text) {
            if (this.isFocus) {
                this.selectInputText = text.trim().toLocaleLowerCase();
            }
        },
        // 显示label
        showLabel() {
            if (!this.labelShow) {
                setTimeout(() => {
                    this.labelShow = !!this.label;
                }, 150);
            }
        },
        // 隐藏label
        hideLabel() {
            // 如果是select, 且有值的时候不隐藏
            if (this.type === 'select') {
                if (this.invalidToEmpty(this.dropValue) !== '') {
                    return false;
                }
            }
            this.labelShow = false;
        },
        handleDrop(opt) {
            this.show = false;
            if (this.type === 'complete') {
                this.$emit('select', opt.data?.value);
            } else if (this.type === 'select') {
                this.$emit('change', opt.data?.value);
            } else {
                const index = this.dropListSerial[this.dropValue];
                isNumber(index) && this.$emit('select', {
                    activeIndex: index,
                    data: this.dropList[index]
                });
            }
        },
        // 获取尺寸大小
        getSize() {
            const opts = { width: 440, height: 48, radius: 8 };
            if (isNumber(this.size)) {
                opts.width = this.size;
            } else if (isArray(this.size)) {
                opts.width = this.size[0] || opts.width;
                opts.height = this.size[1] || opts.height;
            }

            // 补充单位
            Object.keys(opts).forEach(key => {
                if (isNumber(opts[key])) {
                    opts[key] = opts[key] + 'px';
                }
            });

            return opts;
        },
        /********
         * 格式化空格
         ***/
        formatTrim() {
            let res = this.value + '';
            res = res.replace(/(^\s*)|(\s*$)/g, '');

            if (res !== this._lastValue) {// 防止数据一致
                this._lastValue = res;
                this.value = res;
                this.$emit('change', res);
            }
        },
        /******
         * 加载区域
         */
        async loadAreaList() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.areaList)
            );

            if (err) {
                this.handleDrop();
                return false;
            }

            this.allList = res.result.map(r => {
                return {
                    label: r.area_code,
                    tag: r.area_name_en,
                    value: parseInt(r.area_code),
                    key: r.abbreviation?.trim().toLocaleLowerCase() || ''
                };
            });

            if (this.type === 'phone') {
                const code = runtime.getSite().split('-')[0];
                this.dropValue = this.allList.find(r => r.key === code)?.value || '1';
                this.byCountrySelectArea();
            }

            this.$nextTick(() => {
                this.handleDrop();
            });
        },
        /**************
         * 密码显隐
         * @param ev
         */
        handleTogglePwd(ev) {
            const node = ev.target.parentNode.previousSibling;
            this.isPwd = !this.isPwd;
            this.$nextTick(() => {
                cursor.setCursorPosition(node, node.value.length);
            });
        }
    }
};
</script>
<style lang="scss">
@import "~common/style/static";

.has-error {
    .n-input-box {
        .narwal-input, &.narwal-select {
            border-color: $red !important;

            &.focus, &.open {
                box-shadow: 0 0 0 2px rgba($red, 0.2) !important;
            }
        }

    }
}
</style>
<style lang="scss" scoped>
@import "~common/style/static";

.n-input-box {
    position: relative;
    display: inline-block;

    .m-dropdown {
        height: 100%;
    }

    &.narwal-select {
        height: 48px;
        border: solid 1px $white;
        background-color: $white;
        color: $gray-dark;
        border-radius: 8px;
        padding: 0 24px;
        box-sizing: border-box;

        &.shift-down {
            .label, .placeholder {
                @include translateY(10px);
            }
        }

        .dropdown-select {
            height: 100%;
        }

        .n-select {
            width: 100%;
            height: 100%;
        }

        .label, .placeholder {
            transition: transform 0.3s;
        }

        .label {
            @extend %ellipsis-basic;
        }

        .placeholder {
            color: $white;
        }

        .iconfont {
            font-size: $fs16;
            color: $gray-light;
            @include transition(all 0.3s);
        }

        &:hover, &.open {
            border: solid 1px $blue;

            .iconfont {
                color: $blue;
            }
        }

        &.open {
            box-shadow: 0 0 0 2px rgba($blue, 0.2);

            .iconfont {
                @include rotate(180deg)
            }
        }
    }

    .dropdown-search {
        .iconfont {
            font-size: $fs16;
            color: $gray-light;
            @include transition(all 0.3s);
            margin-right: 24px;
        }

        &:hover, .open {
            .iconfont {
                color: $blue;
            }
        }
    }

    &.disabled {
        background-color: $white-light !important;
        border-color: $white !important;
        color: $gray-light !important;
        cursor: not-allowed;

        .iconfont, .placeholder, .label, .label-name {
            color: $gray-light !important;
        }
    }

    > .label-name {
        position: absolute;
        top: 14px;
        font-size: $fs12;
        color: $gray-light;
        left: 24px;
        line-height: 18px;
        transition-duration: 0.3s;
        transition-property: transform, opacity, z-index;
        opacity: 0;
        @include translateY(0);
        z-index: -1;

        &.show {
            opacity: 1;
            @include translateY(-10px);
            z-index: 1;
        }
    }

    .dropdown-link {
        cursor: pointer;
        padding: 0 8px 0 24px;
        color: $gray-dark;
        height: 100%;

        &.open {
            .iconfont {
                @include rotate(180deg)
            }
        }

        .iconfont {
            color: $gray-light;
            font-size: $fs10;
            @include transition(all 0.3s);
            margin-left: 8px;
            min-width: 12px;
        }
    }

    .prefix-icon {
        font-size: $fs20;
        color: $gray-dark;
        margin: 0 8px 0 24px;
    }

    .custom-eye-icon {
        font-size: $fs16;
        color: $white-dark;
        cursor: pointer;
        margin: 0 24px 0 8px;

        &:hover {
            color: $blue;
        }
    }
}

.m-lazy-image.country-icon {
    height: 20px;
    width: 27px;
    line-height: normal;
    margin-right: 8px;
}
</style>
