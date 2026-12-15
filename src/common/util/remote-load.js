/**
 * 用法示例(加载远程js)
 * var remote = new RemoteLoad()
 */


export default class RemoteLoad {
    remoteLoad(url, hasCallback) {
        var that = this;

        function createScript(url) {
            var promise;
            if (RemoteLoad.fileIsExt(url)) {
                promise = new Promise(resolve => {
                    resolve(true);
                });
                that.LoadedCount += 1;
                return promise;
            }
            var scriptElement = document.createElement('script');
            document.body.appendChild(scriptElement);
            promise = new Promise((resolve, reject) => {
                scriptElement.addEventListener(
                    'load',
                    e => {
                        removeScript(scriptElement);
                        if (!hasCallback) {
                            resolve(e);
                        }
                    },
                    false
                );
                scriptElement.addEventListener(
                    'error',
                    e => {
                        removeScript(scriptElement);
                        reject(e);
                    },
                    false
                );
                if (hasCallback) {
                    window.____callback____ = function () {
                        resolve();
                        window.____callback____ = null;
                    };
                }
            });
            if (hasCallback) {
                url += '&callback=____callback____';
            }
            scriptElement.src = url;
            return promise;
        }

        // 移除script标签
        function removeScript(scriptElement) {
            document.body.removeChild(scriptElement);
        }

        return createScript(url);
    }

    setFile(FileArray, succes) {
        var that = this;
        var promises = that.remoteLoad(FileArray[that.LoadedCount]);
        promises.then(
            function (value) {
                if (typeof value !== 'boolean') {
                    window.FileUrlArray.push(FileArray[that.LoadedCount]);
                    that.LoadedCount += 1;
                }
                if (that.LoadedCount === FileArray.length) {
                    succes();
                } else {
                    that.setFile(FileArray, succes);
                }
            },
            function (value) {
                that.LoadedCount += 1;
                if (that.LoadedCount === FileArray.length) {
                    succes();
                } else {
                    that.setFile(FileArray, succes);
                }
            }
        );
    }

    loadFileList(_files, success) {
        var FileArray = [];
        if (typeof _files === 'object') {
            FileArray = _files;
        } else {
            /*如果文件列表是字符串，则用,切分成数组*/
            if (typeof _files === 'string') {
                FileArray = _files.split(',');
            }
        }
        if (FileArray !== null && FileArray.length > 0) {
            this.setFile(FileArray, success);
        }
    }

    static fileIsExt(url) {
        if (!window.FileUrlArray) {
            window.FileUrlArray = [];
        }
        if (window.FileUrlArray.length > 0) {
            var len = window.FileUrlArray.length;
            for (var i = 0; i < len; i++) {
                if (window.FileUrlArray[i] === url) {
                    return true;
                }
            }
        }
        return false;
    }
}