<template>
    <div class="about-galaxy">
        <div class="about-content page-width flex-between">
            <div class="about-title flex-column">
                <i class="iconfont icon-logo"></i>
                <div class="title-xl">
                    关于星途
                </div>
            </div>
            <div class="intro">
                我们致力于探索和启发，通过创新的解决方 案打破日常的惯性，给用户带回快乐。我们 专注于智能、高品质的电动自行车。
                Heybike的动力源自于对骑行的热爱。我们 的电动自行车不仅激发骑行者冒险的勇气， 还为应对气候变化提供了更清洁、更绿色的
                选择。 我们的目标是：让每一位骑行者在每一次出 行中都能感受到快乐和幸福！
                <br />
                <br />
                我们致力于探索和启发，通过创新的解决方 案打破日常的惯性，给用户带回快乐。我们 专注于智能、高品质的电动自行车。
                Heybike的动力源自于对骑行的热爱。我们 的电动自行车不仅激发骑行者冒险的勇气， 还为应对气候变化提供了更清洁、更绿色的
                选择。 我们的目标是：让每一位骑行者在每一次出 行中都能感受到快乐和幸福！
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'MainBanner',
    computed: {},
    components: {},
    data() {
        return {};
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.about-galaxy {
    width: 100%;
    background-color: #ffffff;
    padding: 80px 0 0;

    .about-title {
        width: 50%;
        .iconfont {
            font-size: 74px;
            color: #E1E1E1;
            margin-bottom: 18px;
        }
    }

    .intro {
        width: 50%;
        font-size: $fs16;
        line-height: 1.5;
        color: rgba($black, 0.7);
    }
}

@media screen and (max-width: 799px) {
    .about-galaxy {
        padding: 96px 0 0;

        .about-content {
            flex-direction: column;
        }

        .about-title {
            width: 100%;
            .iconfont {
                margin-bottom: 0;
                color: #EFEFEF;
            }

            .title-xl {
                transform: translateY(-44px);
            }
        }

        .intro {
            margin-top: -6px;
            width: 100%;
            font-size: $fs24;
        }
    }
}
</style>
