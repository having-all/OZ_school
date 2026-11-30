# JavaScript DOM 조작법 정리

---

## 1. DOM(Document Object Model)이란?

브라우저가 HTML 문서를 읽은 뒤, JavaScript가 다룰 수 있도록 **객체로 바꿔 만든 나무(tree) 구조**예요.

```html
<body>
    <div class="calculator">
        <input id="display">
        <button class="number">7</button>
    </div>
</body>
```

```
document
 └─ html
     └─ body
         └─ div.calculator
             ├─ input#display
             └─ button.number  ("7")
```

- HTML 태그 하나하나가 **노드(node)**, 즉 객체가 돼요.
- JavaScript는 이 객체를 **찾고 → 읽고 → 바꾸면서** 화면을 변경해요.
- HTML 파일 자체를 고치는 게 아니라, 브라우저 메모리 속 **DOM을 바꾸는 것**이에요. 새로고침하면 원래대로 돌아와요.
- 모든 DOM의 시작점은 **`document`** 객체예요.

---

## 2. Selector(선택자)로 DOM 요소 가져오기

CSS에서 배운 선택자(`#id`, `.class`, `태그`)를 그대로 써요.

| 메서드 | 돌려주는 것 | 예시 |
|---|---|---|
| `document.querySelector("선택자")` | 조건에 맞는 **첫 번째 요소 1개** (없으면 `null`) | `document.querySelector("#display")` |
| `document.querySelectorAll("선택자")` | 조건에 맞는 **모든 요소 목록**(NodeList) | `document.querySelectorAll(".number")` |
| `document.getElementById("아이디")` | id로 1개 찾기 (`#` 없이 씀) | `document.getElementById("display")` |

```javascript
const display = document.querySelector("#display");             // id
const clearButton = document.querySelector(".clear");           // class
const numberButtons = document.querySelectorAll(".number");     // 여러 개

console.log(numberButtons.length);   // 11 (0~9, .)
```

### 가져온 요소 다루기
```javascript
display.value = "123";                 // input 값 바꾸기
button.textContent;                    // 버튼 글자 읽기 → "7"
display.style.opacity = "0.4";         // 스타일 바꾸기
powerButton.classList.add("on");       // 클래스 추가
powerButton.classList.remove("on");    // 클래스 제거
powerButton.classList.toggle("on");    // 있으면 제거, 없으면 추가
```

### 여러 요소는 반복문으로
`querySelectorAll`의 결과는 목록이라 **`forEach`나 `for...of`**로 하나씩 꺼내 써요.
```javascript
numberButtons.forEach((button) => {
    console.log(button.textContent);
});
```

⚠️ `<script>`는 `</body>` 바로 위에 두세요. HTML보다 먼저 실행되면 요소가 아직 없어서 `null`이 나와요.

---

## 3. Event란?

웹페이지에서 **일어나는 일(사건)**이에요.

| 종류 | 이벤트 이름 | 언제 |
|---|---|---|
| 마우스 | `click`, `dblclick` | 클릭, 더블클릭 |
| 마우스 | `mouseover`, `mouseout` | 요소 위에 올라감, 벗어남 |
| 마우스 | `mousemove` | 마우스가 움직일 때마다 |
| 키보드 | `keydown`, `keyup` | 키를 누름, 뗌 |
| 입력 | `input`, `change` | 입력값이 바뀜 |
| 폼 | `submit` | 폼 제출 |
| 문서 | `DOMContentLoaded` | HTML을 모두 읽음 |

---

## 4. EventListener(이벤트 리스너)

### 4-1. EventListener란?
**"특정 이벤트가 일어나면 이 함수를 실행해 줘"**라고 요소에 등록해 두는 기능이에요. 이벤트를 **기다리며 듣고(listen) 있다**가 반응한다고 해서 리스너라고 불러요.

### 4-2. 사용하는 목적, 이유
- **사용자와 상호작용**하기 위해: 버튼 클릭, 키 입력에 반응하는 화면을 만들 수 있어요.
- **HTML과 JavaScript를 분리**하기 위해: `onclick="..."`처럼 HTML 안에 코드를 섞지 않아도 돼요.
  ```html
  <!-- ❌ HTML에 JS가 섞임 -->
  <button onclick="appendNumber('7')">7</button>

  <!-- ✅ HTML은 구조만 -->
  <button class="number">7</button>
  ```
- **한 요소에 여러 기능**을 붙일 수 있어요. `onclick`은 하나만 되지만, `addEventListener`는 여러 개 등록돼요.
- **여러 요소에 한 번에** 같은 기능을 붙이기 쉬워요. 반복문과 함께 쓰면 돼요.

### 4-3. EventListener 정의하기

```javascript
요소.addEventListener("이벤트이름", 실행할함수);
```

```javascript
const clearButton = document.querySelector(".clear");

// ① 미리 만든 함수 연결 (함수 이름만, 괄호 () 없이!)
clearButton.addEventListener("click", clearDisplay);

// ② 그 자리에서 함수 만들기
clearButton.addEventListener("click", () => {
    console.log("C 버튼 클릭!");
});
```

⚠️ `addEventListener("click", clearDisplay())`처럼 **괄호를 붙이면** 등록하는 순간 바로 실행돼 버려요. 함수를 **넘기는 것**이니 이름만 써요.

