<template>
    <div :style="boxStyle" class="phone-template-4">
        <div
            v-if="textInfo && textInfo.title"
            :style="titleStyle"
            class="title">{{ textInfo.title }}
        </div>
        <div
            v-if="textInfo && textInfo.content"
            :style="contentStyle"
            class="content">{{ textInfo.content }}
        </div>
    </div>
</template>

<script>
import mediaShow from 'common/components/media-show';
import loading from 'common/components/loading';

export default {
    name: 'template-4',
    components: { mediaShow, loading },
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        }
    },
    computed: {
        textInfo() {
            return this.list?.[0];
        },
        showLoad() {
            return !this.textInfo?.title && !this.textInfo?.content;
        },
        titleStyle() {
            if (this.textInfo) {
                const obj = this.textInfo.titleStyle;
                return {
                    fontSize: `${obj.size}px`,
                    textAlign: obj.align,
                    color: obj.color,
                    fontWeight: obj.weight
                };
            }
            return null;
        },
        contentStyle() {
            if (this.textInfo) {
                const obj = this.textInfo.contentStyle;
                return {
                    fontSize: `${obj.size}px`,
                    textAlign: obj.align,
                    color: obj.color,
                    fontWeight: obj.weight
                };
            }
            return null;
        },
        boxStyle() {
            if (this.textInfo) {
                return {
                    paddingLeft: `${this.$viewport.px2px(this.textInfo.padding || 24)}px`,
                    paddingRight: `${this.$viewport.px2px(this.textInfo.padding || 24)}px`,
                    backgroundColor: this.textInfo.backgroundColor
                };
            }
            return null;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-4 {
    min-height: 60px;
    padding: 24px;
    box-sizing: border-box;

    .title {
        line-height: 2;
        word-break: break-word;
    }

    .content {
        padding-top: 24px;
        line-height: 1.5;
        word-break: break-word;
    }
}
</style>
