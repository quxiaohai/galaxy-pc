<script>
import modelWrap from './model';
import env from 'lib/comp/env';

export default {
    name: 'model-box',
    model: {
        prop: 'show',
        event: 'change'
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
        autoHide: {
            type: Boolean,
            default: true
        },
        offset: {
            type: Object,
            default() {
                return { left: 0, top: 0 };
            }
        },
        direct: String,// 方向
        target: env.isClient() ? Node : null,// 点击源
        trigger: {// 触发事件
            type: String,
            default: 'click'
        }
    },
    render(h) {
        return h('model-wrap', {
            props: {
                autoHide: this.autoHide,
                offset: this.offset,
                target: this.target,
                trigger: this.trigger,
                direct: this.direct
            },
            ref: 'modelWrap',
            on: {
                close: () => {
                    this.$emit('change', false);
                },
                leave: ev => {
                    this.$emit('leave', ev);
                },
                enter: ev => {
                    this.$emit('enter', ev);
                }
            }
        }, this.$slots.default);
    },
    components: {
        modelWrap
    },
    watch: {
        show(v) {
            if (v) {
                setTimeout(() => this.$refs.modelWrap.onShow(), 0);
            } else {
                this.$refs.modelWrap.onClose('close');
            }
        }
    }
};
</script>

<style scoped>

</style>
