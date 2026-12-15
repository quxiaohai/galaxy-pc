<template>
    <div class="nl-collapse" :style="style">
        <div ref="content" class="content">
            <slot />
        </div>
    </div>
</template>
<script>
export default {
    name: 'NlCollapse',
    props: {
        /// 是否展开
        visible: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            style: this.visible ? {} : { height: 0 },
            timer: null
        };
    },
    watch: {
        visible(v) {
            if (v) {
                this.show();
            } else {
                this.close();
            }
        }
    },
    beforeDestroy() {
        clearTimeout(this.timer);
    },
    methods: {
        show() {
            const height = this.$refs.content?.scrollHeight;
            this.style = { height: `${height}px` };
            this.timer = setTimeout(() => {
                this.style = {};
            }, 500);
        },
        close() {
            const height = this.$refs.content?.scrollHeight;
            this.style = { height: `${height}px` };
            this.timer = setTimeout(() => {
                this.style = { height: 0 };
            }, 1);
        }
    }
};
</script>
<style lang="scss" scoped>
.nl-collapse {
    overflow: hidden;
    transition: height 0.5s;
}
</style>
