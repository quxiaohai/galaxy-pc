<template>
    <div class="main-china-store">
        <div class="page-width">
            <div class="title title-xl">门店查询</div>
            <div class="store-content flex-column">
                <div class="store-wrap flex-top">
                    <dropdown class="select-box" v-model="visible">
                        <div class="name flex-center">
                            {{ list[current].label }}
                            <i class="icon-arrow-down iconfont"></i>
                        </div>
                        <ul class="select-list scroll-bar scrolling" slot="overlay">
                            <li class="item flex-left" @click="onSelectCity(index)" v-for="(item, index) in list"
                                :key="index">
                                {{ item.label }}
                            </li>
                        </ul>
                    </dropdown>
                    <div class="store-info flex-column">
                        <div class="store-title w22">星途创新品牌专卖店</div>
                        <ul class="store-items">
                            <li class="item flex-column" v-for="addr in addressList" :key="addr.id">
                                <div class="name">{{ addr.value }}</div>
                                <div class="text">{{ addr.text }}</div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import dropdown from 'common/components/dropdown';

export default {
    name: 'MainChinaStore',
    components: {
        dropdown
    },
    data() {
        return {
            visible: false,
            current: 0,
            list: [
                {
                    'value': 'Canada',
                    'label': 'Canada',
                    'children': [
                        {
                            'value': 'EZbike Canada',
                            'text': '10 Brodie Drive\nunit 4\nRichmond Hill Ontario L4B 3K8\nCanada',
                            'id': 1
                        },
                        {
                            'value': 'ECOGO Mississauga E-Scooter & E-Bike',
                            'text': '1825 Dundas Street East\n4\nMississauga Ontario L4X 2X1\nCanada',
                            'id': 2
                        },
                        {
                            'value': 'EZ Wheel (Canada)',
                            'text': '5219 Decarie Blvd\nMontréal Quebec H3W 3C2\nCanada',
                            'id': 3
                        },
                        {
                            'value': 'WOW Electric Rides',
                            'text': '8180 11 St Se\nCalgary Alberta T2H 3B5\nCanada',
                            'id': 4
                        },
                        {
                            'value': 'Alter Ego Electric Bikes',
                            'text': '44335 Yale Road unit b1\nunit b1\nChilliwack British Columbia V2R 4H2\nCanada',
                            'id': 5
                        },
                        {
                            'value': 'EBike Edmonton',
                            'text': '9927 76 Ave NW\nEdmonton Alberta T6E 1K8\nCanada',
                            'id': 6
                        }
                    ]
                },
                {
                    'value': 'US-West',
                    'label': 'US-West',
                    'children': [
                        {
                            'value': 'Discount Powersports',
                            'text': '16565 Pismo Way\nFontana CA 92336\nUnited States',
                            'id': 7
                        },
                        {
                            'value': 'ATV Wholesale Outlet',
                            'text': '4551 Auburn Blvd\nSacramento CA 95841\nUnited States',
                            'id': 8
                        },
                        {
                            'value': 'Idaho X Cycle',
                            'text': '3032 E Hubbard Rd\nMeridian Idaho 83642\nUnited States',
                            'id': 9
                        },
                        {
                            'value': 'GreenVolts LLC',
                            'text': '4431 S 257th St\nKent Washington 98032\nUnited States',
                            'id': 10
                        },
                        {
                            'value': 'Emoto Superstore',
                            'text': '920 N 2000 W\nMapleton UT 84664\nUnited States',
                            'id': 11
                        },
                        {
                            'value': 'Atv distributor llc',
                            'text': '7007 E 88th Ave\nCommerce City Colorado 80640\nUnited States',
                            'id': 12
                        }
                    ]
                },
                {
                    'value': 'US-Central',
                    'label': 'US-Central',
                    'children': [
                        {
                            'value': 'Electron-x & Powersports',
                            'text': '6005 Milwee St ste 911\nHouston TX 77092\nUnited States',
                            'id': 13
                        },
                        {
                            'value': 'EZ Wheel Dallas',
                            'text': '14231 Inwood Road\nDallas Texas 75244\nUnited States',
                            'id': 14
                        },
                        {
                            'value': 'The Toy Shop & Motolounge',
                            'text': '1728 W Algonquin Rd\nArlington Heights Illinois 60005\nUnited States',
                            'id': 15
                        },
                        {
                            'value': 'Fayetteville E-Bike Company',
                            'text': '3980 W Wedington Dr #18\nFayetteville Arkansas 72704\nUnited States',
                            'id': 16
                        },
                        {
                            'value': 'Fenton Powersports',
                            'text': '1324 W Lark Industrial Dr\nFenton Missouri 63026\nUnited States',
                            'id': 17
                        },
                        {
                            'value': 'Future Throttle LLC',
                            'text': 'Poodirtbike\n7 Waxwing Lane\nFalmouth Maine 04105\nUnited States',
                            'id': 18
                        }
                    ]
                },
                {
                    'value': 'US-East',
                    'label': 'US-East',
                    'children': [
                        {
                            'value': 'Ebike Guys of PA',
                            'text': '135 E Main St\nNew Holland PA 17557 United States',
                            'id': 19
                        },
                        {
                            'value': 'H1 Auto Care',
                            'text': '3601 B St\nPhiladelphia Pennsylvania 19134\nUnited States',
                            'id': 20
                        },
                        {
                            'value': 'Pedego Electric Bikes Lake Norman',
                            'text': '19911 Zion Ave d3\nCornelius NC 28031 United States',
                            'id': 21
                        },
                        {
                            'value': 'It\'s Electric - The eBike Shop',
                            'text': '650College Park Road\nUnit C\nLadson South Carolina 29456\nUnited States',
                            'id': 22
                        },
                        {
                            'value': 'Wireless Pro LLC',
                            'text': '2086 East Osceola Parkway\nBuena Ventura Lakes Florida 34743\nUnited States',
                            'id': 23
                        },
                        {
                            'value': 'Electrified E-Bikes',
                            'text': '1602 Gulf to Bay Boulevard\nClearwater Florida 33755\nUnited States',
                            'id': 24
                        }
                    ]
                }
            ],
            provinceList: [
                { province: '上海市', children: [] },
                { province: '云南省', children: [] },
                { province: '北京市', children: [] },
                { province: '四川省', children: [] },
                { province: '天津市', children: [] },
                { province: '安徽省', children: [] },
                { province: '山西省', children: [] },
                { province: '广东省', children: [] },
                { province: '广西壮族自治区', children: [] },
                { province: '江苏省', children: [] },
                { province: '河南省', children: [] },
                { province: '浙江省', children: [] },
                { province: '湖北省', children: [] },
                { province: '湖南省', children: [] },
                { province: '福建省', children: [] },
                { province: '辽宁省', children: [] },
                { province: '重庆市', children: [] }
            ]

        };
    },
    mounted() {
        // this.visible = true;
    },
    computed: {
        addressList() {
            return this.list[this.current].children;
        }
    },
    methods: {
        onSelectCity(index) {
            this.current = index;
            this.visible = false;
        }
    }
};
</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.select-list, ._ {
    width: 220px;
    border: 1px solid #DDD;
    border-radius: 4px;
    padding: 4px;
    background: #fff;
    color: $gray-simple;
    max-height: 240px;
    overflow-y: auto;

    .item {
        height: 40px;
        padding: 0 6px;
        transition: background-color 0.3s, color 0.3s;
        cursor: pointer;
        font-size: $fs14;

        &:hover, &.selected {
            background-color: rgba($black, 0.05);
            color: $black;
        }
    }
}

