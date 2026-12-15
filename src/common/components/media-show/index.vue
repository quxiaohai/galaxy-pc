<template>
    <video-media
        :src="url"
        :poster="poster"
        :loop="loop"
        :muted="muted"
        :preload="preload"
        :show-play-icon="showPlayIcon"
        :autoplay="autoplay"
        :control="control"
        :active="active"
        v-if="fileType === 'video'" />
    <lazy-image v-else :src="url" />
</template>
<script>
import videoMedia from 'common/components/video-media/index.vue';
import base64 from 'lib/str/base64';

export default {
    name: 'media-show',
    components: { videoMedia },
    props: {
        url: {
            type: String,
            required: true,
            default: ''
        },
        autoplay: {
            type: Boolean,
            default: true
        },
        loop: {
            type: Boolean,
            default: false
        },
        muted: {
            type: Boolean,
            default: true
        },
        preload: {
            type: Boolean,
            default: true
        },
        showPlayIcon: {
            type: Boolean,
            default: false
        },
        control: {
            type: Boolean,
            default: true
        },
        active: {
            type: Boolean,
            default: false
        }
    },
    data() {
        return {};
    },
    computed: {
        fileType() {
            const regImage = /(.png|.jpg|.jpeg|.dng|.gif|.webp|.jfif|.svg)/;
            const regVideo = /(.mp4|.avi|.3gp|.mov|.m4v|.m3u8|.flv|.webm)/;
            const url = (this.url?.toLocaleLowerCase() || '').split('?')[0];
            if (regImage.test(url)) {
                return 'image';
            } else if (regVideo.test(url)) {
                return 'video';
            }
            return 'other';
        },
        poster() {
            if (this.fileType === 'video') {
                const sign = 'thumbnailUrl=';
                const key = this.url.indexOf(sign);
                if (key > -1) {
                    const array = this.url.split(sign);
                    let value = array[1];
                    let other = value.indexOf('&');
                    if (other > -1) value = value.slice(0, other);
                    return base64.decode(value);
                }
                return null;
            }
            return null;
        }
    }
};
</script>
