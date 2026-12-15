<template>
    <div class="m-dropdown">
        <slot :data="{show}" />
        <model-box
            v-model="show"
            @enter="handleShow"
            @leave="handleHide"
            :target="target"
            :trigger="trigger"
            :direct="direct"
            :offset="offset">
            <slot name="overlay" />
        </model-box>
    </div>
</template>

<script>
import modelBox from './model-box';
// 记录上一个dropdown
let _prevDropdown = [];

export default {
    name: 'n-dropdown',

    model: {
        prop: 'visible',
        event: 'change'
    },
    props: {
        trigger: {// 触发事件,悬浮显示只支持hover
            type: String,
            default: 'click'// hover
        },
        visible: {
            type: Boolean,
            default: false
        },
        disabled: {// 是否禁用
            type: Boolean,
            default: false
        },
        offset: Object,// 偏移量
        direct: String// 方向
    },
    data() {
        return {
            show: this.visible,
            target: null
        };
    },
    watch: {
        show(v) {
            this.$emit('change', v);
        },
        visible(v) {
            this.show = v;
        }
    },
    components: {
        modelBox
    },
    beforeDestroy() {
        this.unbindEvent();
    },
    mounted() {
        this.bindEvent();
    },
    methods: {
        // 绑定事件
        bindEvent() {
            if (this.trigger === 'hover') {
                this.$el.addEventListener('mouseenter', this.handleShow);
                this.$el.addEventListener('mouseleave', this.handleHide);
            } else {
                this.$el.addEventListener(this.trigger, this.handleToggle);
            }

            this.target = this.$el;
            _prevDropdown.push(this);
        },
        // 解除事件
        unbindEvent() {
            if (this.trigger === 'hover') {
                this.$el.removeEventListener('mouseenter', this.handleShow);
                this.$el.removeEventListener('mouseleave', this.handleHide);
            } else {
                this.$el.removeEventListener(this.trigger, this.handleToggle);
            }
        },
        // 显示和隐藏
        handleToggle(ev) {
            if (this.disabled) {
                return false;
            }
            this.closePrevDropdown();
            this.show = !this.show;
            ev.stopPropagation();
            ev.preventDefault();
        },
        // 显示
        handleShow() {
            clearTimeout(this._timer);
            this.show = true;
        },
        // 隐藏
        handleHide() {
            clearTimeout(this._timer);
            this._timer = setTimeout(() => {
                this.show = false;
            }, 200);
        },
        // 关闭上一个dropdown
        closePrevDropdown() {
            _prevDropdown.forEach(item => {
                if (item._uid !== this._uid) {
                    item.show = false;
                }
            });
            _prevDropdown = [this];
        }
    }
};
</script>
