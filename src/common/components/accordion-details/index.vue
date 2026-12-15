<template>
    <div class="accordion-details" :class="{active: active}">
        <div ref="summary" @click="onToggle" class="flex-between summary-content">
            <slot name="title"></slot>
        </div>
        <div ref="content" class="details-content" :style="style">
            <slot />
        </div>
    </div>
</template>
<script>

export default {
    name: 'AccordionDetails',
    props: {
        open: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {
            active: false,
            style: {
                height: this.open ? 'auto' : '0px'
            }
        };
    },
    mounted() {
        if (this.open) {
            this.onToggle();
        }
    },
    methods: {
        onToggle() {
            this.active = !this.active;
            this.style = {
                height: this.active ? this.$refs.content.scrollHeight + 'px' : '0px'
            };
        }
    }
};
</script>
