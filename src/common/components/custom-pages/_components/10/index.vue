<template>
    <div
        v-if="timeInfo"
        :style="boxStyle"
        :class="{ fixed: baseInfo.fixed === 1, offset: !!panel.pid }"
        class="phone-template-10 flex-center"
    >
        <div class="name" :style="textStyle">{{ timeInfo.text }}：</div>
        <count-down class="timer flex-left" @end="handleTimerEnd" :time="timeInfo.timestamp">
            <template v-slot="data">
                <div class="days flex-center" v-if="data.date.days > 0">
                    <div :style="numStyle" class="day oswald-medium flex-center">
                        {{ data.date.days }}
                    </div>
                    <span class="sub" :style="textStyle">天</span>
                </div>
                <div :style="numStyle" class="hours oswald-medium flex-center">{{ formatPow(data.date.hours) }}</div>
                <div :style="textStyle" class="dot oswald-medium flex-center">:</div>
                <div :style="numStyle" class="minutes oswald-medium flex-center">
                    {{ formatPow(data.date.minutes) }}
                </div>
                <div :style="textStyle" class="dot oswald-medium flex-center">:</div>
                <div :style="numStyle" class="seconds oswald-medium flex-center">
                    {{ formatPow(data.date.seconds) }}
                </div>
            </template>
        </count-down>
    </div>
</template>

<script>
import countDown from 'common/components/count-down';
import calendar from 'lib/util/calendar';
import { isString } from 'lib/util/dataType';

