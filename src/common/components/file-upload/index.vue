<!--
 * @Author: narwal-lrx ruixuan.liang@narwal.com
 * @Date: 2023-03-22 17:30:50
 * @LastEditors: narwal-lrx ruixuan.liang@narwal.com
 * @LastEditTime: 2023-04-06 18:11:55
 * @FilePath: \narwal-pc\src\common\components\file-upload\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
    <div class="nl-upload" :class="{ mobile: $isMobile }">
        <template v-if="canPreview">
            <template v-if="multiple">
                <div
                    v-for="(item, index) in previewList"
                    :key="index"
                    class="nl-upload-box img"
                >
                    <span class="delete" @click="deleteIndex(index)" />
                    <img
                        v-if="cacheMap[item].fileType === 1"
                        class="img-cover"
                        :src="item"
                        @click="showPreviewHandler(item, 1)"
                        alt=""
                    />
                    <template v-if="cacheMap[item].fileType === 2">
                        <img
                            class="img-cover video"
                            src="~assets/images/comm/video-placeholder.png"
                            @click="showPreviewHandler(item, 2)"
                            alt=""
                        />
                    </template>
                </div>
            </template>
            <template v-else>
                <div class="nl-upload-box img">
                    <span class="delete" @click="deleteSingle" />
                    <img
                        v-if="fileType === 1"
                        class="img-cover"
                        :src="previewList"
                        @click="showPreviewHandler(previewList, fileType)"
                        alt=""
                    />
                    <template v-if="fileType === 2">
                        <img
                            class="img-cover video"
                            src="~assets/images/comm/video-placeholder.png"
                            @click="showPreviewHandler(previewList, fileType)"
                            alt=""
                        />
                    </template>
                </div>
            </template>
        </template>
        <div v-if="showAddButton" class="nl-upload-box add">
            <div
                class="add-box"
                :style="{
                    '--widthPercent': progressPercent + '%',
                    '--barColor': !progressPercent ? 'white' : '#683DF5'
                }"
            >
                <span
                    class="iconfont icon-img place-color"
                    v-if="type === 'both'"
                />
                <span class="iconfont icon-add place-color" v-else />
                <span class="ta-c fz-24 place-color tip-text">
                    {{
                        multiple && limit > 1 && value && value.length
                            ? `可再添加${limit - value.length}张`
                            : text
                    }}
                </span>
            </div>
            <div v-show="loading" class="loading-box">
                <div class="iconfont icon-loading place-color" />
                <span class="delete" @click="remove" />
            </div>
            <input
                v-if="!loading"
                class="file-box"
                type="file"
                ref="input"
                :name="name"
                @change="handleChange"
                :multiple="multiple"
                :accept="accept"
            />
        </div>
    </div>
</template>
<script>
import { isFunction, isNumber } from 'lib/util/dataType';
import { checkType } from 'common/util/utils';
import upload from './upload';
import { getUploadPrivate } from 'common/util/upload-private';
import base64 from 'lib/str/base64';
import { md5Count } from 'lib/util/file-md5.js';
import { md5 } from 'common/util/md5';
/// 可用的图片类型
const imgReg = /(\.png|\.jpg|\.jpeg|\.dng|\.gif|\.webp)$/;
/// 可用的视频类型，quicktime可以当作mp4使用
const videoReg = /(\.quicktime|\.mp4|\.mov|\.webm|\.ogg|\.3gp)$/;

