<template>
    <div :style="boxStyle" v-if="textInfo" class="phone-template-7"/>
</template>

<script>

export default {
    name: 'template-7',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    computed: {
        textInfo() {
            return this.list?.[0];
        },
        showLoad() {
            return !this.textInfo?.height;
        },
        boxStyle() {
            if (this.textInfo) {
                return {
                    height: `${this.$viewport.px2px(this.textInfo.height, 2)}px`,
                    backgroundColor: this.textInfo.backgroundColor
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-7 {
    width: 100%;
}
</style>
