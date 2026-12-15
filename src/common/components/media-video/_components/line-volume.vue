<template>
    <div
        class="media-video-line-volume"
        :class="{ show: volumeSlide.sliding }"
    >
        <span
            class="volume-icon iconfont"
            :class="`${closeVolume ? 'icon-close_volume' : 'icon-volume'}`"
            @click.stop="volumeChange"
        />
        <div class="px-line-box" @click.stop>
            <media-video-slide-box
                class="volume-line-slide"
                direction="vertical"
                reverse
                @start="volumeSlideStart"
                @move="volumeSlideMove"
                @end="volumeSlideEnd"
            />
            <div class="line-bottom" />
            <div class="line-current" :style="currentLine" />
        </div>
    </div>
</template>

<script>
import MediaVideoSlideBox from 'common/components/media-video/_components/slide-box';

export const volumeCacheOld = 'MEDIA_VIDEO_VOLUME_CACHE_OLD';

export default {
    name: 'media-video-line-volume',
    components: { MediaVideoSlideBox },
    props: {
        volume: Number
    },
    data() {
        return {
            // 时间滑块
            volumeSlide: {
                sliding: false,
                percent: 0
            }
        };
    },
    computed: {
        // 当前长度
        currentLine() {
            const boxHeight = 80;
            let height = this.volume * boxHeight;
            if (this.volumeSlide.sliding) {
                height = this.volumeSlide.percent * boxHeight;
            }
            return { height: parseInt(height) + 'px' };
        },
        // 显示静音
        closeVolume() {
            return this.volume === 0;
        }
    },
    mounted() {},
    beforeDestroy() {},
    methods: {
        // 开始滑动时间
        volumeSlideStart(percent) {
            this.volumeSlide.sliding = true;
            this.volumeSlide.percent = percent;
            this.$emit('slideChange', this.volumeSlide);
        },
        // 开始滑动时间
        volumeSlideMove(percent) {
            this.volumeSlide.percent = percent;
            this.$emit('slideChange', this.volumeSlide);
        },
        // 滑动结束
        volumeSlideEnd(percent) {
            this.volumeSlide.sliding = false;
            this.$parent.$refs.video.volume = percent;
            this.$emit('slideChange', this.volumeSlide);
        },
        // 切换静音
        volumeChange() {
            const volume = this.$parent.$refs.video.volume;
            if (volume > 0) {
                this.$parent.$refs.video.volume = 0;
                localStorage.setItem(volumeCacheOld, volume);
            } else {
                let old = localStorage.getItem(volumeCacheOld);
                old = old ? Number(old) : 1;
                this.$parent.$refs.video.volume = old || 1;
            }
        }
    }
};
</script>

<style lang="scss" scoped>
.media-video-line-volume {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    margin-right: 16px;
    .volume-icon {
        display: block;
        line-height: 1;
        color: #fff;
        font-size: 30px;
        cursor: pointer;
        // icon比行高大1px
    }
    .px-line-box {
        position: absolute;
        top: -100px;
        left: 0;
        width: 30px;
        height: 100px;
        border-radius: 4px;
        background-color: rgba(0, 0, 0, 0.8);
        display: none;
        .line-bottom {
            position: absolute;
            top: 10px;
            left: 13px;
            width: 4px;
            height: 80px;
            background-color: rgba(255, 255, 255, 0.3);
            z-index: 5;
        }
        .line-current {
            position: absolute;
            bottom: 10px;
            left: 13px;
            width: 4px;
            background-color: #fff;
            z-index: 6;
        }
        .volume-line-slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            cursor: pointer;
            background-color: transparent;
            z-index: 10;
        }
    }
    &.show .px-line-box,
    &:hover .px-line-box {
        display: block;
    }
}
</style>
<style lang="scss">
.media-video.mobile .media-video-line-volume {
    width: 18px;
    height: 18px;
    margin-right: 10px;
    .volume-icon {
        font-size: 18px;

    }
    .px-line-box {
        display: none;
    }
}
</style>
