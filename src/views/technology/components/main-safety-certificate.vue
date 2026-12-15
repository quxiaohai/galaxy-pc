<template>
    <div class="main-safety-certificate">
        <img src="/assets/images/media/main-safety-certificate.jpg" class="image" />
        <div class="page-width">
            <div class="title-wrap flex-center">
                <div class="title title-xl">安全与认证</div>
            </div>
            <ul class="safety-items">
                <li class="safety-item" v-for="n in 3" :key="n">
                    <lazy-image
                        src="/assets/images/home/card-image1.jpg"
                    />
                    <div class="name">CE / UL / FCC 等国际认证</div>
                </li>
            </ul>
        </div>
    </div>
</template>
<script>
export default {
    name: 'MainNewsUpdates',
    components: {
    },
    data() {
        return {
        };
    },
    methods: {
    }
};
</script>

<style lang="scss" scoped>
@import '~common/style/static.scss';

.main-safety-certificate {
    padding: 74px 0 80px;
    background-color: $white;
    position: relative;

    > .image {
        position: absolute;
        width: 100%;
        height: 100%;
        left: 0;
        top: 0;
        object-fit: cover;
    }

    .page-width {
        position: relative;
        z-index: 1;
    }

    .title-wrap {
        padding-bottom: 26px;
    }

    .safety-items {
        display: grid;
        width: 100%;
        grid-template-columns: repeat(3, 1fr);
        gap: 40px;
    }

    .safety-item {
        max-width: 400px;
        height: 100%;

        .image {
            aspect-ratio: 400 / 254;
            width: 100%;
            height: auto;
            object-fit: cover;
        }

        .name {
            font-size: $fs24;
            line-height: 1.2;
            text-align: center;
            padding-top: 16px;
        }
    }
}

@media screen and (max-width: 799px) {

    .main-safety-certificate {
        padding: 60px 0;

        .title-wrap {
            padding-bottom: 36px;
        }

        .safety-items {
            display: flex;
            flex-direction: column;
        }

        .safety-item {
            max-width: 100%;
            height: 100%;

            .image {
                aspect-ratio: 670 / 300;
            }

            .name {
                font-size: $fs32;
                padding-top: 16px;
            }
        }
    }
}
</style>
