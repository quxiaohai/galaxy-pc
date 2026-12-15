/********************
 * 使用方式 支持以下三种传参方式
 * this.$imageDialog.show(
 * {source: '', title: ''})
 */
import imageDialog from './image-dialog';

imageDialog.install = Vue => {
    let _imageDialog = null;
    Vue.prototype.$imageDialog = {
        show: ({ source, title } = { source: '', title: '' }) => {
            _imageDialog = Vue.prototype.$layer.popup({
                autoHide: false,
                top: 0,
                left: 0,
                animate: {
                    name: 'fade'
                },
                overlay: {
                    opacity: 0.7
                }
            });

            _imageDialog.loader(
                '<image-dialog @hide="hide" :source="source" :title="title" />',
                {
                    components: {
                        imageDialog
                    },
                    data() {
                        return {
                            source,
                            title
                        };
                    },
                    methods: {
                        hide() {
                            Vue.prototype.$imageDialog.hide();
                        }
                    }
                }
            );

            _imageDialog.show();
        },
        hide: () => {
            _imageDialog && _imageDialog.hide(_imageDialog.destroy);
            _imageDialog = null;
        }
    };
};

export default imageDialog;
