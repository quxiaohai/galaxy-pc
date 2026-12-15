<template>
    <a v-if="path && path.startsWith('http')" :href="path" target="_blank">
        <slot />
    </a>
    <router-link v-else-if="path" :to="path">
        <slot />
    </router-link>
    <a v-else href="javascript:">
        <slot />
    </a>
</template>

<script>
export default {
    name: 'nav-link',
    props: {
        path: String
    }
};
</script>

<style scoped>

</style>
