/**********
 * 禁止body底层滚动
 * @param e
 * @private
 */

import { isFunction, isNode } from 'lib/util/dataType';
import { lock, isLock, unLock } from 'lib/util/lock';

function _stopScroll(e) {
    e.preventDefault();
}

let _callback = [],
    _node = null,
    _timer = null,
    _clear = null;

/********
 * 获取滚动值
 * @param isBody
 * @param node
 * @returns {{top: *, left: *}}
 * @private
 */
function _getPageOffset(isBody, node) {
    if (!isBody) {
        return {
            left: node.scrollLeft,
            top: node.scrollTop
        };
    }

    if (window.scrollY !== undefined) {
        return {
            left: window.scrollX,
            top: window.scrollY
        };
    }

    return {
        left: document.documentElement.scrollLeft,
        top: document.documentElement.scrollTop
    };
}

/******
 * 滚动事件
 * @param ev
 * @private
 */
function _scroll(ev) {
    if (_callback.length > 0) {
        const node = ev.target;
        const isBody = node === document || node === document.body;
        const offset = _getPageOffset(isBody, node);
        _callback.forEach(fn => {
            isFunction(fn) && fn({
                scrollLeft: offset.left,
                scrollTop: offset.top
            });
        });
    }
}

/********
 * 滚动到指定位置
 * @private
 */
function _scrollTo(sx, sy, time, callback, body) {
    const isBody = body === true;
    const offset = _getPageOffset(isBody, body);
    const x = sx - offset.left, y = sy - offset.top;
    const max = Math.max(Math.abs(x), Math.abs(y));
    const roll = Math.round(max / (time / 5));
    let min = 0;

    _timer = setInterval(() => {
        if (min >= max) {
            clearInterval(_timer);
            clearTimeout(_clear);
            _timer = null;
            min = max;
            callback && setTimeout(() => {
                const offset = _getPageOffset(isBody, body);
                callback({ x: offset.left, y: offset.top });
            }, 50);
        }

        const sLeft = offset.left + Math.min(min, Math.abs(x)) * (x > 0 ? 1 : -1);
        const sTop = offset.top + Math.min(min, Math.abs(y)) * (y > 0 ? 1 : -1);

        if (isBody) {
            window.scrollTo(sLeft, sTop);
        } else {
            body.scrollTop = sTop;
            body.scrollLeft = sLeft;
        }

        min += roll;
    }, 5);

    _clear = setTimeout(() => {
        clearInterval(_timer);
        _timer = null;
        callback && setTimeout(() => {
            const offset = _getPageOffset(isBody, body);
            callback({ x: offset.left, y: offset.top });
        }, 50);
    }, time * 5);
}

/********
 * 判断当前node
 * @returns {boolean|*}
 * @private
 */
function _isBody() {
    const isBody = _node === document || _node === document.body;
    if (isBody || !_node) {
        return true;
    }
    return _node;
}

export default {
    /*********
     * 停止页面滚动
     */
    stop() {
        if (isLock('page-scroll')) {
            return;
        }
        lock('page-scroll');
        // 禁用底层滚动
        document.body.style.overflow = 'hidden';
        document.body.addEventListener('touchmove', _stopScroll, { passive: false });
    },
    /******
     * 启用页面滚动
     */
    start() {
        if (!isLock('page-scroll')) {
            return;
        }
        unLock('page-scroll');
        // 解除底层滚动
        document.body.style.overflow = 'auto';
        document.body.removeEventListener('touchmove', _stopScroll, { passive: false });
    },
    toggle(bool) {
        if (bool) {
            this.stop();
        } else {
            this.start();
        }
    },
    /*********
     * 解除滚动监听
     */
    off(fn) {
        if (_node !== null) {
            if (fn) {
                _callback = _callback.filter(f => f !== fn);
            } else {
                _callback = [];
            }

            if (_callback.length === 0) {
                _node.removeEventListener('scroll', _scroll, { passive: true });
                _node = null;
            }
        }
    },
    /********
     * 绑定滚动
     * @param node
     * @param fn
     */
    on(node, fn) {
        if (isFunction(_callback)) {
            isNode(node) ? this.off(node) : this.off();
        }

        if (_callback.length === 0) {
            _node = isNode(node) ? node : document;
            _node.addEventListener('scroll', _scroll, { passive: true });
        }

        if (isFunction(node)) {
            _callback.push(node);
        } else {
            _callback.push(fn);
        }
    },
    /******
     * 滚动到指定位置
     * @param sx
     * @param sy
     * @param time
     * @param callback
     */
    scrollTo(sx, sy, time = 0, callback = Function.prototype) {

        if (time > 0 && _timer !== null) {
            return callback({ x: 0, y: 0 });
        }

        let isBody = _isBody();

        if (time === 0) {
            setTimeout(() => {
                callback({ x: sx, y: sy });
            }, 50);

            if (isBody === true) {
                window.scrollTo(sx, sy);
            } else {
                _node.scrollTop = sy;
                _node.scrollLeft = sx;
            }
        } else {
            _scrollTo(sx, sy, time, callback, isBody);
        }
    },
    /************
     * @获取滚动位置
     */
    getScroll() {
        return _getPageOffset(_isBody(), _node);
    }
};
