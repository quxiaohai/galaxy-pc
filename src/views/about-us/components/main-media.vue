<template>
    <div class="main-media">
        <div class="page-width">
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
import videoMedia from 'common/components/video-media';

export default {
    name: 'MainRichMedia',
    components: {
        videoMedia
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-media {
    padding: 80px 0 0;

    .media-wrap {
        width: 100%;
        height: 100%;
        aspect-ratio: 1280 / 640;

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

    .main-media {
        padding: 50px 0 0;

        .media-wrap {
            aspect-ratio: 670 / 450;

            :deep .play-button {
                width: 80px;
                height: 80px;
            }
        }
    }
}
</style>
