// 비교 연산자: 값의 크기를 비교(크다, 작다, 같다)
// 결과: boolean

console.log( 10 > 5 );
console.log( 10 >= 5 );

console.log( 10 < 5 );
console.log( 10 <= 5 );

let result = 10 + 20 > 5 + 10;
console.log(result)


let score = 88;
let attendance = 75;
let submitted = true;
if (submitted && (score >= 70 && attendance >= 80) || score >= 90) {
    console.log("최종 합격")
} else {
    console.log("불합격")
}