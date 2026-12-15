<template>
    <new-banner v-if="section.children" :panel="section" :list="section.children" />
</template>

<script>
import { PAGES_CONFIG } from 'common/api/fetch';
import newBanner from 'common/components/custom-pages/_components/1';

export default {
    name: 'MainBanner',
    components: { newBanner },
    data() {
        return {
            section: {}
        };
    },
    created() {
        this.onInitData('industry-news');
    },
    methods: {
        async onInitData(path) {
            const { sections } = await PAGES_CONFIG({ path, type: 'pages' });
            this.section = sections.find(item => item.type === 0);
        }
    }
};
</script>
