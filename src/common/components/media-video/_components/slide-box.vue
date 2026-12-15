<template>
    <div
        class="media-video-slide-box"
        @mousedown="mousedown"
        @touchstart="touchstart"
        @touchmove.prevent="touchmove"
        @touchend="touchend"
    ></div>
</template>

<script>
export default {
    name: 'media-video-slide-box',
    props: {
        // 方向 horizontal：横向，vertical：竖向
        direction: {
            type: String,
            default: 'horizontal'
        },
        // 是否取反
        reverse: {
            type: Boolean,
            default: false
        }
    },
    data() {
        this.sliding = false;
        this.offset = 0;
        this.pageS = 0;
        this.pageE = 0;
        this.size = 100;
        this.rect = 0;
        if (this.direction === 'horizontal') {
            this.posmap = {
                rectAL: 'left',
                page: 'clientX',
                size: 'width'
            };
        } else {
            this.posmap = {
                rectAL: 'top',
                page: 'clientY',
                size: 'height'
            };
        }

        return {};
    },
    mounted() {
        this.initRect();
        document.addEventListener('mousemove', this.mousemove);
        document.addEventListener('mouseup', this.mouseup);
    },
    beforeDestroy() {
        document.removeEventListener('mousemove', this.mousemove);
        document.removeEventListener('mouseup', this.mouseup);
    },
    methods: {
        initRect() {
            const rect = this.$el.getBoundingClientRect();
            this.rect = rect[this.posmap.rectAL];
        },
        mousedown(e) {
            this.initRect();
            const rect = this.$el.getBoundingClientRect();
            this.sliding = true;
            const page = e[this.posmap.page];
            this.size = rect[this.posmap.size];
            this.offset = page - this.rect;
            this.pageS = page;
            this.pageE = page;
            this.$emit('start', this.getPercent(this.offset));
        },
        mousemove(e) {
            if (!this.sliding) return;
            this.pageE = e[this.posmap.page];
            this.$emit(
                'move',
                this.getPercent(this.offset + this.pageE - this.pageS)
            );
        },
        mouseup(e) {
            if (!this.sliding) return;
            this.sliding = false;
            this.$emit(
                'end',
                this.getPercent(this.offset + this.pageE - this.pageS)
            );
        },
        touchstart(e) {
            if (e.touches.length !== 1) return;
            this.mousedown(this.getTouchEvent(e));
        },
        touchmove(e) {
            if (e.touches.length !== 1) return;
            this.mousemove(this.getTouchEvent(e));
        },
        touchend(e) {
            this.mouseup(this.getTouchEvent(e));
        },
        getTouchEvent(e) {
            const et = e.touches[0] || {};
            return {
                clientX: et.clientX || et.screenX || 0,
                clientY: et.clientY || et.screenY || 0
            };
        },
        // 获取进度 0-1
        getPercent(value) {
            const result = value / this.size;
            if (!this.reverse) {
                if (result < 0) return 0;
                if (result > 1) return 1;
                return result;
            } else {
                if (result < 0) return 1;
                if (result > 1) return 0;
                return 1 - result;
            }
        }
    }
};
</script>

<style lang="scss" scoped></style>
