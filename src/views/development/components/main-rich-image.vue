<template>
    <div class="main-rich-image">
        <div class="page-width">
            <div class="title title-xl">品牌故事</div>
            <div class="rich-items flex-column">
                <div class="rich-item flex-between">
                    <div class="rich-content flex-column">
                        <div class="name">电性能测试</div>
                        <div class="description">
                            三电系统（大容量锂电 + 智能 BMS+NFC + 大扭矩电机 + 整车 VCU）
                            承接前面产学研项目，下面分电池系统测试、电机动力测试、电控通讯测试、整车集成测试、环境可靠性测试，同时标注【实验室能力】和【产业化验证能力】，可直接放进产学研申报材料。
                        </div>
                    </div>
                    <div class="media-wrap">
                        <lazy-image src="/assets/images/home/card-image1.jpg"/>
                    </div>
                </div>
                <div class="rich-item reverse flex-between">
                    <div class="rich-content flex-column">
                        <div class="name">电性能测试</div>
                        <div class="description">
                            三电系统（大容量锂电 + 智能 BMS+NFC + 大扭矩电机 + 整车 VCU）
                            承接前面产学研项目，下面分电池系统测试、电机动力测试、电控通讯测试、整车集成测试、环境可靠性测试，同时标注【实验室能力】和【产业化验证能力】，可直接放进产学研申报材料。
                        </div>
                    </div>
                    <div class="media-wrap">
                        <lazy-image src="/assets/images/home/card-image1.jpg"/>
                    </div>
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

.main-rich-image {
    padding: 74px 0;
    background: $white;

    .title {
        text-align: center;
    }

    .rich-items {
        padding-top: 26px;
        gap: 60px;
    }

    .rich-item {
        &.reverse {
            flex-direction: row-reverse;
        }
    }

    .rich-content {
        align-items: flex-start;
        justify-content: center;
        flex: 1;
        padding: 0 40px 38px;

        .description {
            line-height: 1.5;
            color: #3C3C3C;
            opacity: 0.7;
            padding-top: 16px;
        }

        .name {
            font-size: $fs32;
            line-height: 1.2;
            color: $black;
            font-weight: $fw700;
        }
    }

    .media-wrap {
        width: 640px;
        min-width: 640px;
        height: 480px;
    }
}

@media screen and (max-width: 799px) {
    .main-rich-image {
        padding: 74px 0;

        .title {
            text-align: left;
        }

        .rich-items {
            padding-top: 36px;
            gap: 80px;
            width: 100%;
        }

        .rich-item {
            width: 100%;
            flex-direction: column-reverse;
            &.reverse {
                flex-direction: column-reverse;
            }
        }

        .rich-content {
            justify-content: flex-start;
            padding: 36px 0 0;

            .description {
                padding-top: 14px;
                font-size: $fs24;
            }

            .name {
                font-size: $fs36;
            }
        }

        .media-wrap {
            width: 100%;
            min-width: 100%;
            height: 480px;
        }
    }
}
</style>
