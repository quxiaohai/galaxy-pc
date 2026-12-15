<template>
    <div v-if="!url">
        <slot />
    </div>
    <a :href="url" target="_blank" v-else-if="url && url.startsWith('http')">
        <slot />
    </a>
    <router-link v-else :to="url">
        <slot />
    </router-link>
</template>

<script>
export default {
    name: 'page-link',
    props: {
        url: String
    }
};
</script>
