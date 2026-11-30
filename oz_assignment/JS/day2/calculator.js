// =========================================================
// 콘솔창 계산기 프로그램
// 사용법: 콘솔창에 start() 를 입력하고 Enter
//
// 계산 방법 (eval 없이 직접 계산)
//   1단계: 입력한 문자열을 숫자와 연산자로 나누기   "1+2*3" → [1, "+", 2, "*", 3]
//   2단계: *, / 를 먼저 계산하기                    [1, "+", 6]
//   3단계: +, - 를 왼쪽부터 계산하기                7
// =========================================================


// ---------- 1단계: 계산식 나누기 (토큰화) ----------
function tokenize(expression) {
    const tokens = [];      // 결과를 담을 배열
    let numberText = "";    // 지금 읽고 있는 숫자 글자들

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];

        // 공백은 건너뛰기
        if (char === " ") {
            continue;
        }

        // 숫자나 소수점이면 numberText에 이어 붙이기
        if ((char >= "0" && char <= "9") || char === ".") {
            numberText += char;
            continue;
        }

        // 연산자인 경우
        if (char === "+" || char === "-" || char === "*" || char === "/") {
            // 음수 처리: 맨 앞이거나 연산자 바로 뒤에 오는 "-" 는 숫자의 부호
            const isSign = char === "-" && numberText === "" &&
                (tokens.length === 0 || typeof tokens[tokens.length - 1] === "string");

            if (isSign) {
                numberText = "-";
                continue;
            }

            // 연산자 앞에 숫자가 없으면 잘못된 식 (예: "3 + * 4")
            if (numberText === "" || numberText === "-") {
                return null;
            }

            tokens.push(Number(numberText));   // 앞에서 모은 숫자 넣기
            tokens.push(char);                 // 연산자 넣기
            numberText = "";
            continue;
        }

        // 숫자, 공백, 연산자가 아닌 글자가 있으면 잘못된 식
        return null;
    }

    // 마지막 숫자 넣기 (식이 연산자로 끝나면 잘못된 식)
    if (numberText === "" || numberText === "-") {
        return null;
    }
    tokens.push(Number(numberText));

    // "1.2.3" 처럼 숫자로 바꿀 수 없는 값이 있으면 잘못된 식
    for (const token of tokens) {
        if (typeof token === "number" && Number.isNaN(token)) {
            return null;
        }
    }

    return tokens;
}


// ---------- 2단계: 곱셈, 나눗셈 먼저 계산 ----------
function calculateMulDiv(tokens) {
    const result = [tokens[0]];   // 첫 번째 숫자로 시작

    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];       // 연산자
        const number = tokens[i + 1];     // 연산자 다음 숫자

        if (operator === "*") {
            // 바로 앞 숫자와 곱해서 바꿔 넣기
            result[result.length - 1] = result[result.length - 1] * number;
        } else if (operator === "/") {
            if (number === 0) {
                return null;              // 0으로 나누기
            }
            result[result.length - 1] = result[result.length - 1] / number;
        } else {
            // + 또는 - 는 다음 단계에서 계산하도록 그대로 두기
            result.push(operator, number);
        }
    }

    return result;
}


// ---------- 3단계: 덧셈, 뺄셈 계산 ----------
function calculateAddSub(tokens) {
    let total = tokens[0];

    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const number = tokens[i + 1];

        if (operator === "+") {
            total = total + number;
        } else {
            total = total - number;
        }
    }

    return total;
}


// ---------- 전체 계산 ----------
function calculate(expression) {
    const tokens = tokenize(expression);
    if (tokens === null) {
        return { error: "계산식이 올바르지 않습니다. 숫자와 +, -, *, / 만 사용하세요." };
    }

    const afterMulDiv = calculateMulDiv(tokens);
    if (afterMulDiv === null) {
        return { error: "0으로 나눌 수 없습니다." };
    }

    const result = calculateAddSub(afterMulDiv);

    // 0.1 + 0.2 = 0.30000000000000004 같은 소수 오차 정리
    return { value: Math.round(result * 1e10) / 1e10 };
}


// ---------- 실행 함수: 콘솔에서 start() 입력 ----------
function start() {
    const expression = prompt("계산식을 입력하세요. (예: 1 + 1 * 4)");

    // 취소를 누르면 null, 아무것도 안 쓰면 "" 가 들어옴
    if (expression === null || expression.trim() === "") {
        console.log("계산을 취소했습니다.");
        return;
    }

    const answer = calculate(expression);

    if (answer.error) {
        console.log(`오류: ${answer.error}`);
    } else {
        console.log(`결과: ${answer.value}`);
    }
}