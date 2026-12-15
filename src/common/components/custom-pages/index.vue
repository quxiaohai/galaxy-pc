<template>
    <loading class="m-views-pages" :visible="!sections">
        <default-full v-if="status === 0" center />
        <template v-else>
            <template v-for="item in sections">
                <component
                    v-if="!item.pid"
                    :list="item.children"
                    :panel="item"
                    :key="item.id"
                    :is="`template${item.type + 1}`"
                >
                    <template slot="tab" slot-scope="data">
                        <template v-for="(list, i) in data.list">
                            <div v-if="list" :key="i" v-show="data.current === i">
                                <template v-for="item in list">
                                    <component
                                        :list="item.children"
                                        :panel="item"
                                        :key="item.id"
                                        :is="`template${item.type + 1}`"
                                    />
                                </template>
                            </div>
                        </template>
                    </template>
                </component>
            </template>
        </template>
    </loading>
</template>

<script>
import loading from 'common/components/loading';
import template1 from './_components/1';
import template2 from './_components/2';
import template3 from './_components/3';
import template4 from './_components/4';
import template5 from './_components/5';
import template6 from './_components/6';
import template7 from './_components/7';
import template8 from './_components/8';
import template9 from './_components/9';
import template10 from './_components/10';
import template11 from './_components/11';
import template12 from './_components/12';
import template13 from './_components/13';
import template14 from './_components/14';
import template15 from './_components/15';
import template16 from './_components/16';
import template17 from './_components/17';
import template18 from './_components/18';
import template19 from './_components/19';
import template20 from './_components/20';
import template21 from './_components/21';
import template22 from './_components/22';
import template23 from './_components/23';
import template24 from './_components/24';
import template25 from './_components/25';
import template26 from './_components/26';
import template27 from './_components/27';
import template28 from './_components/28';
import template29 from './_components/29';
import { PAGES_CONFIG } from 'common/api/fetch';
import storage from 'lib/util/storage';

export default {
    name: 'CustomPages',
    props: {
        type: {
            type: String,
            required: true,
            default: 'index'// index, pages, yozma, jasion, heybike
        }
    },
    components: {
        loading,
        template1,
        template2,
        template3,
        template4,
        template5,
        template6,
        template7,
        template8,
        template9,
        template10,
        template11,
        template12,
        template13,
        template14,
        template15,
        template16,
        template17,
        template18,
        template19,
        template20,
        template21,
        template22,
        template23,
        template24,
        template25,
        template26,
        template27,
        template28,
        template29
    },
    provide() {
        return {
            pages: this
        };
    },
    data() {
        return {
            sections: [],
            title: '',
            description: '',
            status: 1
        };
    },
    computed: {},
    mounted() {
        this.$broadcast_.on('beforeRouteUpdate', async ({ to, from }) => {
            if (from && to.params.key !== from.params.key) {
                // 更新数据
                await this.onInitData(to.params.key);
            }
        });
        this.onInitData(this.$route.params.key);
    },
    methods: {
        async onInitData(path) {
            const { sections, title, status, description } = await PAGES_CONFIG({ path, type: this.type });
            this.sections = sections.filter(item => !item.disabled);
            this.title = title;
            this.description = description;
            this.status = status;
        }
    }
};
</script>
<style lang="scss" scoped>
.m-views-pages {
    &.bottom {
        padding-bottom: calc(176px + env(safe-area-inset-bottom));
    }
}
</style>
