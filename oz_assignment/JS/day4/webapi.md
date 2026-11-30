# Web API 정리

> OZ코딩스쿨 AI 헬스케어 7기 · JavaScript 4일차 선택 과제
> 예시 코드 일부는 같은 폴더의 암호화폐 추적기(`script.js`)에서 가져왔어요.

---

## 1. Web API

### 1-1. Web API의 정의

**브라우저가 JavaScript에게 제공하는 기능 모음**이에요.

JavaScript 언어 자체에는 변수, 조건문, 반복문, 함수 같은 **기본 문법**만 들어 있어요. 화면을 바꾸거나, 서버에서 데이터를 받아오거나, 시간을 재는 기능은 **브라우저가 따로 만들어서** JavaScript가 쓸 수 있게 열어 준 거예요. 이것을 Web API라고 해요.

```
JavaScript (언어)            Web API (브라우저가 제공)
─────────────────           ─────────────────────────
let, const, if, for   +     document, addEventListener,
function, 배열, 객체          setTimeout, localStorage, fetch ...
```

- **API**(Application Programming Interface)는 "프로그램끼리 기능을 주고받는 창구"라는 뜻이에요.
- 그래서 `document`, `localStorage` 같은 것은 **브라우저에서는 되지만 Node.js에서는 안 돼요.** Node.js는 브라우저가 아니니까요.

💡 "API"는 서버가 데이터를 주는 창구(예: Binance API)를 뜻하기도 해요. 이번 과제의 `https://api4.binance.com/api/v3/ticker/24hr`가 그런 **서버 API**이고, 그걸 불러오는 데 쓰는 `fetch`가 **Web API**예요.

### 1-2. Web API의 예시

| 분류 | 하는 일 | 대표 기능 |
|---|---|---|
| **DOM API** | HTML 요소 찾기, 바꾸기 | `document.querySelector`, `createElement` |
| **Event API** | 클릭, 입력 등에 반응 | `addEventListener` |
| **Timer API** | 일정 시간 뒤 / 반복 실행 | `setTimeout`, `setInterval` |
| **Storage API** | 브라우저에 데이터 저장 | `localStorage`, `sessionStorage` |
| **Fetch API** | 서버와 데이터 주고받기 | `fetch` |
| 기타 | 위치, 알림, 클립보드 등 | `navigator.geolocation`, `Notification`, `navigator.clipboard` |

---

## 2. DOM API

HTML 문서를 객체(DOM)로 다루는 기능이에요.

```javascript
// 찾기
const coinList = document.querySelector("#coin-list");
const tabs = document.querySelectorAll(".tab");

// 만들기 → 붙이기
const tr = document.createElement("tr");
tr.innerHTML = `<td>BTCUSDT</td><td>76,961.41</td>`;
coinList.appendChild(tr);

// 바꾸기
statusText.textContent = "마지막 업데이트: 오후 4:58:31";
row.change.classList.add("up");      // 클래스 추가 → CSS로 빨간색
tr.hidden = true;                     // 숨기기
```

| 기능 | 뜻 |
|---|---|
| `querySelector` / `querySelectorAll` | 요소 1개 / 여러 개 찾기 |
| `createElement` | 새 요소 만들기 |
| `appendChild` / `remove` | 붙이기 / 지우기 |
| `textContent` / `innerHTML` | 글자 / HTML 바꾸기 |
| `classList.add / remove / toggle` | 클래스 조작 |
| `dataset` | `data-*` 속성 읽기 (`data-tab="all"` → `button.dataset.tab`) |

---

## 3. Event API

사용자의 행동(클릭, 입력, 키보드 등)에 반응하는 기능이에요.

```javascript
// 검색창에 입력할 때마다 실행
searchInput.addEventListener("input", () => {
    keyword = searchInput.value.trim().toUpperCase();
    applyFilter();
});
```

### 이벤트 위임 (응용)
행이 수백 개일 때 별 버튼마다 리스너를 다는 대신, **부모(tbody) 하나에만** 달고 무엇을 눌렀는지 확인하는 방법이에요.
```javascript
coinList.addEventListener("click", (event) => {
    const star = event.target.closest(".star");   // 누른 곳에서 가장 가까운 .star
    if (star) {
        toggleFavorite(star.dataset.symbol);
    }
});
```
- 나중에 새로 생긴 행에도 자동으로 적용돼서, 실시간으로 행이 늘어나는 목록에 특히 좋아요.

---

## 4. Timer API

**시간**을 다루는 기능이에요.

| 기능 | 뜻 |
|---|---|
| `setTimeout(함수, ms)` | ms 뒤에 **한 번** 실행 |
| `setInterval(함수, ms)` | ms마다 **반복** 실행 |
| `clearTimeout(id)` / `clearInterval(id)` | 예약 취소 |

```javascript
// 3초 뒤 한 번
setTimeout(() => console.log("3초 지남"), 3000);

// 1초마다 반복, 5초 뒤 멈추기
const id = setInterval(() => console.log("tick"), 1000);
setTimeout(() => clearInterval(id), 5000);
```

