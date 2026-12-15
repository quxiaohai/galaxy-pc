<template>
    <append-to-body
        class="vc-shopping-wrap"
        :class="{ show: active }"
        @click="close"
    >
        <div class="bg" :class="{ nbg: zoomout }" @touchmove.prevent />
        <div
            class="menu-wrap"
            :class="{ 'animate-scale': active && !zoomout }"
            @click.stop
        >
            <div class="menu-box">
                <a
                    class="menu-item"
                    href="https://narwal.tmall.com/?spm=a220o.1000855.1997427721.d4918089.279524c9rGSEtM"
                    target="_blank"
                >
                    <i class="icon-box icon-box-tianmao" />
                    <span>天猫旗舰店</span>
                    <span class="iconfont icon-arrow-right" />
                </a>
                <a
                    class="menu-item"
                    href="https://mall.jd.com/index-10186524.html"
                    target="_blank"
                >
                    <i class="icon-box icon-box-jingdong" />
                    <span>京东旗舰店</span>
                    <span class="iconfont icon-arrow-right" />
                </a>
                <a
                    class="menu-item"
                    href="https://www.douyin.com/user/MS4wLjABAAAA1qZ8ZTXJrD-dUND7TIxE6zGS0UhzswzSX4H6MFkm_i7hOkWdINdSb6MomuRRvSBj"
                    target="_blank"
                >
                    <i class="icon-box icon-box-douyin" />
                    <span>抖音旗舰店</span>
                    <span class="iconfont icon-arrow-right" />
                </a>
            </div>
        </div>
    </append-to-body>
</template>
<script>
import { isFunction } from 'lib/util/dataType';
import AppendToBody from 'common/components/append-to-body';
import { bus } from 'lib/comp/bus';

export default {
    name: 'ShoppingBox',
    components: { AppendToBody },
    data() {
        return {
            /// 是否显示菜单
            active: false,
            /// 缩小菜单
            zoomout: false
        };
    },
    computed: {},
    methods: {
        /**
         * @description: 点击菜单
         * @param item {object} 菜单项信息
         */
        menuClickHandler(item) {
            if (isFunction(item.click)) {
                item.click();
            } else {
                this.$router.push({ path: item.href });
            }
            this.close();
        },
        /**
         * @description: 打开菜单
         */
        open() {
            this.active = true;
            this.zoomout = false;
            bus.$emit('hide-navigation-header');
        },
        /**
         * @description: 关闭菜单
         */
        close() {
            if (!this.active) return;
            this.zoomout = true;
            setTimeout(() => {
                this.active = false;
                this.zoomout = false;
            }, 300);
        }
    }
};
</script>
<style lang="scss" scoped>
@import '~common/style/_variable.scss';

.vc-shopping-wrap {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 0;
    overflow: hidden;
    z-index: 1000;
    &.show {
        height: 120vh;
    }
    .bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: transparent;
        z-index: 10;
        &.nbg {
            background-color: transparent;
        }
    }
    .menu-wrap {
        position: absolute;
        top: 44px;
        right: 17px;
        width: 140px;
        opacity: 0;
        transform: scale(0.8);
        transition: all 0.5s;
        z-index: 20;
        .menu-box {
            width: 100%;
            border-radius: 8px;
            background-color: #ffffff;
            overflow: hidden;
            border: 1px solid $page-gray;
            box-shadow: 2px 4px 20px rgba(29, 19, 64, 0.15);
        }
        &.animate-scale {
            opacity: 1;
            transform: scale(1);
        }
        .menu-item {
            display: flex;
            align-items: center;
            height: 48px;
            padding: 0 10px 0 15px;
            font-size: 12px;
            font-weight: 400;
            .icon-box {
                margin-right: 8px;
                width: 24px;
                height: 24px;
                background-size: 100% 100%;
                &.icon-box-tianmao {
                    background-image: url('~assets/images/comm/tianmao.png');
                }
                &.icon-box-jingdong {
                    background-image: url('~assets/images/comm/jingdong.png');
                }
                &.icon-box-douyin {
                    background-image: url('~assets/images/comm/douyin.png');
                }
            }
            .iconfont {
                font-size: 12px;
                color: #9f9f9f;
                margin-left: 5px;
            }
        }
        //&:after {
        //    content: '';
        //    position: absolute;
        //    top: -3px;
        //    right: 12px;
        //    width: 17px;
        //    height: 4px;
        //    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAICAYAAACccC2SAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6OTg5REFFRjI2N0JFMTFFQ0IyRjdCRjE1QzVBNzkxQzUiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6OTg5REFFRjM2N0JFMTFFQ0IyRjdCRjE1QzVBNzkxQzUiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo5ODlEQUVGMDY3QkUxMUVDQjJGN0JGMTVDNUE3OTFDNSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo5ODlEQUVGMTY3QkUxMUVDQjJGN0JGMTVDNUE3OTFDNSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pt6uae4AAACxSURBVHjaYvz//z8DIyMjA6kAqI8fSEUAsTIQPwbiZUBz3pJhDhqDeI1MQJwOxO/+o4JPQJwDxIykOgTsBlIcAlRrDMQn/uMHR4BYkyYOAaoRAuJpQPznP3HgBxA3ADE7VRwClGOGRsPr/+SBW0DsRpFDgOIuQHzxP3XAeiBWIckhQL4JEO/4T33wE4inALEMNocwQh0iCcS+0OzoAMSk52fiwW8g3gzFu4H4KUgQIMAAYb/FGzR1IHcAAAAASUVORK5CYII=');
        //    background-size: 100% 100%;
        //}
    }
}
</style>
