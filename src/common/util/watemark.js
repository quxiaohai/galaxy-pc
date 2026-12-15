/**************
 * 创建水印
 * @type {string}
 * @private
 */
const _styleId = 'narwal_watermark';
export default {
    /*******************
     * @生成图片
     * @param opt = {width, height, rotate, text}
     */
    create(opt = {}) {
        const canvas = document.createElement('canvas');
        canvas.width = opt.width || 100;
        canvas.height = opt.height || 100;
        const ctx = canvas.getContext('2d');
        ctx.font = '18px 隶书 bold';
        ctx.fillStyle = 'rgba(171, 172, 182, 0.2)';
        ctx.rotate(-45 * Math.PI / 180);
        ctx.fillText(opt.text, 0, canvas.height / 2 + 6);
        return canvas.toDataURL();
    },
    // 添加水印
    add(name) {
        let style = document.getElementById(_styleId);
        if (!style) {
            style = document.createElement('style');
            style.id = _styleId;
            var head = document.getElementsByTagName('head')[0];
            head.appendChild(style);
        }

        style.innerHTML = `body:before{background-image:url("${this.create({
            text: name,
            width: 280,
            height: 280
        })}")}`;
    },
    // 清除水印
    remove() {
        let style = document.getElementById(_styleId);
        if (style) {
            style.innerHTML = '';
        }
    }
};