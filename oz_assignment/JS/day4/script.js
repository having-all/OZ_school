// =========================================================
// 실시간 암호화폐 가격 변동 추적기
//
// [최소 구현 기능]
// 1. 1초마다 Binance API에 GET 요청 → 목록 실시간 업데이트 (USDT 항목만)
// 2. 암호화폐 검색
// 3. LocalStorage를 활용한 관심항목 추가
// 4. 전체보기 / 관심항목 탭 분리
//
// [추가 기능]
// - 가격이 오르면 빨강, 내리면 파랑으로 잠깐 깜빡임
// - 마지막 업데이트 시간 표시, 오류가 나도 계속 다시 시도
// =========================================================


// ---------- 1. 설정값 ----------
const API_URL = "https://api4.binance.com/api/v3/ticker/24hr";
const STORAGE_KEY = "favoriteCoins";   // LocalStorage에 저장할 이름
const INTERVAL = 1000;                 // 1초


// ---------- 2. DOM 요소 가져오기 ----------
const coinList = document.querySelector("#coin-list");
const searchInput = document.querySelector("#search");
const tabButtons = document.querySelectorAll(".tab");
const statusText = document.querySelector("#status");
const emptyText = document.querySelector("#empty");
const favCount = document.querySelector("#fav-count");


// ---------- 3. 상태 저장 ----------
let currentTab = "all";     // "all" 또는 "favorites"
let keyword = "";           // 검색어
const rows = {};            // { "BTCUSDT": { tr, cells, lastPrice }, ... }


// ---------- 4. LocalStorage: 관심항목 불러오기 / 저장하기 ----------
const loadFavorites = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];   // 문자열 → 배열
};

const saveFavorites = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));   // 배열 → 문자열
};

let favorites = loadFavorites();   // 예: ["BTCUSDT", "ETHUSDT"]


// ---------- 5. 숫자 보기 좋게 바꾸기 ----------
const formatPrice = (value) => {
    const price = Number(value);

    // 가격이 클수록 소수점 자리를 줄이기
    let digits = 8;
    if (price >= 1000) digits = 2;
    else if (price >= 1) digits = 4;
    else if (price >= 0.01) digits = 6;

    return price.toLocaleString("en-US", { maximumFractionDigits: digits });
};

const formatPercent = (value) => {
    const percent = Number(value);
    const sign = percent > 0 ? "+" : "";
    return `${sign}${percent.toFixed(2)}%`;
};


