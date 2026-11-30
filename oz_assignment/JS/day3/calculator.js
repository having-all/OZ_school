// =========================================================
// QuerySelector 와 EventListener 를 활용한 계산기
//
// 1. querySelector / querySelectorAll 로 HTML 요소 가져오기
// 2. addEventListener 로 버튼 클릭에 기능 연결하기
// 3. 계산은 eval 없이 직접 (* , / 를 + , - 보다 먼저)
// =========================================================


// ---------- 1. DOM 요소 가져오기 ----------
const display = document.querySelector("#display");               // 화면
const numberButtons = document.querySelectorAll(".number");       // 숫자, 소수점 버튼들
const operatorButtons = document.querySelectorAll(".operator");   // + - * / 버튼들
const clearButton = document.querySelector(".clear");             // C 버튼
const enterButton = document.querySelector(".enter");             // Enter 버튼
const powerButton = document.querySelector(".on-off");            // ON/OFF 버튼


// ---------- 2. 상태 저장 변수 ----------
let expression = "";     // 지금까지 입력한 계산식 (예: "12+3*4")
let isPowerOn = true;    // 전원 상태
let justCalculated = false;  // 방금 Enter 로 결과를 냈는지


// ---------- 3. 화면 표시 ----------
const updateDisplay = () => {
    display.value = expression === "" ? "0" : expression;
};

// 마지막 글자가 연산자인지 확인
const isOperator = (char) => char === "+" || char === "-" || char === "*" || char === "/";


// ---------- 4. 숫자 · 소수점 입력 ----------
const appendNumber = (value) => {
    if (!isPowerOn) return;

    // 결과가 나온 직후 숫자를 누르면 새 계산 시작
    if (justCalculated) {
        expression = "";
        justCalculated = false;
    }

    if (value === ".") {
        // 지금 입력 중인 숫자 부분만 꺼내서 소수점이 이미 있는지 확인
        const parts = expression.split(/[+\-*/]/);
        const currentNumber = parts[parts.length - 1];

        if (currentNumber.includes(".")) return;   // 소수점은 한 번만
        if (currentNumber === "") value = "0.";     // ".5" 대신 "0.5"
    }

    expression += value;
    updateDisplay();
};


// ---------- 5. 연산자 입력 ----------
const appendOperator = (operator) => {
    if (!isPowerOn) return;
    justCalculated = false;

    const lastChar = expression[expression.length - 1];

    // 맨 처음에는 "-" (음수) 만 허용
    if (expression === "") {
        if (operator === "-") {
            expression = "-";
            updateDisplay();
        }
        return;
    }

    // 연산자를 연달아 누르면 마지막 연산자를 바꿔 끼우기 (예: "3+" → "3*")
    if (isOperator(lastChar)) {
        if (expression.length === 1) return;     // "-" 하나만 있을 때는 바꾸지 않음
        expression = expression.slice(0, -1) + operator;
    } else {
        expression += operator;
    }

    updateDisplay();
};


// ---------- 6. 계산 (eval 사용하지 않음) ----------
// "12+3*4" → [12, "+", 3, "*", 4]
const tokenize = (text) => {
    const tokens = [];
    let numberText = "";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        // 맨 앞 "-" 또는 연산자 바로 뒤 "-" 는 음수 부호
        const isSign = char === "-" && numberText === "" &&
            (tokens.length === 0 || typeof tokens[tokens.length - 1] === "string");

        if (isOperator(char) && !isSign) {
            tokens.push(Number(numberText), char);
            numberText = "";
        } else {
            numberText += char;
        }
    }
    tokens.push(Number(numberText));
    return tokens;
};

const calculate = (text) => {
    const tokens = tokenize(text);

    // 1단계: * , / 먼저
    const stack = [tokens[0]];
    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const number = tokens[i + 1];

        if (operator === "*") {
            stack[stack.length - 1] *= number;
        } else if (operator === "/") {
            if (number === 0) return null;        // 0으로 나누기
            stack[stack.length - 1] /= number;
        } else {
            stack.push(operator, number);
        }
    }

    // 2단계: + , - 왼쪽부터
    let total = stack[0];
    for (let i = 1; i < stack.length; i += 2) {
        total = stack[i] === "+" ? total + stack[i + 1] : total - stack[i + 1];
    }

    // 0.1 + 0.2 같은 소수 오차 정리
    return Math.round(total * 1e10) / 1e10;
};

const performCalculate = () => {
    if (!isPowerOn || expression === "") return;

    // 식이 연산자로 끝나면 마지막 연산자는 무시 (예: "3+4+" → "3+4")
    let text = expression;
    if (isOperator(text[text.length - 1])) {
        text = text.slice(0, -1);
    }
    if (text === "" || text === "-") return;

    const result = calculate(text);

    if (result === null || Number.isNaN(result)) {
        display.value = "Error";
        expression = "";
    } else {
        expression = String(result);
        updateDisplay();
    }
    justCalculated = true;
};


// ---------- 7. 지우기 ----------
const clearDisplay = () => {
    if (!isPowerOn) return;
    expression = "";
    justCalculated = false;
    updateDisplay();
};


// ---------- 8. 전원 ON / OFF ----------
const togglePower = () => {
    isPowerOn = !isPowerOn;
    powerButton.classList.toggle("on", isPowerOn);   // 켜지면 초록색 (CSS .on-off.on)

    expression = "";
    justCalculated = false;

    if (isPowerOn) {
        display.style.opacity = "1";
        updateDisplay();
    } else {
        display.value = "";
        display.style.opacity = "0.4";               // 꺼진 화면처럼 어둡게
    }
};


// ---------- 9. 이벤트 리스너 연결 ----------
// 숫자 버튼: 버튼에 적힌 글자(textContent)를 그대로 입력
numberButtons.forEach((button) => {
    button.addEventListener("click", () => appendNumber(button.textContent));
});

// 연산자 버튼
operatorButtons.forEach((button) => {
    button.addEventListener("click", () => appendOperator(button.textContent));
});

clearButton.addEventListener("click", clearDisplay);
enterButton.addEventListener("click", performCalculate);
powerButton.addEventListener("click", togglePower);


// ---------- 10. (응용) 키보드로도 입력하기 ----------
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if ((key >= "0" && key <= "9") || key === ".") {
        appendNumber(key);
    } else if (isOperator(key)) {
        appendOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();      // 포커스된 버튼이 한 번 더 눌리는 것 방지
        performCalculate();
    } else if (key === "Escape") {
        clearDisplay();                       // Esc: 전체 지우기
    } else if (key === "Backspace" && isPowerOn) {
        expression = expression.slice(0, -1); // Backspace: 한 글자 지우기
        justCalculated = false;
        updateDisplay();
    }
});


// 처음 화면 표시
updateDisplay();