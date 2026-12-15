import Vue from 'vue';

Vue.directive('resize', {
    bind: function(el, binding) {
        el.__vueSetTimeout__ = setTimeout(() => {
            let width = el.clientWidth;
            let height = el.clientHeight;
            function isReize() {
                const _width = el.clientWidth;
                const _height = el.clientHeight;
                if (width !== _width || height !== _height) {
                    binding.value({ width: _width, height: _height }); // 关键(这传入的是函数,所以执行此函数)
                }
                width = _width;
                height = _height;
            }
            el.__vueSetInterval__ = setInterval(isReize, 300);
        }, 100);
    },
    unbind: function(el) {
        clearInterval(el.__vueSetInterval__);
        clearTimeout(el.__vueSetTimeout__);
    }
});
