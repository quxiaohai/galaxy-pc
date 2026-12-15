<template>
    <div class="phone-template-27" :style="boxStyle">
        <div class="page-width" v-if="info">
            <div class="media-wrap">
                <template v-if="info.mbMediaUrl">
                    <media-show show-play-icon :url="info.mbMediaUrl" class="mobile-done" />
                    <media-show show-play-icon :url="info.mediaUrl" class="desktop-done" />
                </template>
                <media-show v-else show-play-icon :url="info.mediaUrl" />
            </div>
        </div>
    </div>
</template>

<script>
import mediaShow from 'common/components/media-show';

export default {
    name: 'template-27',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    components: { mediaShow },
    computed: {
        info() {
            return this.list?.[0];
        },
        boxStyle() {
            if (this.info) {
                return {
                    background: this.info.backgroundColor,
                    '--aspect-ratio': this.info.desktopHeight > 0 ? `1280 / ${this.info.desktopHeight}` : '1280 / 640',
                    '--mb-aspect-ratio': this.info.mobileHeight > 0 ? `670 / ${this.info.mobileHeight}` : '670 / 450'
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-27 {
    padding: 80px 0 0;

    .media-wrap {
        width: 100%;
        height: 100%;
        aspect-ratio: var(--aspect-ratio);

        .media {
            width: 100%;
            height: 100%;
        }

        :deep .play-button {
            width: 100px;
            height: 100px;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-27 {
        padding: 50px 0 0;

        .media-wrap {
            aspect-ratio: var(--mb-aspect-ratio);

            :deep .play-button {
                width: 80px;
                height: 80px;
            }
        }
    }
}
</style>
