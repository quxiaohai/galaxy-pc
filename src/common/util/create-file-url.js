/*
 * @Author: narwal-lrx ruixuan.liang@narwal.com
 * @Date: 2023-03-07 18:11:22
 * @LastEditors: narwal-lrx ruixuan.liang@narwal.com
 * @LastEditTime: 2023-03-07 18:12:08
 * @FilePath: \narwal-pc\src\common\util\create-file-url.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export function getObjectURL(file) {
    var url = null;
    if (window.createObjectURL != undefined) {
        url = window.createObjectURL(file);
    } else if (window.URL != undefined) {
        url = window.URL.createObjectURL(file);
    } else if (window.webkitURL != undefined) {
        url = window.webkitURL.createObjectURL(file);
    }
    return url;
}
