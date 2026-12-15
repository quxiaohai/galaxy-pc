narwal-cli

# 安装

使用 Node.js 22.12+（推荐 Node.js 24 LTS），执行 `npm ci` 安装锁定版本的依赖。
项目使用 Vite 6、Vue 2.7 和 Dart Sass。

# 启动命令
# 开发模式(开发)
- npm run dev
# 监听模式(改BUG)
- npm run watch
# 构建模式(生产)
- npm run build

`npm run test`、`npm run pre`、`npm run prod` 分别构建测试、预发布和生产环境，
输出目录为 `dist`。`test` 是测试环境构建命令，不是单元测试。
`npm run watch` 使用开发环境配置持续构建。
本地预览时先执行 `npm run build -- --base=/`，再执行 `npm run preview`；
正式发布仍使用 `npm run build`，以保留原有发布域名。
开发服务默认端口为 8088，支持 Vue 热更新和 history 路由回退。

环境变量沿用 `src/common/config/index.js`，接口代理和发布域名在 `vite.config.mjs` 配置。
`assets`、`web` 和 `favicon.ico` 在开发时可直接访问，构建时复制到输出目录。
雪碧图在启动和构建时自动生成，开发时监听 `assets/images/icons` 与模板的变化。
保留 `~common`、`~assets` 等旧样式别名，`@` 与原 Webpack 配置一样指向项目根目录。
Vite 默认面向支持 ES 模块的现代浏览器；如需支持更旧浏览器，需要另行配置兼容插件。

