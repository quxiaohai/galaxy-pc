<template>
    <div :style="boxStyle" :class="mediaInfo.theme" class="phone-template-9">
        <div class="page-width">
            <div class="rich-card flex-between">
                <div class="rich-content flex-column">
                    <div class="title title-xl">{{ mediaInfo.title }}</div>
                    <div class="description">
                        {{ mediaInfo.desc }}
                    </div>
                    <div class="sub-title" v-if="mediaInfo.subtitle">{{ mediaInfo.subtitle }}</div>
                    <m-button :href="mediaInfo.buttonUrl"
                              :type="`${mediaInfo.theme === 'light' ? 'plain-dark' : 'plain'}`"
                              icon="arrow-right">{{
                            mediaInfo.buttonText
                        }}
                    </m-button>
                </div>
                <div class="media-wrap">
                    <media-show :url="mediaInfo.mediaUrl" show-play-icon />
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mButton from 'common/components/m-button';
import mediaShow from 'common/components/media-show';

export default {
    name: 'template-9',
    inject: ['pages'],
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    components: {
        mButton,
        mediaShow
    },
    computed: {
        mediaInfo() {
            return this.list?.[0] || {};
        },
        boxStyle() {
            if (this.mediaInfo) {
                return {
                    backgroundColor: this.mediaInfo.backgroundColor
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-9 {
    padding: 74px 0;
    background: $black;

    &.light {
        background: $white;

        .rich-card {
            background: $gray-light;
        }

        .title,
        .description,
        .sub-title {
            color: $black;
        }
    }

    .rich-content {
        align-items: flex-start;
        flex: 1;
        padding: 0 80px 0 40px;
        text-align: justify;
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
    .phone-template-9 {
        padding: 92px 0;

        &.light {
            background: $white;

            .rich-card {
                background: $white;
            }
        }

        .rich-card {
            gap: 52px;
            flex-direction: column;
        }

        .rich-content {
            align-items: flex-start;
            flex: 1;
            padding: 0;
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