// ---------- 6. 표의 한 줄(행) 만들기 ----------
const createRow = (symbol) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td><button class="star" data-symbol="${symbol}" aria-label="${symbol} 관심항목">★</button></td>
        <td class="symbol">${symbol}</td>
        <td class="num price"></td>
        <td class="num change"></td>
        <td class="num high"></td>
        <td class="num low"></td>
    `;
    coinList.appendChild(tr);

    rows[symbol] = {
        tr: tr,
        star: tr.querySelector(".star"),
        price: tr.querySelector(".price"),
        change: tr.querySelector(".change"),
        high: tr.querySelector(".high"),
        low: tr.querySelector(".low"),
        lastPrice: null,
    };

    updateStar(symbol);
};


// ---------- 7. 행의 내용 업데이트 ----------
const updateRow = (coin) => {
    const row = rows[coin.symbol];
    const price = Number(coin.lastPrice);
    const percent = Number(coin.priceChangePercent);

    row.price.textContent = formatPrice(coin.lastPrice);
    row.high.textContent = formatPrice(coin.highPrice);
    row.low.textContent = formatPrice(coin.lowPrice);

    // 24시간 변동률: 오르면 빨강, 내리면 파랑
    row.change.textContent = formatPercent(coin.priceChangePercent);
    row.change.classList.toggle("up", percent > 0);
    row.change.classList.toggle("down", percent < 0);

    // 직전 1초보다 가격이 바뀌었으면 깜빡임
    if (row.lastPrice !== null && price !== row.lastPrice) {
        const flashClass = price > row.lastPrice ? "flash-up" : "flash-down";
        row.price.classList.remove("flash-up", "flash-down");
        void row.price.offsetWidth;          // 애니메이션을 처음부터 다시 시작하게 하는 요령
        row.price.classList.add(flashClass);
    }
    row.lastPrice = price;
};


// ---------- 8. 별(관심) 표시 ----------
const updateStar = (symbol) => {
    const isFavorite = favorites.includes(symbol);
    rows[symbol].star.classList.toggle("on", isFavorite);
    rows[symbol].star.textContent = isFavorite ? "★" : "☆";
};

const toggleFavorite = (symbol) => {
    if (favorites.includes(symbol)) {
        favorites = favorites.filter((item) => item !== symbol);   // 빼기
    } else {
        favorites.push(symbol);                                     // 넣기
    }
    saveFavorites();
    updateStar(symbol);
    applyFilter();
};


// ---------- 9. 검색어 + 탭에 맞는 행만 보이기 ----------
const applyFilter = () => {
    let visibleCount = 0;

    for (const symbol in rows) {
        const matchSearch = symbol.includes(keyword);
        const matchTab = currentTab === "all" || favorites.includes(symbol);
        const isVisible = matchSearch && matchTab;

        rows[symbol].tr.hidden = !isVisible;
        if (isVisible) visibleCount++;
    }

    favCount.textContent = favorites.length;

    // 보여줄 항목이 없을 때 안내 문구
    if (visibleCount === 0 && Object.keys(rows).length > 0) {
        emptyText.textContent = currentTab === "favorites" && favorites.length === 0
            ? "아직 관심항목이 없어요. 전체보기에서 ☆를 눌러 추가해 보세요."
            : "검색 결과가 없어요.";
        emptyText.hidden = false;
    } else {
        emptyText.hidden = true;
    }
};


// ---------- 10. API 요청 (1초마다) ----------
const fetchPrices = async () => {
    try {
        const response = await fetch(API_URL);          // GET 요청
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();

        // USDT 항목만 + 거래가 멈춘 코인(가격 0) 제외
        const usdtCoins = data.filter((coin) =>
            coin.symbol.endsWith("USDT") && Number(coin.lastPrice) > 0
        );

        usdtCoins.forEach((coin) => {
            if (!rows[coin.symbol]) {
                createRow(coin.symbol);     // 처음 보는 코인이면 행 만들기
            }
            updateRow(coin);
        });

        applyFilter();

        const time = new Date().toLocaleTimeString("ko-KR");
        statusText.textContent = `마지막 업데이트: ${time} · USDT ${usdtCoins.length}개`;
        statusText.classList.remove("error");
    } catch (error) {
        statusText.textContent = `가격 정보를 불러오지 못했어요. 다시 시도하는 중... (${error.message})`;
        statusText.classList.add("error");
    } finally {
        // 응답이 끝난 뒤 1초 후 다시 요청 (요청이 겹치지 않도록 setInterval 대신 setTimeout)
        setTimeout(fetchPrices, INTERVAL);
    }
};


// ---------- 11. 이벤트 리스너 ----------
// 검색: 입력할 때마다 바로 필터
searchInput.addEventListener("input", () => {
    keyword = searchInput.value.trim().toUpperCase();   // btc → BTC
    applyFilter();
});

// 탭 전환
tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        tabButtons.forEach((tab) => tab.classList.remove("active"));
        button.classList.add("active");
        currentTab = button.dataset.tab;      // data-tab="all" / "favorites"
        applyFilter();
    });
});

// 별 클릭: 행이 수백 개라 tbody 하나에 리스너를 달고, 누른 대상을 확인 (이벤트 위임)
coinList.addEventListener("click", (event) => {
    const star = event.target.closest(".star");
    if (star) {
        toggleFavorite(star.dataset.symbol);
    }
});


// ---------- 12. 시작 ----------
favCount.textContent = favorites.length;
fetchPrices();