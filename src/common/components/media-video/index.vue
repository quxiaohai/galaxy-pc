<template>
    <div
        class="media-video"
        @click="togglePlayStatus"
        v-resize="setWidth"
        @mouseenter="mouseenter"
        @mousemove="mousemove"
        @mouseleave="mouseleave"
    >
        <template v-if="!isMobile">
            <video
                ref="video"
                class="media-video-box"
                :poster="poster"
                :controls="false"
                :preload="preload"
                :muted="muted"
                @click="mobileMouseIn"
                @play="setStatus(false)"
                @pause="setStatus(true)"
                @volumechange="volumechange"
                @timeupdate="timeupdate"
                @loadeddata="timeupdate"
                @waiting="waiting"
                @playing="playing"
                @progress="progress"
                x5-video-player-type="h5-page"
                x5-video-player-fullscreen="true"
                :x5-video-orientation="orientation"
                x-webkit-airplay="allow"
                :playsinline="playsinline"
                :x5-playsinline="playsinline"
                :webkit-playsinline="playsinline"
                t7-video-player-type="inline"
            >
                <slot />
                您的浏览器不支持 video 标签。
            </video>
            <!--        -->
            <span
                class="loading-icon iconfont icon-loading"
                v-show="!isPaused && loadingVideo"
            />
            <template v-if="controls">
                <!--        -->
                <div class="video-status" v-show="isPaused">
                    <span class="iconfont icon-play" />
                </div>
                <!--        -->
                <div
                    class="controls-box"
                    @click.stop
                    :class="{
                        show:
                            isMousein ||
                            timeSlide.sliding ||
                            volumeSlide.sliding
                    }"
                >
                    <div class="controls-left">
                        <media-video-line-volume
                            :volume="volume"
                            @slideChange="volumeSlideChange"
                        />
                        <div class="time lanting-baseline">
                            {{ startTime }}
                        </div>
                    </div>
                    <media-video-line-time
                        ref="lineTime"
                        :current-time="currentTime"
                        :duration="duration"
                        :width="width"
                        :loaded-time="loadedTime"
                        @slideChange="timeSlideChange"
                    />
                    <div class="controls-right">
                        <div class="time lanting-baseline">
                            {{ endTime }}
                        </div>
                        <media-video-full-video />
                    </div>
                </div>
            </template>
        </template>
        <!--        -->
        <template v-else>
            <div
                class="mobile-img-box"
                :style="{ backgroundImage: `url('${poster}')` }"
                @click="openMobileVideo"
            >
                <div class="video-status">
                    <span class="iconfont icon-play" />
                </div>
            </div>
            <append-to-body
                class="media-mobile-video"
                v-show="showMobileVideo"
                @touchmove.prevent
            >
                <div class="video-layer">
                    <video
                        ref="mVideo"
                        class="media-video-box"
                        :poster="poster"
                        :muted="muted"
                        controls
                        x5-video-player-type="h5-page"
                        x5-video-player-fullscreen="true"
                        x-webkit-airplay="allow"
                        playsinline
                        x5-playsinline
                        webkit-playsinline
                        t7-video-player-type
                    >
                        <slot />
                        您的浏览器不支持 video 标签。
                    </video>
                </div>
                <span
                    @click="closeMobileVideo"
                    class="close-icon iconfont icon-cancel"
                />
            </append-to-body>
        </template>
    </div>
</template>

<script>
import MediaVideoLineTime from 'common/components/media-video/_components/line-time';
import MediaVideoLineVolume from 'common/components/media-video/_components/line-volume';
import MediaVideoFullVideo from 'common/components/media-video/_components/full-video';
import { isMobile } from 'common/util/utils';
import AppendToBody from 'common/components/append-to-body';

export const volumeCache = 'MEDIA_VIDEO_VOLUME_CACHE';