리스너를 지우려면 `removeEventListener`를 써요.
```javascript
clearButton.removeEventListener("click", clearDisplay);
```

### 4-4. EventListener 응용

**① 여러 버튼에 한 번에 등록 (계산기 숫자 버튼)**
```javascript
numberButtons.forEach((button) => {
    button.addEventListener("click", () => appendNumber(button.textContent));
});
```

**② event 객체 사용하기**
리스너 함수는 첫 번째 매개변수로 **이벤트 정보(event 객체)**를 받아요.
```javascript
document.addEventListener("keydown", (event) => {
    console.log(event.key);        // 누른 키: "7", "+", "Enter" ...

    if (event.key === "Enter") {
        event.preventDefault();    // 브라우저 기본 동작 막기
        performCalculate();
    }
});
```

| 자주 쓰는 속성/메서드 | 뜻 |
|---|---|
| `event.target` | 이벤트가 일어난 요소 |
| `event.key` | 누른 키 (키보드 이벤트) |
| `event.preventDefault()` | 기본 동작 막기 (폼 제출 시 새로고침 등) |

**③ 입력값 받아서 화면에 추가하기**
```javascript
const input = document.querySelector("#name-input");
const button = document.querySelector("#add");

button.addEventListener("click", () => {
    const p = document.createElement("p");     // 새 요소 만들기
    p.textContent = `환영합니다, ${input.value}님`;
    document.body.appendChild(p);              // 화면에 붙이기
});
```

---

## 5. 마우스 감지

### 5-1. 마우스 감지란?
마우스가 요소 **위에 올라가거나, 벗어나거나, 움직이는 것**을 이벤트로 알아채는 거예요.

| 이벤트 | 언제 |
|---|---|
| `mouseover` / `mouseenter` | 마우스가 요소 위로 올라옴 |
| `mouseout` / `mouseleave` | 마우스가 요소에서 벗어남 |
| `mousemove` | 마우스가 움직일 때마다 |
| `mousedown` / `mouseup` | 마우스 버튼을 누름 / 뗌 |

`mouseenter`, `mouseleave`는 자식 요소로 이동할 때는 다시 발생하지 않아서 더 깔끔해요.

### 5-2. 마우스 감지 사용

**① 올라가면 색 바꾸기**
```javascript
const box = document.querySelector("#box");

box.addEventListener("mouseenter", () => {
    box.style.backgroundColor = "skyblue";
});

box.addEventListener("mouseleave", () => {
    box.style.backgroundColor = "";        // 원래대로
});
```

**② 마우스 좌표 보여주기**
```javascript
document.addEventListener("mousemove", (event) => {
    console.log(`x: ${event.clientX}, y: ${event.clientY}`);
});
```
- `event.clientX`, `event.clientY`: 브라우저 화면 기준 마우스 위치

💡 단순히 색만 바꾸는 건 CSS `:hover`로도 돼요. 좌표를 쓰거나, 다른 요소를 바꾸거나, 횟수를 세는 등 **로직이 필요할 때** JavaScript 마우스 이벤트를 써요.

---

## 6. 화살표 함수

### 6-1. 화살표 함수란?
`function` 키워드 대신 **`=>`(화살표)**로 함수를 짧게 쓰는 방법이에요.

```javascript
// 일반 함수
function add(a, b) {
    return a + b;
}

// 화살표 함수
const add = (a, b) => {
    return a + b;
};

// 한 줄이면 { } 와 return 생략 가능
const add = (a, b) => a + b;
```

| 모양 | 규칙 |
|---|---|
| `() => ...` | 매개변수가 없으면 빈 괄호 |
| `x => ...` | 매개변수가 1개면 괄호 생략 가능 |
| `(a, b) => ...` | 2개 이상이면 괄호 필수 |
| `(a, b) => a + b` | 한 줄이면 `{}`와 `return` 생략 → 값이 바로 반환 |
| `(a, b) => { return a + b; }` | 여러 줄이면 `{}`와 `return` 필요 |

### 6-2. 화살표 함수 사용

**① 이벤트 리스너에 바로 넣기 (가장 많이 씀)**
```javascript
enterButton.addEventListener("click", () => {
    performCalculate();
});
```

**② forEach와 함께**
```javascript
const scores = [80, 90, 70];
scores.forEach((score) => console.log(score));
```

**③ 짧은 판별 함수**
```javascript
const isOperator = (char) => char === "+" || char === "-" || char === "*" || char === "/";

console.log(isOperator("+"));   // true
console.log(isOperator("7"));   // false
```

⚠️ 화살표 함수는 자기만의 `this`가 없어요. 객체의 메서드를 만들 때는 일반 함수를 쓰는 게 안전해요. 지금 단계에서는 "이벤트 리스너와 콜백에는 화살표 함수"로 기억하면 충분해요.

---

## 한눈에 정리

```javascript
// 1. 요소 찾기 (Selector)
const button = document.querySelector(".enter");

// 2. 이벤트 등록 (EventListener) + 화살표 함수
button.addEventListener("click", (event) => {

    // 3. DOM 바꾸기
    document.querySelector("#display").value = "계산 완료";
});
```

**찾고(querySelector) → 기다리고(addEventListener) → 바꾼다(DOM 조작)**, 이 세 단계가 DOM 조작의 전부예요.