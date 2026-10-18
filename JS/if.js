// 조건문 (conditional statement)

let age = 20

if (age >= 19) {
    console.log("t성인입니다.");
} else if {
    console.log("어린이입니다.");
} else {
    console.log("미성년자입니다.");
}

if (age > 8) {
    console.log("어린이가 아닙니다.");
}

// truthy: true로 취급되는 값달
// falsy : false로 취급되는 값들
// false, 0, "", null, undefined, naN

if ("0") {
    console.log("성인입니다.")
}

let selectedUser = null;

if (selectedUser) {
    console.log("축하합니다. 당첨입니다.");
} else {
    console.log("아쉽네요. 다음 기회에")
}