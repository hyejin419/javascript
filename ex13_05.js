function bar() {
    let x = 1;
    // let, const는 같은 스코프 내에서 중복 선언을 허용하지 않는다.
    // let x = 2;  // SyntaxError: Identifier 'x' has already been declared
}
bar();