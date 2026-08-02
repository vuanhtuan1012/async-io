/**
 * @Author: VU Anh Tuan
 * @Date:   2026-07-30 09:18:40
 * @Last Modified by:   VU Anh Tuan
 * @Last Modified time: 2026-08-01 09:59:35
 */
'use strict';

const DURATION = 2000; // 2 seconds
function printAfterDelay(value) {
  const start = Date.now();
  while (Date.now() - start < DURATION) { }
  console.log(value);
}

// synchronous
console.log("Synchronous");
console.log(1);
console.log(2);
printAfterDelay(3);
console.log(4);
console.log(5);

// asynchronous
console.log("Asynchronous");
console.log(1);
console.log(2);
setTimeout(() => console.log("3"), DURATION);
console.log(4);
console.log(5);
