/**********
 * @重写toFixed
 * @param fractionDigits 保留几位小数
 * @param retain 是否强行留小数点后面几位，不够补0
 * @returns {string|number}
 */
const _toFixed = Number.prototype.toFixed;
Number.prototype.toFixed = function (fractionDigits, retain = false) {
    let num = Math.round(this * Math.pow(10, fractionDigits));
    const res = num / (Math.pow(10, fractionDigits));
    return retain ? _toFixed.call(res, fractionDigits) : res;
};