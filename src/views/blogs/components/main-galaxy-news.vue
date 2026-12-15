<template>
    <div class="main-galaxy-news">
        <div class="page-width" v-if="articleInfo">
            <div class="title-wrap flex-between">
                <div class="title title-xl">新闻动态</div>
            </div>
            <div class="news-card flex-top">
                <div class="cover flex-center">
                    <lazy-image :src="articleInfo.main_image" />
                </div>
                <div class="content-info flex-column">
                    <div class="name">{{articleInfo.title}}</div>
                    <div class="desc">
                        {{articleInfo.description}}
                    </div>
                    <m-button type="plain-dark" size="small" href="/blogs/galaxy-v1" icon="arrow-right">查看详情
                    </m-button>
                    <router-link class="button flex-left mobile-done:flex" to="/blogs/galaxy-v1">
                        查看详情<i class="iconfont icon-arrow-right"></i>
                    </router-link>
                    <div class="date flex-left">
                        <i class="iconfont icon-date"></i>{{ getDate(articleInfo.updateAt) }}
                    </div>
                </div>
            </div>
            <div class="news-items">
                <div class="news-item" v-for="article in articleList.slice(1)" :key="article.id">
                    <div class="cover flex-center">
                        <lazy-image :src="article.main_image" />
                    </div>
                    <div class="content-info flex-column">
                        <div class="name">{{ article.title }}</div>
                        <div class="desc">
                            {{ article.description }}
                        </div>
                        <router-link class="button flex-left" to="/blogs/galaxy-v1">
                            查看详情<i class="iconfont icon-arrow-right"></i>
                        </router-link>
                        <div class="date flex-left">
                            <i class="iconfont icon-date"></i>{{ getDate(article.updateAt) }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import mButton from 'common/components/m-button';
import calendar from 'lib/util/calendar';

export default {
    name: 'MainGalaxyNews',
    components: {
        mButton
    },
    data() {
        return {
            articleList: []
        };
    },
    computed: {
      articleInfo() {
          return this.articleList[0];
      }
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
                this.$http.get(this.$api.articleList, {
                    params: {
                        category: 1
                    }
                })
            );
            if (err) {
                return false;
            }
            this.articleList = res.data.records;
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-galaxy-news {
    padding: 74px 0 80px;
    background-color: $white;

    .title-wrap {
        padding-bottom: 26px;
    }

    .news-items {
        align-items: stretch;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 50px 25px;
    }

    .control-box {
        gap: 25px;
    }

    .news-item, .news-card {
        max-width: 410px;
        height: 100%;
        background: $gray-light;
        cursor: pointer;

        .cover {
            height: 260px;
            overflow: hidden;

            .image {
                transition: transform 0.5s ease-in-out;
            }

            &:hover {
                .image {
                    transform: scale(1.08);
                }
            }
        }

        .content-info {
            padding: 20px 20px 18px;

            .name {
                font-weight: $fw700;
                font-size: $fs18;
                line-height: 1.2;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                /*! autoprefixer: off */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .desc {
                font-size: $fs14;
                line-height: 1.4;
                word-break: break-word;
                color: #646464;
                margin: 8px 0 14px;
                display: -webkit-box;
                -webkit-line-clamp: 3;
                /*! autoprefixer: off */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            .button {
                font-size: $fs16;
                color: #969696;
                gap: 6px;
                line-height: 1.5;
                transition: color 0.3s;

                &:hover {
                    color: $black;
                }

                .iconfont {
                    font-size: $fs14;
                    transform: translateY(2px);
                }
            }

            .date {
                padding-top: 36px;
                color: #AEAEAE;
                font-size: $fs12;
                line-height: 1.2;
                gap: 4px;

                .iconfont {
                    font-size: $fs14;
                    transform: translateY(1px);
                }
            }
        }
    }

    .news-card {
        max-width: 100%;
        width: 100%;
        height: 460px;
        margin-bottom: 80px;

        .cover {
            width: 56.25%;
            height: 100%;
        }

        .content-info {
            flex: 1;
            padding: 56px 40px 0;
            align-items: flex-start;

            .name {
                font-size: $fs32;
                line-height: 1.5;
                font-weight: $fw700;
            }

            .desc {
                font-size: $fs16;
                line-height: 1.5;
                color: #646464;
                padding-bottom: 42px;
            }

            .date {
                padding-top: 98px;
                font-size: $fs16;
                gap: 8px;

                .iconfont {
                    font-size: $fs16;
                }
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .main-galaxy-news {
        padding: 74px 0 80px;

        .title-wrap {
            padding-bottom: 26px;
        }

        .news-items {
            display: flex;
            flex-direction: column;
            gap: 50px 25px;
        }

        .control-box {
            gap: 25px;
        }

        .news-item, .news-card {
            max-width: 100%;
            height: 100%;
            width: 100%;
            background: $gray-light;
            cursor: pointer;
            flex-direction: column;

            .cover {
                width: 100%;
                height: 360px;
            }

            .content-info {
                padding: 36px 30px 28px;

                .name {
                    font-size: $fs32;
                }

                .desc {
                    font-size: $fs24;
                    line-height: 1.5;
                    padding: 16px 0 24px;
                }

                .m-button {
                    display: none;
                }

                .button {
                    font-size: $fs24;

                    .iconfont {
                        font-size: $fs16;
                        transform: translateY(2px);
                    }
                }

                .date {
                    padding-top: 40px;
                    font-size: $fs20;
                    gap: 7px;

                    .iconfont {
                        font-size: $fs22;
                        transform: translateY(-1px);
                    }
                }
            }
        }
    }
}
</style>
