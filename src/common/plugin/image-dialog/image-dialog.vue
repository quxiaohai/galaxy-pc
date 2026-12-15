<template>
    <div class="m-image-dialog" @click="handleClose">
        <img :src="source" alt="wechat" class="img" />
        <div class="title">{{ title }}</div>
    </div>
</template>

<script>
export default {
    name: 'imageDialog',
    props: {
        source: {
            type: String,
            default: ''
        },
        title: {
            type: String,
            default: ''
        }
    },
    methods: {
        handleClose() {
            this.$emit('hide');
            this.$destroy();
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.m-image-dialog {
    width: 100vw;
    height: 100vh;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    .img {
        width: 144px;
        height: 144px;
        object-fit: cover;
    }

    .title {
        margin-top: 10px;
        color: $white;
        font-size: 14px;
    }
}
</style>
