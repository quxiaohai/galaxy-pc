/*****
 * @h5对应的域名
 * @生产：m.narwal.com
 * @公测：m.ob.narwal.com
 * @预发布：pre.h5.narwaltech.com
 * @测试：ctest-h5.narwaltech.com
 * @type {string}
 */
export default function () {
    const url = location.href;
    return url.includes('ob.narwal.com')
        ? 'https://om.narwal.com/'
        : url.includes('narwal.com')
        ? 'https://m.narwal.com/'
        : url.includes('ppc')
        ? 'https://ph5.narwaltech.com/'
        : 'https://ctest-h5.narwaltech.com/';
}