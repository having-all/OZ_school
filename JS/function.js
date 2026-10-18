// 함수(function)
// 1) 구조: 입력 -> 처리 -> 출력
// 2) 기능:재사용성


// 함수 정의
function add(n1, n2) {
    return n1 + n2
}

// 함수 호출 -> 실행
let result = add(4, 10);
console.log(result);


// 함수 자체를 출력: [Function: add]
console.log(add);

// 함수를 변수에 할당
let foo = add

console.log(foo(4, 2));

// 함수에 함수를 넣을 수 있다

function runFunction(f, arg1, arg2) {
    return f(arg1, arg2)
}

let result = runFunction(add, 4, 2)
console.log(result);