项目结构
│  .eslintignore
│  .prettierrc.json
│  aa.md
│  favicon.ico
│  index.html
│  package.json
│  postcss.config.js
│  README.md
│  scss.template.mustache
│  vite.config.mjs
│  
├─assets     
│  ├─font 静态资源, 字体包
│  │  └─han-serif
│  │          font.eot
│  │          font.svg
│  │          font.ttf
│  │          font.woff
│  │          
│  └─images 静态资源图片
│      │  narwal.png
│      │  narwal.svg
│      │  
│      ├─icons 雪碧图
│      │      add.png
│      │      plus.png
│      │      message.png
│      │      radio.png
│      │      radio-selected.png
│      │ 
│      ├─index.js 图片配置引入文件, 方便配置cdn
│      │      
│      └─sprites 生成的雪碧图
│             sprite.png
│                    
└─src
    ├─common
    │  ├─api
    │  │      index.js 全局接口配置文件
    │  │      
    │  ├─components 通用模块组件
    │  │      default-full.vue
    │  │      footer-bar.vue
    │  │      navigation-bar.vue
    │  │      progress-bar.vue
    │  │      skeleton.vue
    │  │      
    │  ├─config 通用配置
    │  │      index.js
    │  │      
    │  ├─directives 通用指令
    │  │      hover.js
    │  │      href.js
    │  │      
    │  ├─mixins 通用mixins
    │  ├─plugin 通用组件, 可以独立使用
    │  │  ├─button
    │  │  │      button.vue
    │  │  │      index.js
    │  │  │      
    │  │  ├─countdown
    │  │  │      countdown.vue
    │  │  │      index.js
    │  │  │      
    │  │  ├─dialog
    │  │  │      action-sheet.vue
    │  │  │      content.vue
    │  │  │      index.js
    │  │  │      toast.vue
    │  │  │      
    │  │  ├─href
    │  │  │      index.js
    │  │  │      
    │  │  ├─lazy-image
    │  │  │      index.js
    │  │  │      lazy-image.vue
    │  │  │      
    │  │  ├─scroll-load
    │  │  │      index.js
    │  │  │      scroll-load.vue
    │  │  │      
    │  │  └─swiper
    │  │      │  index.js
    │  │      │  slide.vue
    │  │      │  swiper.vue
    │  │      │  
    │  │      ├─css
    │  │      │      swiper.css
    │  │      │      swiper.min.css
    │  │      │      
    │  │      └─js
    │  │          │  swiper.jquery.js
    │  │          │  swiper.jquery.min.js
    │  │          │  swiper.jquery.umd.js
    │  │          │  swiper.jquery.umd.min.js
    │  │          │  swiper.js
    │  │          │  swiper.min.js
    │  │          │  
    │  │          └─maps
    │  │                  swiper.jquery.min.js.map
    │  │                  swiper.jquery.umd.min.js.map
    │  │                  swiper.min.js.map
    │  │                  
    │  ├─router 全局路由配置
    │  │      fix-browser.js
    │  │      index.js
    │  │      modules.js
    │  │      
    │  ├─runtime 运行环境
    │  │      index.js
    │  │      
    │  ├─store vuex配置
    │  │      actions.js
    │  │      getters.js
    │  │      index.js
    │  │      mutations.js
    │  │      
    │  ├─style 全局通用样式
    │  │      iconfont.scss
    │  │      sprites.scss
    │  │      static.scss 
    │  │      _common.scss 通用样式
    │  │      _mixin.scss 函数库
    │  │      _reset.scss 重置样式
    │  │      _variable.scss 通用变量
    │  │      
    │  └─util 工具类
    │          constant.js
    │          http.js
    │          page-scroll.js
    │          router-map.js
    │          touch-slide.js
    │          
    ├─lib 功能库
    │  ├─ani 动画
    │  │      transform.js
    │  │      velocity.js
    │  │      
    │  ├─comp 核心
    │  │      broadcast.js
    │  │      bus.js
    │  │      
    │  ├─console 日志
    │  │      vconsole.min.js
    │  │      
    │  ├─dom 
    │  │      closest.js
    │  │      contains.js
    │  │      getOffset.js
    │  │      getSelectionStart.js
    │  │      matches.js
    │  │      scroll.js
    │  │      siblings.js
    │  │      transitionEnd.js
    │  │      
    │  ├─evt 事件
    │  │      fastclick.js
    │  │      tap.js
    │  │      
    │  ├─form 表单
    │  │      form.js
    │  │      regular.js
    │  │      verify.js
    │  │      
    │  ├─io 请求
    │  │      axios.js
    │  │      
    │  ├─json
    │  │      assign.js
    │  │      clone.js
    │  │      filterData.js
    │  │      merge.js
    │  │      query.js
    │  │      
    │  ├─layer 弹层
    │  │  ├─dialog
    │  │  │      dialog.vue
    │  │  │      index.js
    │  │  │      
    │  │  ├─overlay
    │  │  │      index.js
    │  │  │      overlay.vue
    │  │  │      
    │  │  └─popup
    │  │          animate.js
    │  │          index.js
    │  │          popup.vue
    │  │          
    │  ├─str 字符串处理
    │  │      base64.js
    │  │      byteLength.js
    │  │      md5.js
    │  │      shadow.js
    │  │      
    │  └─util 工具
    │          calendar.js
    │          dataType.js
    │          debounce.js
    │          digit.js
    │          formatDate.js
    │          formatNumber.js
    │          getSize.js
    │          getStyle.js
    │          history.js
    │          lock.js
    │          qrcode.js
    │          storage.js
    │          toThousand.js
    │          URL.js
    │          viewport.js
    │          
    └─views 视图
        │  App.vue
        │  main.js 主入口文件
        │  
        ├─404
        │      App.vue
        │      
        ├─500
        │      App.vue
        │      
        ├─help
        │  │  App.vue
        │  │  child.vue
        │  │  list.vue
        │  │  
        │  ├─play
        │  │  │  App.vue
        │  │  │  
        │  │  ├─button
        │  │  │      App.vue
        │  │  │      
        │  │  └─progress
        │  │          App.vue
        │  │          
        │  └─scroll
        │          App.vue
        │          list.vue
        │          
        └─login
                App.vue
                content.vue
                
