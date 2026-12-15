<template>
    <div class="m-dialog-alert" v-html="option.content"></div>
</template>
<script>
export default {
    props: {
        option: {
            type: Object,
            default() {
                return {};
            }
        }
    }
};
</script>
<style scoped>
.m-dialog-alert {
    max-width: 440px;
    word-break: break-word;
}
</style>