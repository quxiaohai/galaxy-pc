<template>
    <div class="main-galaxy-extent">
        <div class="page-width">
            <div class="title-wrap">
                <div class="title title-xl">研发团队规模</div>
                <div class="intro">
                    公司建立常态化研发体系，持续维持稳定的研发投入与研发团队规模。现有专职研发人员 XX
                    名，核心研发骨干深耕本行业多年，在产品设计、核心技术攻关、工艺优化等方面积累丰富实战经验。研发团队分为产品组、技术开发组、测试验证组，分工协同，覆盖从前期技术调研、方案论证、原型设计、样品开发到试验检测、技术迭代全研发链路。
                    公司配备配套研发试制、检测试验设备，拥有独立研发办公区域与测试场地，具备自主开展新产品开发、现有产品升级优化的硬件条件。
                </div>
            </div>
            <ul class="num-items" ref="num">
                <li class="item flex-column">
                    <div class="num"><span>{{ num1 }}</span><sup>+</sup></div>
                    <div class="desc">
                        2025年，研发费用为人名币xxxx元<br />
                        占全年收入xx.x%
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num2 }}</span>W<sup>+</sup></div>
                    <div class="desc">
                        近十年累计投入的研发费用<br />
                        超过人民币xx.xx亿元
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num3 }}</span></div>
                    <div class="desc">
                        截至2026年9月9日，研发员工约xx.x名，<br />
                        占总员工数量的xx.x%
                    </div>
                </li>
                <li class="item flex-column">
                    <div class="num"><span>{{ num4 }}</span><sup>+</sup></div>
                    <div class="desc">
                        截至2026年，<br />
                        在全球共持有有效授权专利约xx.x件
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
            num3: 3,
            num4: 1000
        };
    },
    mounted() {
        this.onInit();
    },
    methods: {
        onInit() {
            inView(this.$refs.num, () => {
                for (let i = 1; i <= 4; i++) {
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

.main-galaxy-extent {
    padding: 76px 0 80px;
    background: $white;

    .intro {
        font-size: $fs16;
        line-height: 1.5;
        color: #3C3C3C;
        opacity: 0.7;
        padding-top: 18px;
    }

    .title, .intro {
        text-align: center;
    }

    .num-items {
        padding-top: 55px;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 60px 240px;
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
            color: $gray-simple;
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
