<template>
    <div class="phone-template-17" :style="boxStyle">
        <div class="page-width">
            <div class="title-wrap flex-column">
                <div class="title title-xl">{{ panel.title }}</div>
                <div class="intro">
                    {{ panel.desc }}
                </div>
            </div>
            <div class="expansion-map">
                <div class="map-wrap flex-center">
                    <template v-if="panel.mbMapImage">
                        <lazy-image :src="panel.mapImage" class="desktop-done" />
                        <lazy-image :src="panel.mbMapImage" class="mobile-done" />
                    </template>
                    <lazy-image :src="panel.mapImage" v-else />
                </div>
                <ul class="num-items" ref="num">
                    <li class="item flex-column" v-for="(item, i) in list" :key="item.id">
                        <div class="num">
                            <span>{{ numList[i] }}</span>{{ item.unit }}<sup v-if="item.sup">{{ item.sup }}</sup>
                        </div>
                        <div class="text">{{ item.desc }}</div>
                        <i class="iconfont" :class="`icon-${item.icon}`"></i>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script>

import inView from 'common/util/in-view';

export default {
    name: 'template-17',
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
    computed: {
        boxStyle() {
            return {
                background: this.panel.backgroundColor
            };
        }
    },
    data() {
        return {
            numList: this.list.map(item => item.num)
        }
    },
    mounted() {
        this.onInit();
    },
    methods: {
        onInit() {
            inView(this.$refs.num, () => {
                const len = this.list.length;
                for (let i = 0; i < len; i++) {
                    this.animateCountUp(i);
                }
            });
        },
        animateCountUp(i) {
            let frame = 0;
            const countTo = this.numList[i];
            const toThousand = num => {
                // num = num + '';
                // if (num === '') {
                //     return num;
                // }
                // if (isNaN(num)) {
                //     return num;
                // }
                // var index = num.indexOf('.');
                // var reg = /(-?\d+)(\d{3})/;
                // if (index === -1) {
                //     while (reg.test(num)) {
                //         num = num.replace(reg, '$1,$2');
                //     }
                // } else {
                //     var intPart = num.substring(0, index);
                //     var pointPart = num.substring(index + 1, num.length);
                //     while (reg.test(intPart)) {
                //         intPart = intPart.replace(reg, '$1,$2');
                //     }
                //     num = intPart + '.' + pointPart;
                // }
                return num;
            };
            const easeOutQuad = t => t * (2 - t);
            const animationDuration = 2000;
            const frameDuration = 1000 / 60;
            const totalFrames = Math.round(animationDuration / frameDuration);
            const counter = setInterval(() => {
                frame++;
                const progress = easeOutQuad(frame / totalFrames);
                const currentCount = Math.round(countTo * progress);
                if (this.numList[i] !== currentCount) {
                    this.$set(this.numList, i, toThousand(currentCount));
                }
                if (frame === totalFrames) {
                    clearInterval(counter);
                }
            }, frameDuration);
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

.phone-template-17 {
    padding: 58px 0 60px;
    background: $gray-light;

    .intro {
        font-size: 16px;
        line-height: 1.5;
        color: $black;
        opacity: 0.7;
        padding-top: 15px;
    }

    .map-wrap {
        aspect-ratio: 1280 / 673;

        .image {
            object-fit: contain;
        }
    }

    .expansion-map {
        padding-top: 60px;
    }

    .num-items {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 20px;
        margin-top: -188px;

        .item {
            gap: 16px;
            height: 240px;
            background: $white;
            padding: 0 30px;
            justify-content: center;
            align-items: center;
        }

        .num {
            font-size: 48px;
            font-weight: $fw700;
            line-height: 1;
            color: $black;

            span {
                font-weight: inherit;
            }

            sup {
                font-size: $fs28;
                font-weight: $fw900;
            }
        }

        .text {
            color: $black;
            font-size: $fs24;
            line-height: 1.2;
        }

        .iconfont {
            margin-top: 10px;
            font-size: $fs48;
            color: $black;
        }
    }
}

@media screen and (max-width: 799px) {
    .phone-template-17 {
        padding: 68px 0 60px;
        .page-width {
            padding: 0;
        }

        .title-wrap {
            padding: 0 40px;
        }

        .intro {
            font-size: $fs24;
            line-height: 1.333;
            padding-top: 18px;
        }

        .map-wrap {
            aspect-ratio: 750 / 473;
        }

        .expansion-map {
            padding-top: 0;
        }

        .num-items {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-top: -46px;
            padding: 0 40px;

            .item {
                gap: 16px;
                max-width: 325px;
                height: 240px;
                padding: 12px 40px 0;
            }

            .num {
                font-size: 48px;

                sup {
                    font-size: $fs28;
                }
            }

            .text {
                font-size: $fs24;
            }

            .iconfont {
                margin-top: 10px;
                font-size: $fs48;
            }
        }
    }
}
</style>