.main-china-store {
    padding: 60px 0 80px;
    background: #ececec;

    .title {
        padding-bottom: 28px;
    }

    .store-content {
        background: $white;
        padding: 60px 100px 110px 40px;
        gap: 96px;
    }

    .store-wrap {
        gap: 114px;
        width: 100%;
    }

    .store-title {
        border-bottom: 1px solid $white-light;
        font-size: $fs24;
        line-height: 1.12;
        padding-bottom: 26px;
    }

    .select-box {
        border-radius: 4px;
        border: 1px solid #DDD;
        background: #FFF;
        width: 220px;
        min-width: 220px;
        height: 40px;
        position: relative;
        cursor: pointer;

        .name {
            height: 100%;
            color: $gray-simple;
            font-size: $fs16;
            line-height: 1.2;
        }

        .iconfont {
            font-size: $fs10;
            color: #B4B4B4;
            position: absolute;
            top: 13px;
            right: 18px;
        }
    }

    .store-info {
        width: 100%;
    }

    .store-items {
        flex: 1;
        padding-top: 28px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 38px 80px;

        .item {
            font-size: $fs16;
            color: $gray;
            gap: 14px;

            .name {
                color: $black;
            }
        }
    }
}

@media screen and (max-width: 799px) {
    .select-list {
        width: 590px;
        border-radius: 8px;
        padding: 8px;
        max-height: 480px;

        .item {
            height: 80px;
            padding: 0 12px;
            font-size: $fs28;
        }
    }
    .main-china-store {
        padding: 60px 0 80px;

        .title {
            font-size: $fs48;
            padding-bottom: 24px;
        }

        .store-content {
            padding: 100px 40px;
            gap: 96px;
        }

        .store-wrap {
            gap: 56px;
            flex-direction: column;
        }

        .store-title {
            border-bottom-width: 2px;
            font-size: $fs36;
            padding-bottom: 38px;
        }

        .select-box {
            border-radius: 8px;
            border-width: 2px;
            width: 100%;
            min-width: 100%;
            height: 80px;

            .name {
                font-size: $fs32;
            }

            .iconfont {
                font-size: $fs20;
                top: 25px;
                right: 38px;
            }
        }

        .store-items {
            padding-top: 28px;
            display: flex;
            flex-direction: column;
            gap: 64px 0;

            .item {
                font-size: $fs24;
                gap: 15px;
            }
        }
    }
}
</style>
