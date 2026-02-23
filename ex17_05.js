function foo() {
    console.log(this)
}

// 일반적인 함수로서 호출
// 전역 객체는 브라우저 환경에서는 window, Node.js환경에서는 global을 가리킨다.
foo()  // window

const obj = {foo}  // ES6 프로퍼티 축약 표현

obj.foo()

// 생성자 함수로서 호출
const inst = new foo()

