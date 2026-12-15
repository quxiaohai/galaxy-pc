/*************
 * 获取光标和设置光标位置
 */
export default {
    /************
     * 获取光标位置
     * @param node
     * @returns {number}
     */
    getCursorPosition(node) {
        let pos = 0;
        if (document.selection) {
            // IE Support
            node.focus();
            const set = document.selection.createRange();
            set.moveStart('character', -node.value.length);
            pos = set.text.length;
        } else if (node.selectionStart || parseInt(node.selectionStart) === 0) {
            // Firefox support
            pos = node.selectionStart;
        }
        return pos;
    },
    /**********
     * 设置光标位置
     * @param node
     * @param pos
     */
    setCursorPosition(node, pos) {
        if (node.setSelectionRange) {
            node.focus();
            node.setSelectionRange(pos, pos);
        } else if (node.createTextRange) {
            var range = node.createTextRange();
            range.collapse(true);
            range.moveEnd('character', pos);
            range.moveStart('character', pos);
            range.select();
        }
    }
};