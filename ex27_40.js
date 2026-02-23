/* splice가 배열 요소를 삭제하고, 그에 따라 length도 자동으로 변경되는 과정 */

const arr = [1, 2, 3]

// Array.prototype.splice(삭제를 시작할 인덱스, 삭제할 요소 수)
// arr[1]부터 2개의 요소를 제거
arr.splice(1, 2)
console.log(arr) // [ 1 ]

// length 프로퍼티가 자동 갱신된다.
console.log(arr.length)  // 1