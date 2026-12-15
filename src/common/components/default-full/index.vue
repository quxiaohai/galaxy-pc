<template>
    <div class="m-default-full">
        <lazy-image :src="states[type]" class="image"/>
        <p class="desc" v-if="$slots.default">
            <slot></slot>
        </p>
        <p class="desc" v-else>{{ desc || texts[type] }}</p>
    </div>
</template>

<script>
export default {
    name: 'default-full',
    props: {
        type: {
            type: String,
            default: 'full'
        },
        desc: String
    },
    data() {
        return {
            texts: {
                404: '噢，糟糕！页面不见了',
                500: '500：糟糕！网络服务异常',
                cart: '您的购物车是空的，快去选购吧',
                searchOrder: '最近暂无订单，马上去选购吧',
                order: 'You have no after-sales orders recently',
                coupon: '暂无卡券~'
            },
            states: this.$global.imgApi.states
        };
    }
};
</script>

<style lang="scss" scoped>
@import "~common/style/static";
//无结果
.m-default-full {
    text-align: center;
    width: 100%;

    .image {
        @include wh(88px);
        background: none;
    }

    .desc {
        margin: 22px auto 0;
        max-width: 600px;
        word-break: break-word;
        line-height: 20px;
        font-size: $fs16;
        color: $gray;
    }
}
</style>
