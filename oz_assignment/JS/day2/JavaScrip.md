# JavaScript 기본문법 정리

## 1. JavaScript의 자료형 (Data Type)

| 자료형 | 의미 | 예시 | 'typeof' 결과 |
|---|---|---|---|
| number | 숫자 (정수, 실수 구분 없음) | 10, 3.14 | "number" |
| string | 문자열 (따옴표 " " 또는 ' '로 감쌈) | "Alex", 'Hello' | string |
| boolean | 참/거짓 (조건문에서 주로 사용) | true, false | "boolean" |
| null | 값이 **의도적으로** 비어 있음 (개발자가 직접 설정) | null | "object" |
| undefined | 값이 **아직 할당되지 않음** (자동으로 설정) | let score; | "undefined" |

### number
```javascript
let a = 10;
let b = 3.14;

console.log(a + b);     // 출력결과: 13.4
console.log(typeof a);  // 데이터타입: "number"
```
- 파이썬은 int와 float을 구분하지만, JavaScript는 **모두 number 하나**이다.

## string
```javascript
let username = "Alex";
let message = 'Hellow';

console.log(typeof username);  // 데이터타입 "string"
```

### boolean
```javascript
let isStudent = true;
let hasTicket = false;

console.log(isStudent);          // 출력결과: true
console.log(typeof isStudent);   // 데이터타입 "boolean"
```
- 파이썬은 True, False 대문자이지만 JavaScript는 **true, false 소문자**이다.

### null
```javascript
let selectedUser = null;

console.log(selectedUser);  // 출력결과: null
console.log(typeof selectedUser); // 데이터타입 "object" ← JS의 오래된 특징(버그)
```

### undefined
```javascript
let score;

console.log(score);        // 출력결과: undefined
console.log(typeof score)  // 데이터타입 "undefined"
```

### null vs undefined
| | 뜻 | 누가 정하나 |
|---|---|---|
| null | 비어 있다고 **명시** | 개발자 |
| undefined | 아직 **정해지지 않음** | JavaScript가 자동으로 |
```javascript
let a = null;
let b;

console.log( a == b);  // 출력결과: true (값만 비교)
console.log( a === b); // 출력결과: false (값과 타입까지 비교)
```

---

## 2. JavaScript의 변수 선언

**변수** = 값을 저장하는 공간. 한 번 저장한 값을 재사용할 수 있다

| 키워드 | 값 변경 | 언제 쓰나 |
|---|---|---|
| let | ✅ 가능 | 값이 바뀌어야 할 때 (반복 횟수, 합계 등) |
| const | ❌ 불가 | 기본으로 권장. 바뀌지 않는 값 |

### let
```javascript
let count = 1;
count = 2;           // ✅ 다시 대입 가능

console.log(count);  // 출력결과 2
```

### const
```javascript
const pi = 3.14;
pi = 3.15     // ❌ TypeError: 다시 대입할 수 없음
```

> 💡 **습관** 일단 'const'로 선언하고, 값을 바꿔야 할 때만 'let'으로 바꾸는 것이 좋음
>
> 📌 'var'도 있지만 예전 방식이라 요즘은 잘 사용하지 않음

---

## 3. JavaScript의 연산 방법 (산술 연산자)

```javascript
let a = 10;
let b = 3;

console.log(a + b);  // 13   더하기
console.log(a - b);  // 7    빼기
console.log(a * b);  // 30   곱하기
console.log(a / b);  // 3.33333333333  나누기
console.log(a % b);  // 1    나머지 
```

