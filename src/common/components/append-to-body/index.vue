<template>
    <div class="append-to-body" v-on="$listeners">
        <slot />
    </div>
</template>
<script>
export default {
    name: 'append-to-body',
    mounted() {
        /// 将$el挂载到body，vue会建图$el的变化，自动移除原位置的dom
        document.body.appendChild(this.$el);
    },
    destroyed() {
        if (this.$el && this.$el.parentNode) {
            /// 卸载$el
            this.$el.parentNode.removeChild(this.$el);
        }
    }
};
</script>
