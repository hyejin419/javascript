function Circle(radius) {
    // 생성자 함수 내부의 this는 생성자 함수가 생성할 인스턴스를 가리킨다.
    this.radius = radius
    this.getDiameter = function() {
        return 2* this.radius
    }
}

// 인스턴스 생성
const circle1 = new Circle(5) // 반지름이 5인 circle 객체 생성

console.log(circle1.getDiameter())