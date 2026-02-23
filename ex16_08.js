const person = {}

//데이터 프로퍼티 정의
Object.defineProperty(person, 'firstName', {
    value: 'Hyejin',
    writable: true,
    enumerable: true,
    configurable: true
})

Object.defineProperty(person, 'lastName', {
    value: 'Kim'
})

let descriptor = Object.getOwnPropertyDescriptor(person, 'firstName')
console.log('firstName', descriptor)
// firstName {
//   value: 'Hyejin',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

//디스크립터 객체의 프로퍼티를 누락시키면 undefined, false가 기본값이다.
descriptor = Object.getOwnPropertyDescriptor(person, 'lastName')
console.log('lastName', descriptor)
// lastName {
//   value: 'Kim',
//   writable: false,
//   enumerable: false,
//   configurable: false
// }

// [[Enumerable]]의 값이 false인 경우
// 해당 프로퍼티는 for ... in 문이나 Object.keys 등으로 열거할 수 없다.
// lastName 프로퍼티는 [[Enumerable]]의 값이 false 이므로 열거되지 않는다.
console.log(Object.keys(person))  // [ 'firstName' ]
console.log(person)  // { firstName: 'Hyejin' }

// [[Writable]]의 값이 false인 경우 해당 프로퍼티의 [[Value]]의 값을 변경할 수 없다.
// lastName 프로퍼티는 [[Writable]]의 값이 false이므로 삭제할 수 없다.
// 이 때 값을 변경하면 에러는 발생하지 않고 무시된다.
person.lastName = 'Ann'

// [[Configurable]]의 값이 false인 경우 해당 프로퍼티를 삭제할 수 없다.
// lastName 프로퍼팉는 [[Configurable]]의 값이 false이므로 삭제할 수 없다.
// 이 때 프로퍼티를 삭제하면 에러는 발생하지 않고 무시된다.
delete person.lastName

// [[Configurable]]의 값이 false인 경우 해당 프로퍼티를 재정의할 수 없다.
// Object.defineProperty(person, 'lastName', { enumerable: true })
// Uncaught TypeError: Cannot redefine property: lastName

descriptor = Object.getOwnPropertyDescriptor(person, 'lastName')
console.log('lastName', descriptor)
// lastName {
//   value: 'Kim',
//   writable: false,
//   enumerable: false,
//   configurable: false
// }

//접근자 프로퍼티 정의
Object.defineProperty(person, 'fullName', {
    //getter함수
    get() {
        return `${this.firstName} ${this.lastName}`
    },

    //setter
    set(name) {
        [this.firstName, this.lastName] = name.split(' ')
    },
    enumerable: true,
    configurable: true
})

descriptor = Object.getOwnPropertyDescriptor(person, 'fullName')
console.log('fullName', descriptor)
// fullName {
//   get: [Function: get],
//   set: [Function: set],
//   enumerable: true,
//   configurable: true
// }

person.fullName = 'Nada Ga'
console.log(person)
// { firstName: 'Nada', fullName: [Getter/Setter] }
console.log(person.fullName)  // Nada Kim