### 파이썬과 다른 점
- '/'는 항상 소수까지 나온다. 파이썬의 **몫 연산자 '//'는 JavaScript에 없다** (//는 주석이다)
- 몫이 필요하면 Math.floor(10/3)으로 실행
- '%'는 짝수/홀수 판별에 자주 사용 : num % 2 == 0 이면 짝수

### Math 내장 객체
수학 계산용 함수가 모여 있는 객체, 따로 불러오지 않아도 바로 쓸 수 있다.

| 사용법 | 뜻 | 결과 |
|---|---|---|
| Math.round(3.6) | 반올림 | 4 |
| Math.floor(3.9) | 소수점 버림 | 3 |
| Math.ceil(3.1) | 올림 | 4 |
| Math.abs(-5) | 절대값 | 5 |
| Math.max(1, 5, 3) | 최대값 | 5 |
| Math.min(1, 5, 3) | 최소값 | 1 |
| Math.pow(2, 3) | 거듭제곱근 (= 2**3) | 8|
| Math.sqrt(16) | 제곱근 | 4 |
| Math.random() | 0 이상 1 미만 난수 | 0.123.... |
| Math.PI | 원주율 | 3.14159... |

```javascript
// 1~6 주사위 만들기
const dice= Math.floor(Math.random() * 6) + 1;
console.log(dice);
```

---

## 4. JavaScript의 비교 연산

결과는 항상 **boolean(true /false)** 이다.

### '<', '>', '<=', '>=' 값의 대소 비교
```javascript
console.log(10 > 5);    // true
console.log(10 < 5);    // false
console.log(10 >= 10);  // true
console.log(10 <= 9);   // false
```

### '==' 값 비교 (동등 연산자)
- **값만** 비교한다. 타입이 다르면 **자동으로 타입을 바꿔서** 비교한다
```javascript
console.log(10 == "10")  // 출력결과: true => 문자열 "10"을 숫자 10으로 바꿔서 비교
```

### '===' 값 + 타입 비교 (일치 연산자) ✅ 권장
```javascript
console.log(10 == "10")  // 출력결과: false => number와 string이라 다름
```

| | == | === |
|---|---|---|
| 비교 대상 | 값 | 값 + 타입 |
| 타입 변환 | 일어남 | 일어나지 않음 |
| 10 vs "10" | true | false |
| 권장 |  ❌ | ✅ |

-  "같지 않다"도 마찬가지로 '!='보다 **'!=='**를 사용한다.

### 타입확인 방법 (typeof)
```javascript
console.log(typeof 10);        // number
console.log(typeof "Alex")     // string
console.log(typeof true)       // boolean
console.log(typeof undefined)  // undefined
console.log(typeof null)       // object ⚠️ JS의 오래된 특징
```
- 파이썬의 type()과 같은 역할

---

## 5. JavaScript의 논리 연산

여러 조건을 조합할 때 사용

| 연산자 | 이름 | 뜻 | 파이썬 |
|---|---|---|---|
| && | AND | 둘 다 true일 때 true | and |
| \|\| | OR | 하나라도 true면 true | or |
| ! | NOT (부정) | true, false 뒤집기 | not |

```javascript
let age = 20;
let hasId = ture;

console.log(age >= 19 && hasId); // true (둘다 true)
console.log(age <19 || hasId);   // true (둘 중 하나면 true여도 true)
console.log(!hasId);             // false (hasId=true이므로)
```

### 예시: 최종 합격 판정
```javascript
let score = 88;
let attendance = 75;
let submitted = true;

// 최종 합격 판정 기준( 점수: 70점 이상 & 출석 80이상 또는 점수 90점 이상, 과제 제출)
if (submitted && (score >= 70 && attendance >= 80) || score >= 90) {
    console.log("최종 합격")
} else {
    console.log("불합격")
}
// 출력결과 : 불합격
```

--- 

### 6. JavaScript의 문자열 연산

### '+' 이어붙이기
```javascript
let firstName= "Alex";
let lastName= "Kim";

console.log(firstName + " " + lastName) // Alex Kim
```
- 공백도 글자이므로 " " 처럼 **따옴표 안에** 넣어야 한다.

### 템플릿 리터럴
백틱(`  `)으로 감싸고, 변수는 ${변수명}에 넣는다.
```javascript
let firstName= "Alex";
let lastName= "Kim";
console.log(`Hello, ${firstName} ${lastName}`);  // Hello, Alex Kim

let age = 20
console.log(`내년엔 ${age + 1}살`);  // 내년엔 21살 (계산도 가능)
```
- + 와 따옴표를 셀 필요가 없어서 실수가 적다
- 파이선의 **f-string** (f"Hello, {name}")과 같은 기능이다.

### ','와 '+'의 차이 (console.log)
```javascript
console.log("Hello,", firstName, lastName);  // , : 값 여러 개 전달, 공백 자동
console.log("Hello," + firstName + " " + lastName);  // + : 하나의 문자열로 합침
```
⚠️ `,`와 `+`를 한 곳에 섞어 쓰면 안됨

### number + string 연산: Python과 차이점
| 코드 | JavaScript | Python |
|---|---|---|
| "10" + 1 | 101 (숫자를 문자열로 **자동변환**) |  ❌ TypeError |
| 10 + "5" | 105 | ❌ TypeError |

```javascript
console.log("10" + 1);   // 101
console.log(10 + "5");   // 105
```
- JavaScript는 **타입 변환이 자동으로** 일어나서 에러 없이 결과가 출력되어 실수를 알아차리기 어려우니 주의해야 한다.
- 숫자로 계산하려면 " "안의 숫자로 직접 바꿔줘야 한다.
- '-', '*', '/' 는 반대로 문자열을 숫자로 바꿔야 한다. "
```javascript
// '-', '*', '/' 는 숫자에만 사용하는 연산기호로 숫자로 계산한다
console.log("10" + 1);          // "101"
console.log("10" - 1);          // 9
console.log(typeof ("10" - 1)); // "number"
console.log("10" - "3");        // 7
console.log("5" * "4");         // 20
```

---

### 7. JavaScript의 조건문
```javascript
if (조건식) {
    // 조건이 true일 때 실행
} else if (다른 조건식) {
    // 앞 조건이 false이고, 이 조건이 true일 때 실행
} else {
    // 모든 조건이 false일 때 실행
}
```

### if 
```javascript
let age = 20;

if (age >= 19) {
    console.log("성인");
}
```

### else if
```javascript
let operator = "+";
let a = 10;
let b = 5;

if (operator === "+") {
    console.log(a + b);
} else if (operator === "-" ) {
    console.log(a - b);
} else if (operator === "*") {
    console.log(a * b);
} else if (operator === "/") {
    console.log(a / b);
} else {
    console.log("지원하지 않는 연산자입니다.")
}
```

### else
```javascript
if (age >= 19) {
    console.log("성인")
} else {
    console.log("미성년자")
}
```

### 파이썬과 다른 점
| | Python | JavaScript |
|---|---|---|
| 조건 감싸기 | if age >= 19: | if (age >=19 ) {} |
| 실행 범위 | 들여쓰기 | {} 블록 |
| 중간 조건 | elif | else if |

### 조건문 특징: truthy / falsy
- 조건식의 결과는 boolean으로 평가된다
- 값 자체도 조건식으로 쓸 수 있다

| 구분 | 값 |
|---|---|
| **falsy** (6개 고정) | false, 0, "", null, undefined, naN |
| **truthy** | falsy를 제외한 모든 값 |

⚠️ 헷갈리는 truthy
- 빈 배열 [], 빈 객체 {} -> **truthy**
- 문자열 "0" -> 숫자 0이 아니라서 **truthy**

---

## 8. JavaScript의 반복문

### for
```javascript
for (초기값; 조건식; 증가식) {
    // 반복 실행
}
```

```javascript
for (let i = 0; i < 5; i++) {
    console.log(i) 
} // 출력결과: 0, 1, 2, 3, 4, 5
```
- 'i++'는 'i = i + 1'이다
- 순서: ① 초기값 → ② 조건 확인 → ③ 실행 → ④ 증가 → ② 조건 확인
- 파이썬의 'for i in range(5):'와 같은 결과이다

### while
조건이 ture인 동안 반복한다
```javascript
let i = 0;

while (i < 3) {
    console.log(i); // 0, 1, 2
    i++;            // ⚠️ 이 줄이 없으면 무한 루프!
}
```

### 반복문 핵심 포인트
- 조건이 false가 되면 종료
- **무한 루프 주의** (조건이 계속 true면 끝나지 않음)
- 반복 횟수가 정해져 있으면 **'for' 권장**
- break: 반복 즉시 종료 / continue: 이번 회차만 건너뛰기

---

## 9. JavaScript의 배열 (Array)

### array 사용법
- 여러 값을 하나로 묶은 자료형 (파이썬의 **list**)
- **순서(index)**가 있음 (0부터 시작)
- 요소로 서로 다른 타입을 가질 수 있음

```javascript
let numbers = [10, 20, 30];

console.log(numbers[0]);     // 10        (첫 번째 값)
console.log(numbers.at(-1)); // 30
console.log(numbers[3]);     // undefined (없는 인덱스 → 에러가 아니라 undefined)
console.log(numbers.length); // 3         (길이) 
```
> ⚠️ number[-1]은 파이썬처럼 슬라이싱되지 않고 undefined로 출력됨. 마지막 값은 **.at(-1)**로 작성해야함

### array의 활용: 순회 (값을 하나씩 꺼내기)

**① `for...of`: 값만 필요할 때** ✅ 가장 많이 씀
```javascript
let scores = [80, 90, 70];

for (const score of scores) {
    console.log(score);   // 출력결과: 80, 90, 70
}
```
⚠️ 배열에는 `in`이 아니라 **`of`**를 쓴다. (`for...in`은 인덱스가 나옴)

**② `entries()`: 인덱스 + 값 둘 다 필요할 때**
```javascript
let scores = [80, 90, 70];

for (const [i, score] of scores.entries()) {
    console.log(i, score);  // 출력결과: 0 80 / 1 90 / 2 70
}
```
- 파이썬의 'for i, score in enumerate(scores):'와 같다

**③ for문 + index**
```javascript
let scores = [80, 90, 70];

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i])
}
```

**④ `forEach`**
```javascript
let scores = [80, 90, 70];

scores.forEach(score => {
    console.log(score);
});
// 출력결과
// 80
// 90
// 70
```

```
scores.forEach(  score => { console.log(score); }  );
──────┬──────    ──┬──    ──────────┬──────────
  배열의 값을      값을 담을     값마다 할 일
  하나씩 꺼내라    변수 이름
```

### array의 활용: 자주 쓰는 메서드
| 메서드 | 뜻 | 예시 (let arr = [1, 2, 3]) |
|---|---|---|
| push(값) | 끝에 추가 | arr.push(4) → [1, 2, 3, 4] |
| pop() | 끝에서 제거 | arr.pop() → [1, 2] |
| includes(값) | 포함 여부 | arr.includes(2) → true |
| indexOf(값) | 위치 찾기 | arr.indexOf(3) → 2 |
| join(구분자) | 문자열로 합치기 | arr.join("-") → "1-2-3" |

### 예시: 배열 합계 구하기
```javascript
let numbers = [10, 20, 30, 40];
let sum = 0;

for (const num of numbers) {
    sum += num;   // sum = sum + num
}

console.log(sum)  // 100
```

---

## 10. JavaScript의 객체 자료형 (Object)

- 여러 값을 **이름(key)**으로 묶은 자료형 (파이썬의 **딕셔너리**)
- key: value 쌍으로 저장

| 배열 | 객체 |
|---|---|
| **순서**가 중요한 데이터 | **의미 있는 이름**이 중요한 데이터 |
| [10, 20, 30] | {name: "Alex", age: 20} |

### object 선언 방법
```javascript
let user = {
    name: "Alex",
    age:20,
    email: "alex@example.com",
};
```
- 파이썬의 딕셔너리와 달리 **key에 따옴표가 없어도** 된다
- 마지막 속성 뒤의 ','는 있어도 괜찮다

### object 다루는 방법

**① 속성 읽기**
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

console.log(user.name);   // "Alex"  ← 점 표기법 (주로 사용)
console.log(user["age"]); // 20      ← 대괄호 표기법 (key가 변수일 때)
console.log(user.phone)   // undefined (없는 속성)
```

**② 속성 추가하기**
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

user.phone = "012-3456-7890"; // 없는 key에 값을 넣으면 추가
console.log(user); // { name: "Alex", age: 20, email: "alex@example.com", phone: "012-3456-7890" }
```

**③ 속성 수정하기**
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

user.age = 21;         // 있는 key에 값을 넣으면 수정
console.log(user.age)  // 21
```

> 💡 const user = {...}로 선언해도 **속성 추가·수정·제거는 가능**, const는 user = { }처럼 **변수 자체를 다시 대입하는 것**만 막음

**④ 속성 제거하기**
\
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

delete user.email;
console.log(user.email); // undefined
```

**⑤ 속성이 객체에 존재하는지 확인하기 (`in`)**
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

console.log("name" in user);    // true
console.log("email" in user);   // false (위에서 제거함)
```
- key는 **따옴표로 감싼 문자열**로 써야 함. (`"name" in user`)
- 파이썬의 `"name" in user` (dict)와 같아요.

### 객체 순회 (`for...in`)
```javascript
let user = {
    name: "Alex",
    age: 20,
    email: "alex@example.com",
};

for (const key in user) {
    console.log(key, user[key]);
}
// name Alex
// age 21
// phone 012-3456-7890
```
- 객체는 **`in`**으로 key를 꺼내요. 값은 `user[key]`로 읽어요.
- ⚠️ 여기서는 `user.key`가 아니라 **`user[key]`**를 써야 해요. (`user.key`는 "key"라는 이름의 속성을 찾음)

### 배열은 `of`, 객체는 `in`
| | 문법 | 꺼내지는 것 |
|---|---|---|
| 배열 | `for (const x of arr)` | 값 |
| 객체 | `for (const key in obj)` | key |

---

## 한눈에 보는 Python vs. JavaScript

| 항목 | Python | JavaScript |
|---|---|---|
| 변수 선언 | `age = 20` | `let age = 20;` / `const age = 20;` |
| 참/거짓 | `True` / `False` | `true` / `false` |
| 값 없음 | `None` | `null` / `undefined` |
| 몫 | `10 // 3` | `Math.floor(10 / 3)` |
| 같다 | `==` | `===` |
| 논리 | `and` / `or` / `not` | `&&` / `\|\|` / `!` |
| 문자열 포맷 | `f"Hi {name}"` | `` `Hi ${name}` `` |
| 숫자 + 문자열 | ❌ TypeError | ⚠️ 문자열로 이어붙임 |
| 조건문 | `if:` / `elif:` / `else:` | `if () {}` / `else if () {}` / `else {}` |
| 범위 | 들여쓰기 | `{ }` |
| 리스트 순회 | `for x in arr:` | `for (const x of arr) {}` |
| 마지막 값 | `arr[-1]` | `arr.at(-1)` |
| 딕셔너리 | `{"name": "Alex"}` | `{ name: "Alex" }` |
| 출력 | `print()` | `console.log()` |
| 주석 | `#` | `//` 또는 `/* */` |




```javascript
```
```javascript
```

```javascript
```

```javascript
```

```javascript
```