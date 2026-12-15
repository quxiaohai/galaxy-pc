<template>
    <div class="main-message">
        <div class="page-width">
            <div class="message-content">
                <div class="title title-l">深圳市星途创新科技有限公司</div>
                <ul class="message-items flex-column">
                    <li class="item flex-top">
                        <i class="iconfont icon-contact"></i>075523316897   (周一至周五9:30-19:00)
                    </li>
                    <li class="item flex-top">
                        <i class="iconfont icon-email"></i>
                        <span>客服：<a href="mailto:luhongning@heybike.com">luhongning@heybike.com</a></span>
                        <span class="last">商务合作：<a href="mailto:contact@heybike.com">contact@heybike.com</a></span>
                    </li>
                    <li class="item flex-top">
                        <i class="iconfont icon-location"></i>深圳市南山区中粮前海创新中心西塔23层
                    </li>
                </ul>
            </div>
        </div>

    </div>
</template>

<script>

</script>

<style scoped lang="scss">
@import '~common/style/static.scss';

.main-message {
    padding: 60px 0 80px;

    .message-content {
        background: $gray-light;
        padding: 60px;
    }

    .message-items {
        padding-top: 36px;
        gap: 24px;
        .item {
            font-size: $fs16;
            line-height: 1.5;
            color: rgba($black, 0.7);
            gap: 10px;

            a:hover {
                text-decoration: underline;
            }
        }

        .iconfont {
            font-size: $fs24;
            color: #999999;
            line-height: 1;
        }
    }
}

@media screen and (max-width: 799px) {
    .main-message {
        padding: 52px 0 80px;

        .title {
            font-size: $fs32;
        }

        .message-content {
            padding: 72px 40px;
        }

        .message-items {
            padding-top: 30px;
            gap: 36px;
            .item {
                font-size: $fs24;
                gap: 12px;
                flex-wrap: wrap;

                .last {
                    padding-left: 48px;
                }
            }

            .iconfont {
                font-size: $fs36;
            }
        }
    }
}
</style>
