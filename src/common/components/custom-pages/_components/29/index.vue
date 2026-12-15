<template>
    <div :style="boxStyle" :class="mediaInfo.theme" class="phone-template-29">
        <div class="page-width">
            <div class="rich-card flex-left">
                <template v-if="mediaInfo.mbMediaUrl">
                    <lazy-image :src="mediaInfo.mbMediaUrl" class="mobile-done" />
                    <lazy-image :src="mediaInfo.mediaUrl" class="desktop-done" />
                </template>
                <lazy-image :src="mediaInfo.mediaUrl" v-else />
                <div class="rich-content flex-column">
                    <div class="title">{{ mediaInfo.title }}</div>
                    <div class="description" v-html="mediaInfo.desc.replace(/\n/g, '<br/>')"></div>
                    <div class="btn-group flex-left">
                        <m-button :href="mediaInfo.button1Url"
                                  type="primary"
                                  icon="arrow-right">{{
                                mediaInfo.button1Text
                            }}
                        </m-button>
                        <m-button :href="mediaInfo.button2Url"
                                  type="plain"
                                  icon="arrow-right">{{
                                mediaInfo.button2Text
                            }}
                        </m-button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import mButton from 'common/components/m-button';

export default {
    name: 'template-19',
    inject: ['pages'],
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    components: {
        mButton,
    },
    mounted() {
      console.log('----', this.list);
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

.phone-template-29 {
    padding: 0 0 80px;
    background: #ffffff;

    .rich-card {
        position: relative;
        > .image {
            position: absolute;
            left: 0;
            top: 0;
        }
        padding: 40px 50px;
    }

    .rich-content {
        align-items: flex-start;
        flex: 1;
        text-align: justify;
        position: relative;
        z-index: 2;
        min-height: 220px;
        justify-content: center;
    }

    .title {
        color: $white;
        font-size: $fs32;
        font-weight: $fw700;
    }

    .description {
        font-size: $fs16;
        line-height: 1.5;
        color: $white;
        padding: 10px 0 30px;
    }

    .btn-group {
        gap: 14px;
    }
}

@media screen and (max-width: 799px) {
    .phone-template-29 {
        padding: 0 0 80px;

        .rich-card {
            padding: 46px 30px 350px;
        }

        .rich-content {
            min-height: 220px;
        }

        .title {
            font-size: $fs36;
        }

        .description {
            font-size: $fs24;
            padding: 15px 0 30px;
        }

        .btn-group {
            gap: 14px;
        }
    }
}
</style>
