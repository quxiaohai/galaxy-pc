/*
 * @Author: narwal-lrx ruixuan.liang@narwal.com
 * @Date: 2023-05-06 16:19:06
 * @LastEditors: narwal-lrx ruixuan.liang@narwal.com
 * @LastEditTime: 2023-05-06 16:21:44
 * @FilePath: \narwal-pc\src\common\config\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
module.exports = {
    dev: {
        NODE_ENV: '"dev"',
        API: '"/api"',
        BASE: '"/cbase"',
        USER: '"/user"',
        SALE: '"/website"',
        UNIVERSAL: '"/universal"',
        ASSETS_CDN: '"/assets"'
    },
    test: {
        NODE_ENV: '"test"',
        API: '"/api"',
        BASE: '"/cbase"',
        USER: '"/user"',
        SALE: '"/website"',
        UNIVERSAL: '"/universal"',
        ASSETS_CDN: '"https://image-test-pc.narwaltech.com/assets"'
    },
    pre: {
        NODE_ENV: '"pre"',
        API: '"/api"',
        BASE: '"/api/narwal-mall-cnbase"',
        USER: '"/user"',
        SALE: '"/website"',
        UNIVERSAL: '"/universal"',
        ASSETS_CDN: '"https://image-test-pc.narwaltech.com/assets"'
    },
    prod: {
        NODE_ENV: '"prod"',
        API: '"/api"',
        BASE: '"/cbase"',
        USER: '"/user"',
        SALE: '"/website"',
        UNIVERSAL: '"/universal"',
        ASSETS_CDN: '"https://image-www.narwal.com/assets"'
    }
};
