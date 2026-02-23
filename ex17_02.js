//Function 생성자 함수에 의한 Function 객체(함수) 생성
const func = new Function('x', 'return x*x')
console.log(typeof func)  // function
console.dir(func)  // [Function: anonymous]