export default {
    name: 'media-video',
    components: {
        AppendToBody,
        MediaVideoFullVideo,
        MediaVideoLineVolume,
        MediaVideoLineTime
    },
    props: {
        poster: String,
        autoPlay: {
            type: Boolean,
            default: false
        },
        muted: {
            type: Boolean,
            default: false
        },
        preload: {
            type: Boolean,
            default: true
        },
        controls: {
            type: Boolean,
            default: true
        },
        /// 控制横竖屏 可选值： landscape 横屏, portraint竖屏  默认值：portraint
        orientation: {
            type: String,
            default: 'landscape'
        },
        stop: {
            type: Boolean,
            default: false
        }
    },
    data() {
        this.isMobile = isMobile();
        this.timer = null;
        return {
            // 是否暂停
            isPaused: true,
            // 音量，0-1
            volume: 1,
            // 控制条长度
            width: 800,
            // 当前播放时间
            currentTime: 0,
            // 当前video总时长
            duration: 0,
            // 鼠标是否在video内
            isMousein: this.isMobile,
            // lineTime下的滑块状态，在ref - lineTime内设置
            timeSlide: {},
            // lineVolume下的滑块状态，在ref - lineVolume内设置
            volumeSlide: {},
            // 视频加载中
            loadingVideo: false,
            // 视频加载了的进度
            loadedTime: 0,
            // ios全屏处理
            playsinline: true,
            // 显示
            showMobileVideo: false
        };
    },
    computed: {
        // 开始时间
        startTime() {
            if (this.timeSlide.sliding) {
                return getVideoTime(this.timeSlide.percent * this.duration);
            } else {
                return getVideoTime(this.currentTime);
            }
        },
        // 结束时间
        endTime() {
            return getVideoTime(this.duration);
        }
    },
    mounted() {
        this.initVideo();
        if (this.autoPlay && this.isPaused) this.togglePlayStatus();
    },
    beforeDestroy() {
        clearTimeout(this.timer);
    },
    watch: {
        stop(v) {
            if (v && this.$refs.video) {
                this.$refs.video.currentTime = 0;
                this.$refs.video.pause();
            }
        }
    },
    methods: {
        // 初始化
        initVideo() {
            if (this.isMobile) return;
            const video = this.$refs.video;
            this.isPaused = video.paused || true;
            const volume = localStorage.getItem(volumeCache);
            if (volume) video.volume = Number(volume);
            this.volume = video.volume || 1;
            this.setWidth();
        },
        // 设置宽度
        setWidth() {
            if (this.isMobile) return;
            const radio = this.isMobile ? 0.42 : 0.67;
            const width = parseInt(this.$el.clientWidth * radio);
            this.width = width < 100 ? 100 : width;
        },
        // 设置当前播放状态
        setStatus(status) {
            if (this.isMobile) return;
            this.isPaused = status;
        },
        // 滑块状态变更
        timeSlideChange(slide) {
            if (this.isMobile) return;
            this.timeSlide = slide;
        },
        // 滑块状态变更
        volumeSlideChange(slide) {
            this.volumeSlide = slide;
        },
        // 设置播放时间
        timeupdate() {
            if (this.isMobile) return;
            const video = this.$refs.video;
            const _currentTime = video?.currentTime;
            const _duration = video?.duration;
            if (this.currentTime !== _currentTime) {
                this.currentTime = _currentTime;
            }
            if (this.duration !== _duration) {
                this.duration = _duration;
            }
        },
        // 变更当前播放状态
        togglePlayStatus() {
            if (this.isMobile) return;
            if (this.isPaused) {
                this.$refs.video?.play();
            } else {
                this.$refs.video?.pause();
            }
        },
        // 当前音量改变
        volumechange() {
            if (this.isMobile) return;
            this.volume = this.$refs.video?.volume || 0;
            localStorage.setItem(volumeCache, this.volume);
        },
        // 鼠标移入
        mouseenter() {
            if (this.isMobile) return;
            this.isMousein = true;
        },
        // 鼠标移动
        mousemove() {
            if (this.isMobile) return;
            this.isMousein = true;
            this.timeslice();
        },
        // 鼠标移出
        mouseleave() {
            if (this.isMobile) return;
            this.isMousein = false;
        },
        // 手势开始
        mobileMouseIn() {
            if (!this.isMobile) return;
            this.isMousein = !this.isMousein;
            this.timeslice();
        },
        // 静置动作
        timeslice() {
            if (this.isMobile) return;
            clearTimeout(this.timer);
            this.timer = setTimeout(() => {
                if (!this.timeSlide.sliding && !this.volumeSlide.sliding) {
                    this.isMousein = false;
                }
            }, 5000);
        },
        // 加载暂停
        waiting() {
            if (this.isMobile) return;
            this.loadingVideo = true;
        },
        // 加载继续
        playing() {
            if (this.isMobile) return;
            this.loadingVideo = false;
        },
        // 正在加载
        progress() {
            if (this.isMobile) return;
            const video = this.$refs.video;
            const blen = video?.buffered?.length;
            let range = [];
            if (blen) {
                for (let i = 0; i < blen; i++) {
                    const _start = video.buffered?.start(i);
                    const _end = video.buffered?.end(i);
                    let add = true;
                    range.forEach(item => {
                        if (_start > item.start && _end < item.end) {
                            // empty
                            add = false;
                        } else if (_start > item.end) {
                            // add
                            add = true;
                        } else if (_end < item.start) {
                            // add
                            add = true;
                        } else if (_start < item.start && _end < item.end) {
                            add = false;
                            item.start = _start;
                        } else if (_start < item.start && _end > item.end) {
                            add = false;
                            item.start = _start;
                            item.end = _end;
                        }
                    });
                    if (add) range.push({ start: _start, end: _end });
                }
                let loadedTime = 0;
                range.forEach(item => {
                    if (
                        this.currentTime >= item.start &&
                        this.currentTime <= item.end
                    ) {
                        loadedTime = item.end;
                    }
                });
                this.loadedTime = loadedTime;
            } else {
                this.loadedTime = 0;
            }
        },
        // 打开移动端的视频显示
        openMobileVideo() {
            this.showMobileVideo = true;
            this.$nextTick(() => {
                this.$refs.mVideo?.play();
            });
        },
        // 关闭移动端的视频显示
        closeMobileVideo() {
            this.showMobileVideo = false;
            this.$refs.mVideo?.pause();
        }
    }
};