### 이번 과제에서 setInterval 대신 setTimeout을 쓴 이유
```javascript
const fetchPrices = async () => {
    try {
        // ... 요청과 화면 업데이트
    } finally {
        setTimeout(fetchPrices, 1000);   // 응답이 끝난 뒤 1초 후 다시 요청
    }
};
```
- `setInterval`은 응답이 늦어도 1초마다 **무조건** 새 요청을 보내서, 요청이 겹칠 수 있어요.
- `setTimeout`을 끝에서 다시 거는 방식은 **응답을 받은 다음** 1초를 기다려서 요청이 겹치지 않아요.

💡 `1000`은 밀리초(ms) 단위예요. 1000ms = 1초.

---

## 5. Storage API

브라우저에 데이터를 **저장**하는 기능이에요. 새로고침해도 남아 있어요.

| | `localStorage` | `sessionStorage` |
|---|---|---|
| 유지 기간 | 직접 지울 때까지 **계속** | **탭을 닫으면** 사라짐 |
| 용도 | 관심항목, 설정 등 | 잠깐 쓰는 임시 값 |

| 메서드 | 뜻 |
|---|---|
| `setItem(키, 값)` | 저장 |
| `getItem(키)` | 읽기 (없으면 `null`) |
| `removeItem(키)` | 하나 지우기 |
| `clear()` | 전부 지우기 |

### ⚠️ 문자열만 저장돼요 → JSON으로 변환
배열이나 객체는 그대로 넣으면 `"BTCUSDT,ETHUSDT"`처럼 망가져요. **`JSON.stringify`로 문자열로 바꿔 저장**하고, **`JSON.parse`로 다시 배열로** 바꿔 읽어요.

```javascript
const STORAGE_KEY = "favoriteCoins";

// 저장: 배열 → 문자열
localStorage.setItem(STORAGE_KEY, JSON.stringify(["BTCUSDT", "NEOUSDT"]));

// 읽기: 문자열 → 배열 (없으면 빈 배열)
const saved = localStorage.getItem(STORAGE_KEY);
const favorites = saved ? JSON.parse(saved) : [];
```

💡 저장된 값은 개발자 도구(`F12`) → **Application** 탭 → **Local Storage**에서 확인할 수 있어요.

---

## 6. Fetch API

**서버에 요청을 보내고 응답을 받는** 기능이에요. 페이지를 새로고침하지 않고 데이터만 가져올 수 있어요.

### 기본 모양
```javascript
fetch(주소)                     // 1. 요청 보내기 (기본은 GET)
    .then((response) => response.json())   // 2. 응답을 JSON(객체/배열)으로 변환
    .then((data) => console.log(data))     // 3. 데이터 사용
    .catch((error) => console.log(error)); // 실패했을 때
```

### async / await 로 쓰기 (더 읽기 쉬움)
```javascript
const fetchPrices = async () => {
    try {
        const response = await fetch("https://api4.binance.com/api/v3/ticker/24hr");
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);    // 404, 500 같은 실패
        }
        const data = await response.json();

        // USDT 항목만 남기기
        const usdtCoins = data.filter((coin) => coin.symbol.endsWith("USDT"));
        console.log(usdtCoins[0]);
        // { symbol: "BTCUSDT", lastPrice: "76961.41", priceChangePercent: "0.23", ... }
    } catch (error) {
        console.log("불러오기 실패:", error.message);
    }
};
```

| 용어 | 뜻 |
|---|---|
| `async` | 이 함수 안에서 `await`를 쓰겠다는 표시 |
| `await` | 응답이 올 때까지 **기다렸다가** 다음 줄 실행 |
| `response.ok` | 성공(200번대)이면 `true` |
| `response.json()` | 응답 내용을 JavaScript 배열·객체로 변환 |
| `try / catch` | 오류가 나도 프로그램이 멈추지 않게 처리 |

### 왜 기다려야 할까? (비동기)
서버에서 데이터가 오는 데는 시간이 걸려요. JavaScript는 기다리는 동안 멈추지 않고 다른 일을 계속하는데, 이걸 **비동기**라고 해요. 그래서 `await`(또는 `.then`)로 "데이터가 오면 그때 이어서 해 줘"라고 알려 줘야 해요.

### ⚠️ API 값은 문자열로 올 때가 많아요
Binance API의 가격은 `"76961.41"`처럼 **문자열**이에요. 계산하거나 비교하려면 `Number()`로 바꿔야 해요. 2일차에 배운 "문자열 + 숫자" 주의점과 같은 이야기예요.
```javascript
Number(coin.lastPrice) > 0       // ✅ 숫자로 비교
```

---

## 한눈에 정리: 이번 과제에 쓰인 Web API

| Web API | 과제에서 한 일 |
|---|---|
| **Fetch API** | Binance에서 가격 데이터 받기 |
| **Timer API** | 1초마다 다시 요청 (`setTimeout`) |
| **DOM API** | 표의 행 만들기, 가격 바꾸기, 숨기기 |
| **Event API** | 검색 입력, 탭 클릭, 별 클릭 |
| **Storage API** | 관심항목을 `localStorage`에 저장 |