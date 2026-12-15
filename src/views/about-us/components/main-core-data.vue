<template>
    <div class="main-core-data">
        <div class="page-width">
            <div class="title-wrap flex-column">
                <div class="title title-xl">核心数据</div>
                <div class="intro">
                    累计260,000+ 名用户，发布Polaris、X Series、EC Compact、Helio F。Polaris荣获IF奖、红点奖；Galaxy K荣获红点
                    奖；Ranger 3.0 Pro 荣获美国好设计奖。
                </div>
            </div>
            <ul class="num-items" ref="num">
                <li class="item flex-column">
                    <div class="num"><span>{{ num1 }}</span><sup>+</sup></div>
                    <div class="text">
                        全球覆盖国家 / 地区
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num2 }}</span>W<sup>+</sup></div>
                    <div class="text">
                        累计骑行用户
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num3 }}</span>亿</div>
                    <div class="text">
                        2025营收规模
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num4 }}</span>%</div>
                    <div class="text">
                        全球市场地位
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num5 }}</span></div>
                    <div class="text">
                        三大品牌产品矩阵
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num6 }}</span><sup>+</sup></div>
                    <div class="text">
                        全球服务网点
                    </div>
                    <div class="desc">
                        累计260,000+ 名用户，发布Polaris、X Series、<br />
                        红点奖；Galaxy K荣获红点奖。
                    </div>
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import inView from 'common/util/in-view';

export default {
    name: 'MainGlobalNetwork',
    components: {},
    data() {
        return {
            num1: 170,
            num2: 200,
            num3: 20,
            num4: 15,
            num5: 3,
            num6: 1000
        };
    },
    mounted() {
        this.onInit();
    },
    methods: {
        onInit() {
            inView(this.$refs.num, () => {
                for (let i = 1; i <= 6; i++) {
                    this.animateCountUp(i);
                }
            });
        },
        animateCountUp(i) {
            let frame = 0;
            const countTo = this[`num${i}`];
            const easeOutQuad = t => t * (2 - t);
            const animationDuration = 2000;
            const frameDuration = 1000 / 60;
            const totalFrames = Math.round(animationDuration / frameDuration);
            const counter = setInterval(() => {
                frame++;
                const progress = easeOutQuad(frame / totalFrames);
                const currentCount = Math.round(countTo * progress);
                if (this[`num${i}`] !== currentCount) {
                    this[`num${i}`] = currentCount;
                }
                if (frame === totalFrames) {
                    clearInterval(counter);
                }
            }, frameDuration);
        }
    }
};
</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.main-core-data {
    padding: 76px 0 80px;
    background: $white;

    .intro {
        font-size: 16px;
        line-height: 1.5;
        color: $black;
        opacity: 0.7;
        padding-top: 15px;
    }

    .title, .intro {
        text-align: center;
    }

    .num-items {
        padding-top: 76px;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 80px;
        align-items: stretch;

        .item {
            padding: 0 30px;
            text-align: center;
        }

        .num {
            font-size: $fs48;
            font-weight: $fw700;
            line-height: 1;
            color: $black;

            sup {
                font-size: $fs28;
                font-weight: $fw900;
            }
        }

        .text {
            padding-top: 24px;
            color: $black;
            font-size: $fs24;
            line-height: 1.2;
        }

        .desc {
            padding-top: 20px;
            color: rgba($gray-simple, 0.7);
            line-height: 1.5;
            font-size: $fs16;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-core-data {
        padding: 88px 0 100px;

        .intro {
            font-size: $fs24;
            padding: 22px 0 64px;
        }

        .title, .intro {
            text-align: left;
        }

        .num-items {
            padding-top: 0;
            grid-template-columns: repeat(2, 1fr);
            gap: 80px 0;
            align-items: stretch;
            position: relative;

            &:before {
                content: '';
                height: 100%;
                width: 2px;
                background: $white-light;
                left: 50%;
                margin-left: -1px;
                position: absolute;
                top: 0;
            }

            .item {
                padding: 0;
                position: relative;

                &:nth-child(1), &:nth-child(2) {
                    &:before {
                        display: none;
                    }
                }

                &:nth-child(n) {
                    padding-right: 20px;
                }

                &:nth-child(2n) {
                    padding-left: 20px;
                }

                &:before {
                    content: '';
                    width: 100%;
                    height: 2px;
                    background: $white-light;
                    position: absolute;
                    left: 0;
                    top: -39px;

                }
            }

            .num {
                font-size: $fs48;
                line-height: 1.25;

                sup {
                    font-size: $fs28;
                }
            }

            .text {
                padding-top: 22px;
                font-size: $fs30;
            }

            .desc {
                padding-top: 20px;
                line-height: 1.4;
                font-size: $fs20;
            }
        }
    }
}
</style>
