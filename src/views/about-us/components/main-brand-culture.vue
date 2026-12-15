<template>
    <div class="main-brand-culture">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">品牌文化</div>
            </div>
            <ul class="card-items">
                <li class="item flex-column">
                    <div class="img-wrap flex-center">
                        <i class="iconfont icon-mission"></i>
                    </div>
                    <div class="name">使命</div>
                    <div class="text">
                        依托先进的电动自行车和创新科技，超越生活常规，引领每个人迈向更深层次的喜悦与自由。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="img-wrap flex-center">
                        <i class="iconfont icon-heart"></i>
                    </div>
                    <div class="name">愿景</div>
                    <div class="text">
                        成为全球一流的绿色出行公司，为每一个用户提供值得信赖的绿色出行解决方案。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="img-wrap flex-center">
                        <i class="iconfont icon-idea"></i>
                    </div>
                    <div class="name">理念</div>
                    <div class="text">
                        成为全球一流的绿色出行公司，为每一个用户提供值得信赖的绿色出行解决方案。
                    </div>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
export default {
    name: 'MainGlobalNetwork',
    components: {},
    data() {
        return {};
    },
    mounted() {
    },
    methods: {}
};
</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.main-brand-culture {
    padding: 58px 0 60px;
    background: $white;

    .card-items {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 25px;
        align-items: stretch;
        padding-top: 26px;

        .item {
            gap: 16px;
            min-height: 300px;
            background: $gray-light;
            padding: 30px 24px 30px;
            background: $gray-light;
            border-radius: 10px;
        }

        .img-wrap {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background-image: linear-gradient(45deg, #79ECCF, #3A97D9);

            .iconfont {
                font-size: $fs20;
                color: $white;
            }
        }

        .name {
            font-size: $fs32;
            font-weight: $fw700;
            line-height: 1.2;
            color: $black;
            padding-top: 52px;
        }

        .text {
            color: rgba($black, 0.7);
            font-size: $fs14;
            line-height: 1.4;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-brand-culture {
        padding: 58px 0 60px;

        .card-items {
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding-top: 36px;

            .item {
                gap: 16px;
                min-height: 320px;
                background: $gray-light;
                padding: 28px 35px 30px;
                background: $gray-light;
                border-radius: 10px;
            }

            .img-wrap {
                width: 64px;
                height: 64px;

                .iconfont {
                    font-size: $fs32;
                }
            }

            .name {
                font-size: $fs36;
                padding-top: 22px;
            }

            .text {
                font-size: $fs24;
                line-height: 1.5;
            }
        }
    }
}
</style>
