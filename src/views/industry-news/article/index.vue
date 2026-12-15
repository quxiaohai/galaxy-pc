<template>
    <div class="m-views-article">
        <main-banner />
        <div class="page-width">
            <div class="article-header">
                <div class="title title-xl">{{ articleInfo.title }}</div>
                <div class="flex-between">
                    <div class="author">作者：{{ articleInfo.author }}</div>
                    <div class="date">{{ getDate(articleInfo.date) }}</div>
                </div>
            </div>
            <div style="font-size: 16px;" class="article-content" v-html="articleInfo.content"></div>
        </div>
    </div>
</template>
<script>
import mainBanner from './components/main-banner.vue';
import calendar from 'lib/util/calendar';

export default {
    name: 'MainIndustryDetails',
    components: {
        mainBanner
    },
    data() {
        return {
            articleInfo: {
                content: ''
            }
        };
    },
    created() {
        this.onLoadData();
    },
    methods: {
        getDate(date) {
            return calendar.format(date, 'yyyy年MM月dd日');
        },
        async onLoadData() {
            const [res, err] = await this.$http.awaitTo(
                this.$http.get(this.$api.articleInfo, {
                    params: {
                        id: this.$route.params.id
                    }
                })
            );
            if (err) {
                return false;
            }

            this.articleInfo = res.data;
        }
    }
};
</script>
<style scoped lang="scss">
@import '~common/style/static.scss';
.m-views-article {
    .article-header {
        border-bottom: 1px solid #CCC;
        padding-top: 76px;

        .author {
            padding: 32px 0;
            color: #000000;
            font-size: 18px;
        }

        .date {
            padding: 32px 0;
            color: #969696;
            font-size: 16px;
        }
    }

    .article-content {
        padding: 42px 0;
        width: 100%;
        margin: 0 auto;
        ::v-deep * {
            //font-size: 16px;
            font-family: DreamHanSansCN, sans-serif !important;
            line-height: 1.2;
            //font-weight: 200;
            word-break: break-word;
        }

        ::v-deep *:is(h1,h2, h3,h4,h5,h6) * {
            font-weight: 700;
            font-size: 100%;
        }

        ::v-deep  {
            img, video {
                width: 100% !important;
                height: auto !important;
                object-fit: contain !important;
            }
        }

        ::v-deep strong {
            font-weight: 700;
            * {
                font-weight: 700;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .m-views-article {
        .article-header {
            padding-top: 96px;

            .title {
                font-size: $fs48;
            }

            .author {
                padding: 38px 0;
                font-size: 28px;
            }

            .date {
                padding: 38px 0;
                font-size: 24px;
            }
        }

        .article-content {
            padding: 58px 0;

            ::v-deep {
                p, span {
                    font-size: 30px !important;
                    line-height: 2;
                }
            }
        }
    }
}
</style>