function getVideoTime(second) {
    const hours = Math.floor(second / (60 * 60));
    const minutes = '00' + Math.floor((second % (60 * 60)) / 60);
    const seconds = '00' + Math.floor((second % (60 * 60)) % 60);
    return `${hours ? hours + ':' : ''}${minutes.slice(-2)}:${seconds.slice(
        -2
    )}`;
}
</script>

<style scoped lang="scss">
.media-video {
    position: relative;
    min-width: 200px;
    min-height: 200px;
    overflow: hidden;
    background-color: #000;
    .media-video-box {
        position: relative;
        width: 100%;
        height: 100%;
        vertical-align: top;
        z-index: 1;
    }
    .video-status {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 112px;
        height: 112px;
        margin-top: -56px;
        margin-left: -56px;
        cursor: pointer;
        border-radius: 56px;
        background-color: rgba(0, 0, 0, 0.16);
        z-index: 1;
        .iconfont {
            position: absolute;
            top: 50%;
            left: 50%;
            margin-top: -32px;
            margin-left: -26px;
            color: #fff;
            font-size: 64px;
            line-height: 1;
        }
    }
    .loading-icon {
        position: absolute;
        top: 20px;
        right: 20px;
        font-size: 30px;
        color: #fff;
        line-height: 1;
        animation: loading-rotate 2s linear infinite;
        z-index: 1;
    }
    .controls-box {
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 100px;
        opacity: 0;
        user-select: none;
        transition: opacity 0.5s;
        background-image: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 0.5) 100%
        );
        z-index: 1;
        &.show {
            opacity: 1;
        }
        .controls-left {
            box-sizing: border-box;
            padding-right: 10px;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            .time {
                color: #fff;
                font-size: 16px;
                min-width: 36px;
                text-align: center;
            }
        }
        .controls-right {
            box-sizing: border-box;
            padding-left: 10px;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            .time {
                color: #fff;
                font-size: 16px;
                min-width: 36px;
                text-align: center;
            }
        }
    }

    .mobile-img-box {
        position: relative;
        width: 100%;
        height: 100%;
        background-size: cover;
        .video-status {
            width: 56px;
            height: 56px;
            margin-top: -28px;
            margin-left: -28px;
            border-radius: 28px;
            .iconfont {
                margin-top: -16px;
                margin-left: -13px;
                font-size: 32px;
            }
        }
    }

    @keyframes loading-rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
}

.media-mobile-video {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9000;
    background-color: #000;

    .close-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        position: absolute;
        top: 14px;
        right: 14px;
        width: 36px;
        height: 36px;
        line-height: 1;
        color: #fff;
        font-size: 20px;
        cursor: pointer;
        border-radius: 18px;
        background-color: rgba(0, 0, 0, 0.2);
        z-index: 10;
    }

    .video-layer {
        position: relative;
        width: 100%;
        background-color: #000;
        video {
            width: 100%;
            vertical-align: top;
            padding: 0;
        }
    }
}
</style>
