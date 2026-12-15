/*
 * @Author: narwal-lrx ruixuan.liang@narwal.com
 * @Date: 2023-03-07 14:25:22
 * @LastEditors: narwal-lrx ruixuan.liang@narwal.com
 * @LastEditTime: 2023-03-07 14:31:11
 * @FilePath: \maintenance\src\libs\file-md5.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import SparkMD5 from "spark-md5";
export function md5Count(file, cb = () => {}) {
  let fileReader = new FileReader(),
    blobSlice = File.prototype.mozSlice || File.prototype.webkitSlice || File.prototype.slice,
    chunkSize = 2097152,
    // read in chunks of 2MB
    chunks = Math.ceil(file.size / chunkSize),
    currentChunk = 0,
    spark = new SparkMD5(),
    that = this;
  fileReader.onload = function(e) {
    e.target && spark.appendBinary(e.target.result);
    // append binary string
    currentChunk++;
    if (currentChunk < chunks) {
      loadNext();
    } else {
      let md = spark.end();
      cb(md);
    }
  };
  function loadNext() {
    let start = currentChunk * chunkSize,
      end = start + chunkSize >= file.size ? file.size : start + chunkSize;
    fileReader.readAsBinaryString(blobSlice.call(file, start, end));
  }
  loadNext();
}
