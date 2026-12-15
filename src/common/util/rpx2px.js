import getStyle from 'lib/util/getStyle';

export default function(rpx) {
    const fontSize = getStyle(document.documentElement, 'fontSize');
    return rpx / 100 * parseFloat(fontSize);
}
