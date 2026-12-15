<template>
    <div class="media-video-line-time" :style="lineWidth">
        <media-video-slide-box
            class="time-line-slide"
            @start="timeSlideStart"
            @move="timeSlideMove"
            @end="timeSlideEnd"
        />
        <div class="line-bottom" />
        <div class="line-loaded" :style="loadedLine" />
        <div class="line-current" :style="currentLine">
            <span class="line-current-block" />
        </div>
    </div>
</template>

<script>
import MediaVideoSlideBox from 'common/components/media-video/_components/slide-box';
export default {
    name: 'media-video-line-time',
    components: { MediaVideoSlideBox },
    props: {
        width: Number,
        duration: Number,
        currentTime: Number,
        loadedTime: Number,
        isMobile: Boolean
    },
    data() {
        return {
            // 时间滑块
            timeSlide: {
                sliding: false,
                percent: 0
            }
        };
    },
    computed: {
        // 线条长度
        lineWidth() {
            return { width: this.width + 'px' };
        },
        // 当前长度
        currentLine() {
            let width = (this.currentTime * this.width) / this.duration;
            if (this.timeSlide.sliding) {
                const radio =
                    parseInt(this.timeSlide.percent * this.duration) /
                    this.duration;
                width = radio * this.width;
            }
            return { width: parseInt(width) + 'px' };
        },
        // 已加载当前长度
        loadedLine() {
            let width = (this.loadedTime * this.width) / this.duration;
            return { width: parseInt(width) + 'px' };
        }
    },
    mounted() {},
    beforeDestroy() {},
    methods: {
        // 开始滑动时间
        timeSlideStart(percent) {
            this.timeSlide.sliding = true;
            this.timeSlide.percent = percent;
            this.$emit('slideChange', this.timeSlide);
        },
        // 开始滑动时间
        timeSlideMove(percent) {
            this.timeSlide.percent = percent;
            this.$emit('slideChange', this.timeSlide);
        },
        // 滑动结束
        timeSlideEnd(percent) {
            this.timeSlide.sliding = false;
            this.$parent.$refs.video.currentTime = parseInt(
                percent * this.duration
            );
            this.$parent.timeupdate();
            if (this.$parent.isPaused) {
                this.$parent.$refs.video.play();
            }
            this.$emit('slideChange', this.timeSlide);
        }
    }
};
</script>

<style lang="scss" scoped>
.media-video-line-time {
    position: relative;
    .line-bottom {
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        height: 4px;
        margin-top: -2px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.3);
        z-index: 5;
    }
    .line-loaded {
        position: absolute;
        top: 50%;
        left: 0;
        height: 4px;
        margin-top: -2px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.6);
        z-index: 6;
    }
    .line-current {
        position: absolute;
        top: 50%;
        left: 0;
        height: 4px;
        margin-top: -2px;
        border-radius: 2px;
        background-color: #fff;
        z-index: 7;
        .line-current-block {
            position: absolute;
            top: 0;
            right: -9px;
            width: 18px;
            height: 18px;
            margin-top: -7px;
            border-radius: 9px;
            background-color: #fff;
            z-index: 8;
        }
    }
    .time-line-slide {
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        height: 18px;
        margin-top: -9px;
        cursor: pointer;
        background-color: transparent;
        z-index: 10;
    }
}
</style>
<style lang="scss">
.media-video.mobile .media-video-line-time {
    .line-bottom {
        height: 2px;
        margin-top: -1px;
        border-radius: 1px;
    }
    .line-loaded {
        height: 2px;
        margin-top: -1px;
        border-radius: 1px;
    }
    .line-current {
        height: 2px;
        margin-top: -1px;
        border-radius: 1px;
        .line-current-block {
            right: -5px;
            width: 10px;
            height: 10px;
            margin-top: -4px;
            border-radius: 5px;
        }
    }
}
</style>
