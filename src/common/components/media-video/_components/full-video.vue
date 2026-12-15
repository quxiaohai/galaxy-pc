<template>
    <div class="media-video-full-video" @click.stop="toggleFull">
        <span
            class="full-icon iconfont"
            :class="`${isFull ? 'icon-quanping' : 'icon-pingmuquanping'}`"
        />
    </div>
</template>

<script>
import { exitFullScreen, fullScreen, isIOS } from 'common/util/utils';
const changeEvents = [
    'fullscreenchange',
    'webkitfullscreenchange',
    'mozfullscreenchange',
    'msfullscreenchange'
];

export default {
    name: 'media-video-full-video',
    data() {
        return {
            isFull: false
        };
    },
    mounted() {
        changeEvents.forEach((name) => {
            window.addEventListener(name, this.fullChange);
        });
    },
    beforeDestroy() {
        changeEvents.forEach((name) => {
            window.removeEventListener(name, this.fullChange);
        });
    },
    methods: {
        toggleFull() {
            const el = this.$parent.$el;
            if (this.isFull) {
                exitFullScreen();
            } else {
                const result = fullScreen(el);
                if(!result) {
                    if(isIOS()) {
                        this.$parent.playsinline = false;
                        if (!this.$parent.isPaused) {
                            this.$parent.$refs.video.pause();
                        }
                        setTimeout(() => {
                            this.$parent.togglePlayStatus();
                            this.$parent.playsinline = true;
                        },100);
                    } else {
                        alert('浏览器不支持全屏API或已被禁用');
                    }
                }
            }
        },
        fullChange() {
            const target = document.fullscreenElement || document.webkitFullscreenElement || document.mozFullscreenElement || document.webkitCurrentFullScreenElement;
            this.isFull = Boolean(target);
            this.$emit('fullChange', this.isFull);
        }
    }
};
</script>

<style lang="scss" scoped>
.media-video-full-video {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    margin-left: 16px;
    .full-icon {
        display: block;
        line-height: 1;
        color: #fff;
        font-size: 30px;
        cursor: pointer;
        // icon比行高大1px
    }
}
</style>
<style lang="scss">
.media-video.mobile .media-video-full-video {
    width: 18px;
    height: 18px;
    margin-left: 10px;
    .full-icon {
        font-size: 18px;
    }
}
</style>