export default {
    name: 'template-10',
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
        },
        now: String
    },
    components: {
        countDown
    },
    computed: {
        baseInfo() {
            return this.list?.[0] || {};
        },
        timeInfo() {
            const obj = this.baseInfo;
            const now = !!this.now ? calendar.now(this.now) : Date.now();
            const start = calendar.now(obj.showStartTime);
            const end = calendar.now(obj.showEndTime);
            if (now >= end) {
                return null;
            }

            if (now < start) {
                return {
                    timestamp: start - now,
                    text: obj.startText
                };
            }

            const str = calendar.format(now, 'yyyy-MM-dd');
            if (obj.activityPeriod === 0) {
                // 不重复
                return {
                    timestamp: end - now,
                    text: obj.endText
                };
            } else if (obj.activityPeriod === 1) {
                // 每天重复
                const timeStart = calendar.now(`${str} ${obj.startShowPeriod}`);
                const timeEnd = Math.min(end, calendar.now(`${str} ${obj.endShowPeriod}`));
                const nextStart = timeStart + 24 * 3600 * 1000;
                if (now < timeStart) {
                    return {
                        timestamp: timeStart - now,
                        text: obj.startText
                    };
                } else if (now >= timeStart && now < timeEnd) {
                    return {
                        timestamp: timeEnd - now,
                        text: obj.endText
                    };
                } else if (now >= timeEnd && nextStart < end) {
                    return {
                        timestamp: nextStart - now,
                        text: obj.startText
                    };
                }
            } else if (obj.activityPeriod === 2) {
                // 每周重复
                let week = calendar.parse(now).getDay();
                let repeatDay = isString(obj.repeatDay)
                    ? obj.repeatDay
                          .split(',')
                          .filter((r) => !isNaN(r))
                          .map((r) => parseInt(r))
                    : obj.repeatDay;
                repeatDay = repeatDay
                    .map((v) => {
                        if (v === 1) {
                            return 7;
                        }
                        return v - 1;
                    })
                    .sort();
                // 把周日改为7
                if (week === 0) {
                    week = 7;
                }

                const dates = repeatDay.map((day) => {
                    return {
                        start: calendar.getOffsetDate(`${str} ${obj.startShowPeriod}`, day - week).getTime(),
                        end: Math.min(end, calendar.getOffsetDate(`${str} ${obj.endShowPeriod}`, day - week).getTime())
                    };
                });
                const nextWeekDay = calendar
                    .getOffsetDate(`${str} ${obj.startShowPeriod}`, 7 - week + repeatDay[0])
                    .getTime();
                const index = repeatDay.indexOf(week);
                const len = repeatDay.length;
                if (index === -1) {
                    // 不在范围内，距开始
                    if (week > repeatDay[len - 1] && nextWeekDay < end) {
                        return {
                            timestamp: nextWeekDay - now,
                            text: obj.startText
                        };
                    }

                    for (let i = 0; i < len; i++) {
                        if (week < repeatDay[i] && dates[i].start < end) {
                            return {
                                timestamp: dates[i].start - now,
                                text: obj.startText
                            };
                        }
                    }
                } else {
                    // 在周范围内，（展示时间段内）距结束，（展示时间段外）距开始
                    const date = dates[index];
                    const next = dates[index + 1]?.start || nextWeekDay;
                    if (now < date.start && date.start < end) {
                        // 距离开始
                        return {
                            timestamp: date.start - now,
                            text: obj.startText
                        };
                    } else if (now >= date.start && now < date.end) {
                        // 距结束
                        return {
                            timestamp: date.end - now,
                            text: obj.endText
                        };
                    } else if (now >= date.end && now < next && next < end) {
                        // 距开始
                        return {
                            timestamp: next - now,
                            text: obj.startText
                        };
                    }
                }
            } else if (obj.activityPeriod === 3) {
                // 每月重复
                const date = calendar.parse(now);
                const currentDay = date.getDate();
                let repeatDay = isString(obj.repeatDay)
                    ? obj.repeatDay
                          .split(',')
                          .filter((r) => !isNaN(r))
                          .map((r) => parseInt(r))
                    : obj.repeatDay;
                const max = calendar.getMonthDay(date);
                repeatDay = repeatDay.filter((v) => v <= max).sort(); // 过滤无效数据

                const dates = repeatDay.map((day) => {
                    return {
                        start: calendar.getOffsetDate(`${str} ${obj.startShowPeriod}`, day - currentDay).getTime(),
                        end: Math.min(end, calendar.getOffsetDate(`${str} ${obj.endShowPeriod}`, day - currentDay).getTime())
                    };
                });
                const nextDay = calendar
                    .getOffsetDate(`${str} ${obj.startShowPeriod}`, max - currentDay + repeatDay[0])
                    .getTime();
                const index = repeatDay.indexOf(currentDay);
                const len = repeatDay.length;
                if (index === -1) {
                    // 不在范围内，距开始
                    if (currentDay > repeatDay[len - 1] && nextDay < end) {
                        return {
                            timestamp: nextDay - now,
                            text: obj.startText
                        };
                    }

                    for (let i = 0; i < len; i++) {
                        if (currentDay < repeatDay[i] && dates[i].start < end) {
                            return {
                                timestamp: dates[i].start - now,
                                text: obj.startText
                            };
                        }
                    }
                } else {
                    // 在月范围内，（展示时间段内）距结束，（展示时间段外）距开始
                    const date = dates[index];
                    const next = dates[index + 1]?.start || nextDay;
                    if (now < date.start && date.start < end) {
                        // 距离开始
                        return {
                            timestamp: date.start - now,
                            text: obj.startText
                        };
                    } else if (now >= date.start && now < date.end) {
                        // 距结束
                        return {
                            timestamp: date.end - now,
                            text: obj.endText
                        };
                    } else if (now >= date.end && now < next && next < end) {
                        // 距开始
                        return {
                            timestamp: next - now,
                            text: obj.startText
                        };
                    }
                }
            }

            return null;
        },
        boxStyle() {
            const { r, g, b } = this.baseInfo.backgroundColorRgb || {};
            if (this.baseInfo.backGradient) {
                return {
                    backgroundColor: 'transparent',
                    '--gradient': `rgba(${r}, ${g}, ${b}, 0), rgba(${r}, ${g}, ${b}, 0.2), rgba(${r}, ${g}, ${b}, 0)`
                };
            }
            return {
                backgroundColor: this.baseInfo.backgroundColor
            };
        },
        textStyle() {
            return {
                color: this.baseInfo.textColor
            };
        },
        numStyle() {
            return {
                color: this.baseInfo.numColor,
                backgroundColor: this.baseInfo.numBgColor
            };
        },
        gradientStyle() {
            return {};
        }
    },
    methods: {
        formatPow(v) {
            if (v < 10) {
                return `0${v}`;
            }
            return v;
        },
        // 倒计时结束,刷新页面
        handleTimerEnd() {
            this.$event.emit(EVENTS.REFRESH_PAGE);
        }
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static';

$gradient-horizontal-color: var(--gradient);

.phone-template-10 {
    width: 100%;
    height: 60px;
    background-color: $black;
    backdrop-filter: blur(10px);
    color: $white;
    box-sizing: border-box;
    position: relative;

    &:before {
        width: 100%;
        height: 60px;
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        @include gradient-horizontal(var(--gradient));
    }

    &:after {
        width: 100%;
        @include gradient-horizontal(transparent, transparent);
    }

    &.fixed {
        position: sticky;
        left: 0;
        top: var(--tool-bar);
        z-index: 2;

        &.offset {
            top: calc(84px + var(--tool-bar));
        }
    }

    .name {
        font-weight: 600;
        font-size: $fs24;
        color: $white;
        line-height: 30px;
        padding-right: 4px;
    }

    .timer {
        height: 32px;
        z-index: 1;
    }

    .day,
    .hours,
    .minutes,
    .seconds {
        font-size: $fs20;
        font-weight: 500;
        width: 32px;
        height: 32px;
        border-radius: 4px;
        background-color: $white;
        color: $black;
    }

    .days {
        .sub {
            font-size: $fs20;
            font-weight: 400;
            padding: 0 8px;
        }
    }

    .dot {
        width: 28px;
        font-size: $fs28;
        font-weight: 500;
        transform: translateY(-4px);
    }
}
</style>
