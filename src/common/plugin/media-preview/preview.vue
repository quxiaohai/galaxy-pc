<template>
    <div
        class="m-media-preview"
        @mousewheel="scrollScale"
        @DOMMouseScroll="scrollScale"
        :style="mediaStyle"
    >
        <lazy-image
            v-if="mediaInfo.type === 'image'"
            :src="mediaInfo.url"
            :style="imageStyle"
            @load="loadSuc"
            @error="loadErr"
            @dblclick.native="scaleImage"
            @mousedown.native="mouseDown"
            mode="aspectFit"
            class="image"
        />
        <video
            v-else
            :src="mediaInfo.url"
            :poster="mediaInfo.poster"
            :muted="false"
            controls
            class="video"
            autoplay
            preload="auto"
            ref="video"
        >
            Your browser does not support the video tag.
        </video>
        <div
            class="prev-btn flex-center"
            @click.stop.prevent="handlePrev"
            v-if="current > 0"
        >
            <span class="iconfont icon-arrow-left" />
        </div>
        <div
            class="next-btn flex-center"
            @click.stop.prevent="handleNext"
            v-if="current < sources.length - 1"
        >
            <span class="iconfont icon-arrow-right" />
        </div>
        <div
            class="close flex-center _hover"
            @click="hidePreview"
            data-hover="关闭"
        >
            <span class="iconfont icon-cancel" />
        </div>
    </div>
</template>

<script>
import { lock, isLock, unLock } from 'lib/util/lock';
import { isObject } from 'lib/util/dataType';

export default {
    name: 'preview',
    props: {
        mediaList: {
            type: [Array, Object],
            default() {
                return [];
            }
        }
    },
    data() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const current = isObject(this.mediaList) ? this.mediaList.current : 0;
        const sources = isObject(this.mediaList)
            ? this.mediaList.sources
            : this.mediaList;
        return {
            scale: 1,
            width: w,
            height: h,
            top: 0,
            left: 0,
            imgWidth: 0,
            imgHeight: 0,
            time: 0,
            current,
            sources
        };
    },
    watch: {},
    computed: {
        mediaInfo() {
            const obj = this.sources[this.current];
            if (isObject(obj)) {
                return obj;
            }
            return {
                url: obj,
                type: 'image'
            };
        },
        mediaStyle() {
            return {
                width: this.width + 'px',
                height: this.height + 'px'
            };
        },
        imageStyle() {
            return {
                top: this.top + 'px',
                left: this.left + 'px',
                transform: `scale(${this.scale})`,
                transition: `transform ${this.time}s`,
                width: this.imgWidth + 'px',
                height: this.imgHeight + 'px'
            };
        }
    },
    beforeDestroy() {
        window.removeEventListener('resize', this.handleResize);
        this.$refs?.video?.pause();
    },
    mounted() {
        window.addEventListener('resize', this.handleResize);
        this.initPreview();
    },
    methods: {
        handlePrev() {
            this.current--;
            this.current = Math.max(0, this.current);
        },
        handleNext() {
            this.current++;
            this.current = Math.min(this.sources.length - 1, this.current);
            this.initPreview();
        },
        handleResize() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            this.left = (w - this.width) / 2 + this.left;
            this.top = (h - this.height) / 2 + this.top;
            this.width = w;
            this.height = h;
        },
        mouseDown(ev) {
            const startX = ev.pageX;
            const startY = ev.pageY;
            const top = this.top;
            const left = this.left;
            const date = Date.now();
            const _mousemove = e => {
                const moveX = e.pageX;
                const moveY = e.pageY;
                this.left = moveX - startX + left;
                this.top = moveY - startY + top;
            };

            const _mouseup = e => {
                if (
                    Math.abs(this.left - left) < 10 &&
                    Math.abs(this.top - top) < 10 &&
                    Date.now() - date < 300
                ) {
                    clearTimeout(this._timer);
                    this._timer = setTimeout(() => {
                        this.hidePreview();
                    }, 300);
                }
                document.removeEventListener('mousemove', _mousemove);
                document.removeEventListener('mouseup', _mouseup);
                e.preventDefault();
            };

            document.addEventListener('mousemove', _mousemove);
            document.addEventListener('mouseup', _mouseup);
            ev.preventDefault();
        },
        hidePreview() {
            this.$emit('hide');
            this.$destroy();
        },
        initPreview() {
            this.handleResize();
            this.loadSuc({ width: 500, height: 500 });
        },
        loadSuc(opt) {
            setTimeout(() => {
                this.scale = 1;
                const width = Math.min(opt.width, this.width - 50);
                const height = Math.min(opt.height, this.height - 50);
                if (width === this.width - 50) {
                    // 宽度满了
                    this.imgWidth = width;
                    this.imgHeight = (opt.height / opt.width) * width;
                } else if (height === this.height - 50) {
                    this.imgWidth = (opt.width / opt.height) * height;
                    this.imgHeight = height;
                } else {
                    this.imgWidth = opt.width;
                    this.imgHeight = opt.height;
                }
                this.top = (this.height - this.imgHeight) / 2;
                this.left = (this.width - this.imgWidth) / 2;
            }, 50);
        },
        loadErr() {
            this.hidePreview();
            this.$layer.warning('Image resource does not exist');
            this.$layer.closeWait();
        },
        scaleImage(ev) {
            clearTimeout(this._timer);
            this.time = 0.3;
            if (this.scale === 1.5) {
                this.scale = 0.8;
            } else {
                this.scale = 1.5;
            }
            setTimeout(() => {
                this.time = 0;
            }, 300);

            ev.preventDefault();
        },
        scrollScale(e) {
            if (this.mediaInfo.type === 'video') {
                return false;
            }

            e.preventDefault();

            if (isLock('scale')) {
                return;
            }

            lock('scale');

            setTimeout(() => {
                unLock('scale');
            }, 25);

            let rote = 0;
            if (e.type === 'DOMMouseScroll') {
                rote = e.detail > 0 ? -1 : 1;
            } else if (e.type === 'mousewheel') {
                rote = e.wheelDelta > 0 ? 1 : -1;
            }

            if (rote < 0) {
                this.scale -= 0.2;
            } else if (rote > 0) {
                this.scale += 0.2;
            }

            this.scale = Math.min(2, Math.max(0.4, this.scale));
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/_variable.scss';
@import '~common/style/_mixin.scss';

.m-media-preview {
    .image {
        position: absolute;
    }

    .prev-btn,
    .next-btn {
        @include top_center;
        width: 60px;
        height: 60px;
        border-radius: 60px;
        background-color: rgba($black, 0.6);

        @include transition(all 0.5s);
        cursor: pointer;

        .iconfont {
            font-size: 32px;
            color: $white;
        }

        &:hover {
            background-color: rgba($blue, 0.8);
        }
    }

    .prev-btn {
        left: 40px;
    }

    .next-btn {
        right: 40px;
    }

    .video {
        max-width: 80vw;
        max-height: 90vh;
        @include center;
    }

    .close {
        width: 32px;
        height: 32px;
        background-color: rgba($black, 0.6);
        cursor: pointer;
        position: absolute;
        right: 32px;
        top: 32px;
        @include transition(all 0.3s);
        border-radius: 32px;

        .iconfont {
            font-size: 20px;
            color: $white;
        }

        &:hover {
            background-color: rgba($blue, 0.8);
        }
    }
}
</style>
