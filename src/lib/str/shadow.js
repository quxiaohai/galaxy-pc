/**
 * 为字符串加上掩码，前后默认保留三个可见字符，其它的都变成*
 * 例子：
 *
 * import shadow from "../str/shadow";
 * var str = shadow("hello world"); // he*******ld
 *
 */
export default function(match, strLen = 3) {
    strLen = Math.max(1, strLen);
    match = match.split('');
    const len = match.length;
    if (len === 1) {
        match = ['*'];
    } else if (len <= strLen * 2) {
        if (len === 2) {
            match[1] = '*';
        } else {
            for (let i = strLen - 1; i > 0; i--) {
                if (len / i > 2) {
                    const count = len - i * 2;
                    match.splice(i, count, '*'.repeat(count));
                    break;
                }
            }
        }
    } else {
        const count = len - strLen * 2;
        match.splice(strLen, count, '*'.repeat(count));
    }

    return match.join('');
}