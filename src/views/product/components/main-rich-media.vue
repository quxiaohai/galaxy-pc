<template>
    <div class="main-rich-media">
        <div class="page-width">
            <div class="rich-card flex-between">
                <div class="rich-content flex-column">
                    <div class="title title-xl">Heybike 简介</div>
                    <div class="description">
                        我们致力于探索和启发，通过创新的解决方 案打破日常的惯性，给用户带回快乐。我们 专注于智能、高品质的电动自行车。 Heybike的动力源自于对骑行的热爱。我们 的电动自行车不仅激发骑行者冒险的勇气， 还为应对气候变化提供了更清洁、更绿色的 选择。 我们的目标是：让每一位骑行者在每一次出 行中都能感受到快乐和幸福！
                    </div>
                    <m-button type="plain-dark" icon="arrow-right">了解更多</m-button>
                </div>
                <div class="media-wrap">
                    <video-media
                        src="/assets/images/home/test-video.mp4"
                        poster="/assets/images/home/card-image1.jpg"
                        show-play-icon />
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import mButton from 'common/components/m-button';
import videoMedia from 'common/components/video-media';

export default {
    name: 'MainRichMedia',
    components: {
        mButton,
        videoMedia
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-rich-media {
    padding: 74px 0 0;
    background: $white;

    .page-width {
        gap: 66px;
    }

    .rich-card {
        background: $gray-light;
    }

    .rich-content {
        align-items: flex-start;
        flex: 1;
        padding: 0 40px;
    }

    .title {
        color: $black;
    }

    .description {
        line-height: 1.7;
        color: $black;
        opacity: 0.7;
        padding: 26px 0 30px;
    }

    .sub-title {
        font-size: $fs24;
        line-height: 1.333;
        color: $black;
        margin-bottom: 30px;
        font-weight: $fw700;
    }

    .media-wrap {
        width: 640px;
        min-width: 640px;
        height: 400px;

        .media {
            width: 100%;
            height: 100%;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-rich-media {
        padding: 92px 0 0;

        .page-width {
            gap: 52px;
            flex-direction: column;
        }

        .rich-content {
            align-items: flex-start;
            flex: 1;
        }


        .description {
            line-height: 1.5;
            padding: 34px 0 30px;
            font-size: $fs24;
        }

        .sub-title {
            font-size: $fs36;
            margin-bottom: 66px;
        }

        .media-wrap {
            width: 100%;
            min-width: 100%;
            height: 450px;
        }
    }
}
</style>
