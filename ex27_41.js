const arr = [1]

// push 메서드는 원본 배열을 직접 변경한다.
// push : 배열의 맨 끝에 요소 추가
arr.push(2)
console.log(arr)  // [ 1, 2 ]


// concat 메서드는 원본 배열을 직접 변경하지 않고 새로운 배열을 생성하여 반환한다.
// concat : 배열을 합쳐서 새로운 배열 반환
const result = arr.concat(3)
console.log(arr) // [ 1, 2 ]
console.log(result) // [ 1, 2, 3 ]