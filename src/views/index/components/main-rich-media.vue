<template>
    <div class="main-rich-media">
        <div class="page-width flex-between">
            <div class="rich-content flex-column">
                <div class="title title-xl">品牌故事</div>
                <div class="description">
                    深圳市星途创新科技有限公司于2019年成立，旨在成为全球一流的绿色出行公司，为每一
                    个用户提供值得信赖的绿色出行解决方案，致力于将最前沿的科技应用于日常出行领域，满
                    足全场景全价位的用户需求。公司于2021年推出了自有品牌Heybike，希望依托先进的电
                    动自行车和现代科技，超越生活常规，引领每个人迈向更深层次的喜悦与自由。
                    公司现在处于全球业务快速扩充期，国内员工250人左右，团队涵盖市场、研发、生产供应 链等部门。
                </div>
                <div class="sub-title">愿景与使命：让绿色出行触手可及</div>
                <m-button type="plain" icon="arrow-right">了解更多</m-button>
            </div>
            <div class="media-wrap">
                <video-media
                    src="/assets/images/home/test-video.mp4"
                    poster="/assets/images/home/card-image1.jpg"
                    show-play-icon />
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
    padding: 74px 0;
    background: $black;

    .page-width {
        gap: 66px;
    }

    .rich-content {
        align-items: flex-start;
        flex: 1;
    }

    .title {
        color: $white;
    }

    .description {
        line-height: 1.7;
        color: $white;
        opacity: 0.7;
        padding: 26px 0 30px;
    }

    .sub-title {
        font-size: $fs24;
        line-height: 1.333;
        color: $white;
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
        padding: 92px 0;

        .page-width {
            gap: 52px;
            flex-direction: column;
        }

        .rich-content {
            align-items: flex-start;
            flex: 1;
        }

        .title {
            color: $white;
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
