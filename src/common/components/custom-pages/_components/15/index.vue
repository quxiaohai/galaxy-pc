<template>
    <div :style="boxStyle" class="template-15-box">
        <div class="page-width">
            <div class="title-wrap flex-left">
                <div class="title title-xl">{{ panel.title }}</div>
            </div>
            <div class="media-items">
                <div class="media-item flex-center" v-for="item in list" :key="item.id">
                    <lazy-image :src="item.icon" />
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'template-15',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        panel: {
            type: Object,
            default() {
                return {};
            }
        }
    },
    data() {
        return {};
    },
    computed: {
        boxStyle() {
            return {
                backgroundColor: this.panel.backgroundColor
            };
        }
    },
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';
.template-15-box {
    padding: 70px 0;

    .media-items {
        align-items: stretch;
        gap: 25px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        margin-top: 32px;

        .media-item {
            height: 300px;
            max-width: 410px;
            background: $gray-light;

            .image {
                width: auto;
                height: auto;
                object-fit: contain;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .template-15-box {
        padding: 92px 0;

        .media-items {
            gap: 20px;
            grid-template-columns: repeat(2, 1fr);
            margin-top: 32px;

            .media-item {
                height: 220px;
                max-width: 325px;

                .image {
                    max-width: 160px;
                    max-height: 86px;
                }
            }
        }
    }
}
</style>