export default {
    name: 'file-upload',
    props: {
        // 支持文件上传类型
        accept: {
            type: String,
            default: 'image/*'
        },
        /// 绑定的值
        value: {
            type: [String, Array, Number]
        },
        /// 是否可多选
        multiple: {
            type: Boolean,
            default: false
        },
        /// 上传的文本
        text: String,
        /// name
        name: {
            type: String,
            default: 'file'
        },
        /// 类型
        type: {
            type: String,
            default: 'img',
            validator(type) {
                let typeList = ['both', 'video', 'img'];
                return typeList.indexOf(type) > -1;
            }
        },
        /// 限制条件
        limit: {
            type: Number,
            default: 1
        },
        /// 额外的参数
        formData: Object,
        /// 上传地址
        uploadUrl: Object
    },
    data() {
        return {
            progressPercent: 0,
            fileType: 0, //1:图片；2:视频
            loading: false,
            cacheMap: {},
            reqCancels: []
        };
    },
    computed: {
        /// 当前预览图
        previewList() {
            return this.value;
        },
        /// 是否可以预览
        canPreview() {
            return this.multiple ? !!this.value?.length : !!this.value;
        },
        /// 是否显示添加按钮
        showAddButton() {
            return this.multiple
                ? (this.value?.length || 0) < this.limit
                : !this.value;
        }
    },
    methods: {
        remove() {
            console.log('this.reqCancels', this.reqCancels);
            this.reqCancels.forEach(req => {
                if (req.readyState === 1) {
                    req.abort();
                }
            });
            this.toResetStatus();
        },
        /// 校验图片
        testImg(url) {
            return !!checkType(url, imgReg);
        },
        /// 校验视频
        testVideo(url) {
            return !!checkType(url, videoReg);
        },
        toResetStatus() {
            this.loading = false;
            this.progressPercent = 0;
        },
        /// h5的添加操作
        handleChange(e) {
            const files = e.target?.files;
            if (files) {
                let postFiles = Array.prototype.slice.call(files);
                if (postFiles.length + this.value.length > this.limit) {
                    this.$layer.toast(`文件最多上传${this.limit}个`);
                    return;
                }
                this.loading = true;
                postFiles.forEach(rawFile => {
                    this.checkFileH5(
                        rawFile,
                        (file, uploadUrl, params = {}) => {
                            const fileType = params.type || 1;
                            const options = {
                                file: file,
                                data: { ...this.formData, ...params },
                                filename: this.name,
                                action: uploadUrl.proxy + uploadUrl.url,
                                headers: getUploadPrivate(uploadUrl.url),
                                onProgress: e => {
                                    this.loading = true;
                                    this.progressPercent =
                                        e.percent > 95
                                            ? 95
                                            : e.percent > this.progressPercent
                                            ? e.percent
                                            : this.progressPercent;
                                },
                                onSuccess: res => {
                                    let { data } = res;
                                    if (!res.success) {
                                        this.$nextTick(() => {
                                            this.deleteIndex(
                                                this.value?.length
                                            );
                                        });
                                        this.$layer.toast(res?.message);
                                    }

                                    let params = {
                                        url: data.url,
                                        id: data.id,
                                        name: file.name,
                                        fileType: fileType
                                    };
                                    this.onSuccess(params?.url);
                                    this.toResetStatus();

                                    this.cacheMap[params?.url] = params;
                                },
                                onError: err => {
                                    this.$layer.toast(err?.msg || '上传失败');
                                    this.loading = false;
                                }
                            };
                            const req = upload(options);
                            this.reqCancels.push(req);
                            if (req && req.then) {
                                req.then(options.onSuccess, options.onError);
                            }
                        }
                    );
                });
            }
        },
        /// h5检查文件
        checkFileH5(file, callback) {
            const fileType = file.type || '';
            const isImg = fileType.indexOf('image') > -1;
            const isVideo = fileType.indexOf('video') > -1;
            const type = isImg ? 1 : isVideo ? 2 : 0;
            this.fileType = type;
            let resultType = true;
            let resultSize = true;
            let message = '';
            const url = this.uploadUrl || this.$api.imageUpload;

            if (isImg && file.size > this.fileMToBite(30)) {
                resultSize = false;
                message = '图片大小不能超过30M';
            }
            if (isVideo && file.size > this.fileMToBite(50)) {
                resultSize = false;
                message = '视频大小不能超过50M';
            }
            if (this.type === 'img' && !isImg) {
                resultType = false;
                message = '请上传图片类型文件';
            }
            if (this.type === 'video' && !isVideo) {
                resultType = false;
                message = '请上传视频类型文件';
            }
            if (this.type === 'both' && !isVideo && !isImg) {
                resultType = false;
                message = '请上传图片或视频类型文件';
            }
            if (resultType && resultSize) {
                if (isFunction(callback))
                    //求文件MD5再拼接字符串求字符串MD5
                    md5Count(file, res => {
                        let sign = md5(res + 'FEED6896');
                        callback(file, url, { sign, type });
                    });
            } else {
                setTimeout(() => {
                    this.loading = false;
                    this.$layer.toast(message);
                }, 500);
            }
        },
        /// 成功
        onSuccess(url, index, temp) {
            if (this.multiple) {
                const list = this.value || [];
                if (isNumber(index)) {
                    list.splice(index, 0, url);
                    this.$emit('input', [...list]);
                } else {
                    this.$emit('input', [...list, url]);
                }
            } else {
                this.$emit('input', url);
            }
            if (this.isPrivate) {
                this.privatePreviewMap[url] = temp;
            }
            /// 回调
            this.$nextTick(() => {
                this.$emit('success', this.value);
            });
        },
        /// 删除
        deleteIndex(index) {
            let list = this.value || [];
            list.splice(index, 1);
            this.$emit('input', [...list]);
            this.$nextTick(() => {
                this.$emit('delete', index);
            });
        },
        /// 删除
        deleteSingle() {
            this.$emit('input', '');
            this.$nextTick(() => {
                this.$emit('delete', 0);
            });
        },
        /// 将兆改为字节数量
        fileMToBite(size) {
            return size * 1024 * 1024;
        },
        /// 预览图片
        showPreviewHandler(url, fileType) {
            const type = fileType === 2 ? 'video' : 'image';
            this.$refs.viewMedia?.show(url, type);
            this.$preview.media([
                {
                    url: url,
                    type: type
                }
            ]);
        },
        /// 缩略图
        getThumbnailImg(url, only) {
            const def =
                only === true
                    ? '/assets/images/comm/video-placeholder.png'
                    : url;
            if (!url) return def;
            const sign = 'thumbnailUrl=';
            const key = url.indexOf(sign);
            if (key > -1) {
                const array = url.split(sign);
                let value = array[1];
                let other = value.indexOf('&');
                if (other > -1) value = value.slice(0, other);
                return base64.decode(value);
            } else {
                return def;
            }
        }
    }
};
</script>
<style lang="scss">
@import '~common/style/_variable.scss';
body {
    --widthPercent: 100%;
    --barColor: $purple;
}
.nl-upload {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    .nl-upload-box {
        position: relative;
        width: 96px;
        height: 96px;
        margin-right: 16px;
        margin-bottom: 16px;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        background-color: $white;
        overflow: hidden;

        &.img {
            border: 1px solid #e0e0e0;
        }
        .delete {
            position: absolute;
            top: -5px;
            right: -5px;
            width: 18px;
            height: 18px;
            padding: 5px;
            background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAKBSURBVHgB7Zi9bhNBFIWPTSiCAAtBQpCgwAUIUVAS2YaGgmdIavspaHkLu3YKPwEFFbYBCSEoQ0EKUgSBJSeSjcARcI/WKw2j2bkz3l2qHOnI+zPr+fbunV/gTH5VEK818Zb4mviS+IL4/PLeQjwXn4gn4iPxKSIUA7QurotvGgAh+iL+JP4RUjgEiBG5K76NfPqMBOw0DxCj0lj+FiFGaQxPtM55Hr4s3i4QhuKnvoEkv34iAmi9BBgTahMZCe8CYs48KgnGhGKkmPC/oQDdE2+gfBGqKv5mXqxahRiVvK0pRnVYX8IGugNF3W53ezAYPAkpR0NX3TxZM44ZwltQKmm32894PBwON1ut1p6rnNzbaTabuzyuVCrP5Zm3nr9lR7uPZYKbEbqOCLFCVuyDoWq12kXlrxiIrfTE7BgfQIkQNRqNdhuNxo5x3k8jZcOMx+M9Oe9D16H4gw30GElnqMoFxd8VYahj8Ssb6CkiBk0bylQkDMVZwgsemDkUM4IzGn1WjPww/9RdRQ79EYVci5EJtECE7AROldX6FC1cQEETKBcMP5P5+VaAmruAjhGgrKZt51Qk1IkLaKI9xSHD17RdUL1e7yF0TVxAX6Hk0XQ6nWXBZEEF6ig9sKew96GM9umA2el03vjKMZp8Aa0ckjnRxywgTgXUkbxgvYTRoOx+iDcO8P90AKt1uzpGLlXmKF+sY9++6JrCco7LJOOUIGo4iYR5Lf6FACCKkyU2xY0SoAjzTjxz3fSty7huKjpSaWRmWQV8QBQjdbgsdwX5xAR+D8dnMhW72cBFgDqrNMSOli/EdX1hmw220u2Yq+IaElBzO4YVc2z6jhW2Y86k6S88nvD+cgD1CQAAAABJRU5ErkJggg==');
            background-size: 18px 18px;
            background-position: center;
            background-repeat: no-repeat;
            z-index: 10;
            cursor: pointer;
        }
        .img-cover {
            width: 100%;
            height: 100%;
            cursor: pointer;
            object-fit: cover;
            &.video {
                box-sizing: border-box;
                padding: 18px;
                background-color: $white-light;
            }
        }
        .add-box {
            display: flex;
            align-items: center;
            justify-content: center;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 5;
            &::before {
                content: '';
                position: absolute;
                transition: width 1s;
                left: 0;
                bottom: 0;
                display: inline-block;
                width: var(--widthPercent);
                height: 5px;
                background-color: var(--barColor);
            }
            .iconfont {
                color: #e0e0e0;
                font-size: 36px;
                margin-bottom: 10px;
            }
            .tip-text {
                zoom: 0.6;
                display: block;
                width: 100%;
                position: absolute;
                top: calc(50% + 20px);
                text-align: center;
            }
        }
        .loading-box {
            display: flex;
            align-items: center;
            justify-content: center;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10;
            border-radius: 8px;
            background-color: rgba(255, 255, 255, 0.7);
            .iconfont {
                color: #e0e0e0;
                font-size: 36px;
                animation: loading-rotate 2s linear infinite;
            }
        }
        .file-box {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 8;
            border-radius: 8px;
            background-color: transparent;
            cursor: pointer;
            opacity: 0;
        }
    }
    &.mobile {
        .nl-upload-box {
            width: 74px;
            height: 74px;
        }
    }
    @keyframes loading-rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
}
</style>
