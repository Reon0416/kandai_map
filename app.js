const STORAGE_KEY = "akimeshi-map-v2";
const MAP_IMAGE_URL = "./assets/kandai-map.jpg";
const MAP_SOURCE_URL = "https://www.google.com/maps/@34.7733218,135.5073553,171m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI2MDYwMS4wIKXMDSoASAFQAw%3D%3D";

// Calibrate these values to the exact edges of assets/kandai-map.jpg.
// User coordinates are used only in the browser and are never saved.
const MAP_BOUNDS = {
  north: 34.774255,
  south: 34.771655,
  west: 135.50454,
  east: 135.51054
};

let mapImageAvailable = false;

const seedStores = [
  {
    id: "kirin",
    name: "きりん",
    latitude: 34.7701,
    longitude: 135.5061,
    genre: "定食",
    overview: "関大前で学生人気の高い定食・丼系の店。ボリュームが多く、昼休みは混みやすい。1人でも入りやすく、授業終わりの利用も多い。",
    priceMin: 650,
    priceMax: 900,
    averagePrice: 780,
    openingHours: "11:00〜21:30",
    waitTime: 10,
    lastUpdatedAt: "12:15",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%8D%E3%82%8A%E3%82%93+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: true,
    studentDiscountDescription: "学生証提示で大盛り無料",
    studentDiscountCondition: "平日ランチのみ",
    studentIdRequired: true,
    totalSeats: 24,
    counterSeats: 8,
    tableSeats: 16,
    seatNotes: "4人席が中心。昼は相席になることあり。",
    takeoutAvailable: true,
    takeoutNotes: "丼もの・弁当メニューのみ対応",
    payments: ["現金", "PayPay"],
    tips: ["「きりんで」と注文すると温玉がつく", "12:15を過ぎると混みやすい", "ご飯少なめも注文できる"],
    menus: [
      { name: "からあげ定食", price: 750, description: "ボリュームがあり昼休みに人気。", isRecommended: true },
      { name: "チキン南蛮定食", price: 800, description: "甘酢とタルタルが定番。", isRecommended: true },
      { name: "カレー", price: 650, description: "急いでいる日に早い。", isRecommended: false }
    ],
    quietTimes: ["火曜 13:30以降", "木曜 14:00以降"],
    rank: 3,
    distanceMinutes: 4,
    x: 42,
    y: 43
  },
  {
    id: "menya-maru",
    name: "ラーメン 豚福 関大前",
    latitude: 34.773514281988,
    longitude: 135.50697086963,
    mapX: 40.5,
    mapY: 28.5,
    genre: "ラーメン",
    overview: "大阪府吹田市千里山東1-14-12のラーメン店。画像マップ上の基準店舗として緯度経度を記録しています。",
    priceMin: 750,
    priceMax: 1050,
    averagePrice: 880,
    openingHours: "11:00〜22:00",
    waitTime: 15,
    lastUpdatedAt: "12:18",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3%20%E8%B1%9A%E7%A6%8F%20%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: false,
    studentDiscountDescription: "",
    studentDiscountCondition: "",
    studentIdRequired: false,
    totalSeats: 18,
    counterSeats: 12,
    tableSeats: 6,
    seatNotes: "少人数向け。",
    takeoutAvailable: false,
    takeoutNotes: "",
    payments: ["現金", "交通系IC"],
    tips: ["油そばは提供が早い", "雨の日は比較的空きやすい"],
    menus: [
      { name: "油そば", price: 780, description: "先週の人気メニュー。", isRecommended: true },
      { name: "味玉ラーメン", price: 920, description: "濃いめが好きな人向け。", isRecommended: true }
    ],
    quietTimes: ["水曜 14:00以降"],
    rank: 1,
    distanceMinutes: 5,
    x: 58,
    y: 38
  },
  {
    id: "cafe-noki",
    name: "カフェのき",
    latitude: 34.7697,
    longitude: 135.5054,
    genre: "カフェ",
    overview: "日替わりランチとドリンクがある落ち着いたカフェ。空きコマの作業にも使いやすい。",
    priceMin: 700,
    priceMax: 1200,
    averagePrice: 900,
    openingHours: "9:00〜20:00",
    waitTime: 5,
    lastUpdatedAt: "12:20",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%AB%E3%83%95%E3%82%A7+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: true,
    studentDiscountDescription: "学生証提示でドリンク50円引き",
    studentDiscountCondition: "ランチ注文時",
    studentIdRequired: true,
    totalSeats: 32,
    counterSeats: 6,
    tableSeats: 26,
    seatNotes: "2〜4人席が多い。",
    takeoutAvailable: true,
    takeoutNotes: "ドリンクとサンドのみ",
    payments: ["現金", "PayPay", "クレジットカード"],
    tips: ["奥の席はコンセントあり", "13時以降は長居しやすい"],
    menus: [
      { name: "日替わりランチ", price: 850, description: "野菜も取れる定番。", isRecommended: true },
      { name: "チキンサンド", price: 680, description: "テイクアウト向け。", isRecommended: true }
    ],
    quietTimes: ["月曜 10:30〜11:30", "金曜 14:00以降"],
    rank: 4,
    distanceMinutes: 2,
    x: 34,
    y: 34
  },
  {
    id: "curry-yard",
    name: "カレーヤード",
    latitude: 34.7689,
    longitude: 135.5049,
    genre: "カレー",
    overview: "提供が早く、昼休みに短時間で食べたい学生向け。辛さを細かく選べる。",
    priceMin: 600,
    priceMax: 950,
    averagePrice: 760,
    openingHours: "10:30〜21:30",
    waitTime: 0,
    lastUpdatedAt: "12:25",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%82%AB%E3%83%AC%E3%83%BC+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: true,
    studentDiscountDescription: "学生はライス大盛り無料",
    studentDiscountCondition: "終日",
    studentIdRequired: false,
    totalSeats: 20,
    counterSeats: 10,
    tableSeats: 10,
    seatNotes: "1人利用しやすい。",
    takeoutAvailable: true,
    takeoutNotes: "全カレー対応",
    payments: ["現金", "PayPay", "楽天ペイ"],
    tips: ["甘口でも少し辛め", "テイクアウトは電話なしでも早い"],
    menus: [
      { name: "チキンカレー", price: 700, description: "安くて早い。", isRecommended: true },
      { name: "カツカレー", price: 880, description: "満腹になりたい日に。", isRecommended: true }
    ],
    quietTimes: ["火曜 11:00〜11:30", "水曜 13:40以降"],
    rank: 2,
    distanceMinutes: 5,
    x: 28,
    y: 55
  },
  {
    id: "donburi-ichi",
    name: "どんぶり一番",
    latitude: 34.771,
    longitude: 135.508,
    genre: "丼もの",
    overview: "がっつり系の丼が中心。昼休みはかなり混むが、夕方は入りやすい。",
    priceMin: 650,
    priceMax: 980,
    averagePrice: 820,
    openingHours: "11:00〜23:00",
    waitTime: 35,
    lastUpdatedAt: "12:08",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E4%B8%BC+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: false,
    studentDiscountDescription: "",
    studentDiscountCondition: "",
    studentIdRequired: false,
    totalSeats: 28,
    counterSeats: 8,
    tableSeats: 20,
    seatNotes: "大人数でも入りやすいが昼は待つ。",
    takeoutAvailable: true,
    takeoutNotes: "丼全品対応",
    payments: ["現金"],
    tips: ["現金のみ", "夕方は待ち時間が短い"],
    menus: [{ name: "特盛からマヨ丼", price: 850, description: "学生人気が高い。", isRecommended: true }],
    quietTimes: ["月曜 15:00以降", "木曜 16:00以降"],
    rank: 5,
    distanceMinutes: 7,
    x: 75,
    y: 48
  },
  {
    id: "pasta-labo",
    name: "パスタラボ",
    latitude: 34.7684,
    longitude: 135.5038,
    genre: "イタリアン",
    overview: "パスタ中心の店。価格は少し高めだが席が広く、友達とゆっくり使いやすい。",
    priceMin: 900,
    priceMax: 1400,
    averagePrice: 1100,
    openingHours: "11:30〜22:00",
    waitTime: null,
    lastUpdatedAt: "未更新",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%91%E3%82%B9%E3%82%BF+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: false,
    studentDiscountDescription: "",
    studentDiscountCondition: "",
    studentIdRequired: false,
    totalSeats: 36,
    counterSeats: 4,
    tableSeats: 32,
    seatNotes: "テーブル席中心。",
    takeoutAvailable: false,
    takeoutNotes: "",
    payments: ["現金", "クレジットカード", "PayPay"],
    tips: ["ランチセットはドリンク付き", "混雑情報は未更新"],
    menus: [{ name: "日替わりパスタ", price: 980, description: "ランチセットが人気。", isRecommended: true }],
    quietTimes: [],
    rank: 8,
    distanceMinutes: 8,
    x: 22,
    y: 72
  },
  {
    id: "taco-campus",
    name: "タコキャンパス",
    latitude: 34.7691,
    longitude: 135.5069,
    genre: "粉もの",
    overview: "たこ焼きと焼きそばの軽食店。授業前後のテイクアウト需要が高い。",
    priceMin: 450,
    priceMax: 800,
    averagePrice: 620,
    openingHours: "11:00〜20:00",
    waitTime: 20,
    lastUpdatedAt: "12:12",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%9F%E3%81%93%E7%84%BC%E3%81%8D+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: true,
    studentDiscountDescription: "学生はトッピング1つ無料",
    studentDiscountCondition: "平日",
    studentIdRequired: true,
    totalSeats: 10,
    counterSeats: 4,
    tableSeats: 6,
    seatNotes: "席は少ない。持ち帰り向け。",
    takeoutAvailable: true,
    takeoutNotes: "全メニュー可",
    payments: ["現金", "PayPay", "d払い"],
    tips: ["電話注文すると待ち時間短縮", "昼は焼きそばが早い"],
    menus: [{ name: "ねぎマヨたこ焼き", price: 580, description: "テイクアウト人気。", isRecommended: true }],
    quietTimes: ["金曜 11:00〜11:40"],
    rank: 6,
    distanceMinutes: 3,
    x: 52,
    y: 62
  },
  {
    id: "vege-bowl",
    name: "ベジボウル",
    latitude: 34.7702,
    longitude: 135.5042,
    genre: "ヘルシー",
    overview: "野菜多めのボウルメニューが中心。軽めに食べたい日やテイクアウトに向く。",
    priceMin: 780,
    priceMax: 1150,
    averagePrice: 940,
    openingHours: "10:00〜19:00",
    waitTime: 5,
    lastUpdatedAt: "12:19",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%83%98%E3%83%AB%E3%82%B7%E3%83%BC+%E9%96%A2%E5%A4%A7%E5%89%8D",
    hasStudentDiscount: false,
    studentDiscountDescription: "",
    studentDiscountCondition: "",
    studentIdRequired: false,
    totalSeats: 16,
    counterSeats: 6,
    tableSeats: 10,
    seatNotes: "席は少なめ。",
    takeoutAvailable: true,
    takeoutNotes: "ボウル全品対応",
    payments: ["現金", "PayPay", "交通系IC", "QUICPay"],
    tips: ["アプリ注文風にカスタムできる", "昼前が空いている"],
    menus: [{ name: "チキンアボカドボウル", price: 920, description: "女子学生にも人気。", isRecommended: true }],
    quietTimes: ["月曜 11:00〜11:30", "木曜 13:30以降"],
    rank: 7,
    distanceMinutes: 6,
    x: 18,
    y: 44
  }
];

let stores = loadStores();
let selectedStoreId = null;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function loadStores() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return seedStores;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length ? parsed : seedStores;
  } catch {
    return seedStores;
  }
}

function saveStores() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stores));
}

function crowdLevel(waitTime) {
  if (waitTime === null || waitTime === "") return "unknown";
  if (waitTime <= 5) return "empty";
  if (waitTime <= 15) return "normal";
  if (waitTime <= 30) return "crowded";
  return "veryCrowded";
}

function waitLabel(waitTime) {
  if (waitTime === null || waitTime === "") return "情報なし";
  if (waitTime === 0) return "すぐ入れる";
  if (waitTime <= 5) return "5分以内";
  if (waitTime <= 15) return "約10分";
  if (waitTime <= 30) return "約20〜30分";
  return "30分以上";
}

function pinLabel(waitTime) {
  if (waitTime === null || waitTime === "") return "情報なし";
  if (waitTime > 30) return "30分+";
  return `${waitTime}分`;
}

function crowdLabel(waitTime) {
  return {
    empty: "空いている",
    normal: "普通",
    crowded: "混雑",
    veryCrowded: "かなり混雑",
    unknown: "情報なし"
  }[crowdLevel(waitTime)];
}

function yen(value) {
  return value === null || value === undefined || value === "" ? "情報なし" : `${Number(value).toLocaleString()}円`;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function latLngToMapPercent(latitude, longitude) {
  const x = ((longitude - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * 100;
  const y = ((MAP_BOUNDS.north - latitude) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * 100;
  return { x, y, inBounds: x >= 0 && x <= 100 && y >= 0 && y <= 100 };
}

function mapPositionForStore(store) {
  if (mapImageAvailable && Number.isFinite(store.mapX) && Number.isFinite(store.mapY)) {
    return { x: store.mapX, y: store.mapY };
  }
  if (mapImageAvailable && Number.isFinite(store.latitude) && Number.isFinite(store.longitude)) {
    const position = latLngToMapPercent(store.latitude, store.longitude);
    return { x: clamp(position.x, 0, 100), y: clamp(position.y, 0, 100) };
  }
  return { x: store.x, y: store.y };
}

function distanceMeters(a, b) {
  const earthRadius = 6371000;
  const toRad = (value) => (value * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

function distanceLabel(meters) {
  if (meters < 1000) return `約${Math.round(meters)}m`;
  return `約${(meters / 1000).toFixed(1)}km`;
}

function setLocationStatus(message) {
  const target = $("#locationStatus");
  if (target) target.textContent = message;
}

function showUserPosition(position) {
  const { latitude, longitude, accuracy } = position.coords;
  const mapPosition = latLngToMapPercent(latitude, longitude);
  const userPoint = { latitude, longitude };
  const butafuku = stores.find((store) => store.id === "menya-maru");
  const butafukuDistance = butafuku ? distanceMeters(userPoint, butafuku) : null;
  const marker = $("#userMarker");
  marker.style.left = `${clamp(mapPosition.x, 0, 100)}%`;
  marker.style.top = `${clamp(mapPosition.y, 0, 100)}%`;
  marker.classList.add("visible");
  marker.classList.toggle("out-of-bounds", !mapPosition.inBounds);
  $("#userAccuracy").textContent = `${Math.round(accuracy)}m`;

  if (!mapPosition.inBounds) {
    setLocationStatus(`範囲外の可能性があります（精度 約${Math.round(accuracy)}m）`);
    return;
  }
  const distanceText = butafukuDistance === null ? "" : ` / 豚福まで${distanceLabel(butafukuDistance)}`;
  setLocationStatus(`現在地を表示中（精度 約${Math.round(accuracy)}m${distanceText}）`);
}

function locateUser() {
  if (!("geolocation" in navigator)) {
    setLocationStatus("この端末では位置情報を取得できません");
    return;
  }

  setLocationStatus("現在地を取得中...");
  let bestPosition = null;
  let watchId = null;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    if (bestPosition) showUserPosition(bestPosition);
    else setLocationStatus("現在地を取得できませんでした");
  };

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      if (!bestPosition || position.coords.accuracy < bestPosition.coords.accuracy) {
        bestPosition = position;
      }
      if (bestPosition.coords.accuracy <= 20) finish();
    },
    (error) => {
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
      const messages = {
        1: "位置情報が許可されていません",
        2: "位置情報を特定できません",
        3: "位置情報の取得がタイムアウトしました"
      };
      setLocationStatus(messages[error.code] || "位置情報を取得できませんでした");
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 12000
    }
  );

  window.setTimeout(finish, 7000);
}

function detectMapImage() {
  const image = new Image();
  image.onload = () => {
    mapImageAvailable = true;
    $("#campusMap").classList.add("image-map");
    $("#campusMap").classList.remove("google-map");
    renderPins();
  };
  image.onerror = () => {
    mapImageAvailable = false;
    $("#campusMap").classList.remove("image-map");
    $("#campusMap").classList.add("google-map");
  };
  image.src = MAP_IMAGE_URL;
}

function priceRange(store) {
  if (!store.priceMin && !store.priceMax) return "情報なし";
  return `${yen(store.priceMin)}〜${yen(store.priceMax)}`;
}

function nowTime() {
  return new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}

function visibleStores() {
  const genre = $("#genreFilter").value || "all";
  const maxPrice = $("#priceFilter").value;
  const payment = $("#paymentFilter").value || "all";
  return stores.filter((store) => {
    if (genre !== "all" && store.genre !== genre) return false;
    if (maxPrice !== "all" && (store.priceMin || 99999) > Number(maxPrice)) return false;
    if (payment !== "all" && !store.payments.includes(payment)) return false;
    if ($("#studentDiscountFilter").checked && !store.hasStudentDiscount) return false;
    if ($("#takeoutFilter").checked && store.takeoutAvailable !== true) return false;
    if ($("#emptyOnlyFilter").checked && crowdLevel(store.waitTime) !== "empty") return false;
    return true;
  });
}

function renderFilterOptions() {
  const genreValue = $("#genreFilter").value || "all";
  const paymentValue = $("#paymentFilter").value || "all";
  const genres = [...new Set(stores.map((store) => store.genre))];
  const payments = [...new Set(stores.flatMap((store) => store.payments))];
  $("#genreFilter").innerHTML = `<option value="all">ジャンルすべて</option>${genres.map((genre) => `<option value="${genre}">${genre}</option>`).join("")}`;
  $("#paymentFilter").innerHTML = `<option value="all">支払いすべて</option>${payments.map((method) => `<option value="${method}">${method}</option>`).join("")}`;
  $("#genreFilter").value = genres.includes(genreValue) ? genreValue : "all";
  $("#paymentFilter").value = payments.includes(paymentValue) ? paymentValue : "all";
}

function renderPins() {
  $("#pinLayer").innerHTML = "";
  visibleStores().forEach((store) => {
    const position = mapPositionForStore(store);
    const button = document.createElement("button");
    button.className = `store-pin ${crowdLevel(store.waitTime)} ${selectedStoreId === store.id ? "selected" : ""}`;
    button.style.left = `${position.x}%`;
    button.style.top = `${position.y}%`;
    button.type = "button";
    button.innerHTML = `<strong>${pinLabel(store.waitTime)}</strong><span>${store.name}</span>`;
    button.addEventListener("click", () => openDetail(store.id));
    $("#pinLayer").appendChild(button);
  });
}

function sortedStores() {
  const list = visibleStores();
  const sort = $("#sortSelect").value;
  return list.sort((a, b) => {
    if (sort === "rank") return a.rank - b.rank;
    if (sort === "price") return (a.priceMin || 99999) - (b.priceMin || 99999);
    if (sort === "distance") return a.distanceMinutes - b.distanceMinutes;
    return (a.waitTime ?? 999) - (b.waitTime ?? 999);
  });
}

function renderList() {
  $("#storeList").innerHTML = sortedStores()
    .map((store) => `
      <button class="store-card" type="button" data-store-id="${store.id}">
        <span>
          <strong>${store.name}</strong>
          <small>${store.genre} / ${priceRange(store)} / 徒歩${store.distanceMinutes}分</small>
          <small>学割: ${store.hasStudentDiscount ? "あり" : "なし"} / テイクアウト: ${store.takeoutAvailable ? "可" : "不可"} / ${store.payments.join(" / ")}</small>
        </span>
        <span class="wait-badge ${crowdLevel(store.waitTime)}">${pinLabel(store.waitTime)}</span>
      </button>
    `)
    .join("");
  $$("#storeList .store-card").forEach((card) => card.addEventListener("click", () => openDetail(card.dataset.storeId)));
}

function renderRanking() {
  $("#rankingPeriod").textContent = "MVPでは管理者が手動更新";
  $("#rankingList").innerHTML = [...stores]
    .sort((a, b) => a.rank - b.rank)
    .map((store) => {
      const topMenu = store.menus.find((menu) => menu.isRecommended) || store.menus[0];
      return `
        <button class="ranking-card" type="button" data-store-id="${store.id}">
          <span class="rank-number">${store.rank}位</span>
          <span>
            <strong>${store.name}</strong>
            <small>${store.genre} / おすすめ: ${topMenu ? `${topMenu.name} ${yen(topMenu.price)}` : "未登録"}</small>
            <small>待ち時間: ${waitLabel(store.waitTime)} / 学割: ${store.hasStudentDiscount ? "あり" : "なし"}</small>
          </span>
        </button>
      `;
    })
    .join("");
  $$("#rankingList .ranking-card").forEach((card) => card.addEventListener("click", () => openDetail(card.dataset.storeId)));
}

function section(title, body) {
  return `<section class="detail-section"><h3>${title}</h3>${body}</section>`;
}

function openDetail(id) {
  const store = stores.find((item) => item.id === id);
  if (!store) return;
  selectedStoreId = id;

  const menus = store.menus.length
    ? `<ul>${store.menus.map((menu) => `<li><strong>${menu.name}</strong> ${yen(menu.price)}<br><span>${menu.description || "説明なし"}</span></li>`).join("")}</ul>`
    : "<p>おすすめメニュー未登録</p>";

  $("#detailContent").innerHTML = `
    <div class="sheet-hero">
      <p class="rank-chip">${store.rank}位</p>
      <h2>${store.name}</h2>
      <div class="hero-metrics">
        <span class="wait-badge ${crowdLevel(store.waitTime)}">${waitLabel(store.waitTime)}</span>
        <span>${crowdLabel(store.waitTime)}<br><small>最終更新 ${store.lastUpdatedAt || "情報なし"}</small></span>
      </div>
    </div>
    ${section("概要", `<p>${store.overview || "情報なし"}</p>`)}
    ${section("おすすめメニュー", menus)}
    ${section("料金", `<p>料金目安: ${priceRange(store)}<br>平均予算: ${yen(store.averagePrice)}</p>`)}
    ${section("学割", `<p>${store.hasStudentDiscount ? store.studentDiscountDescription : "学割なし"}<br>${store.studentDiscountCondition || ""}${store.studentIdRequired ? " / 学生証必要" : ""}</p>`)}
    ${section("Tips", store.tips.length ? `<ul>${store.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>` : "<p>Tipsなし</p>")}
    ${section("席数", `<p>席数: ${store.totalSeats ?? "情報なし"}席<br>カウンター: ${store.counterSeats ?? "情報なし"}席 / テーブル: ${store.tableSeats ?? "情報なし"}席<br>${store.seatNotes || ""}</p>`)}
    ${section("支払い・テイクアウト", `<p>支払い方法: ${store.payments.join(" / ") || "情報なし"}<br>テイクアウト: ${store.takeoutAvailable === null ? "情報なし" : store.takeoutAvailable ? "可" : "不可"}<br>${store.takeoutNotes || ""}</p>`)}
    ${section("空いている時間", store.quietTimes.length ? `<ul>${store.quietTimes.map((time) => `<li>${time}</li>`).join("")}</ul>` : "<p>情報なし</p>")}
    <a class="primary-button" href="${store.googleMapUrl}" target="_blank" rel="noreferrer">Google Mapsで開く</a>
  `;
  $("#detailSheet").classList.add("open");
  $("#scrim").classList.add("open");
  renderPins();
}

function setView(view) {
  $$(".view").forEach((item) => item.classList.toggle("active", item.id === `${view}View`));
  $$(".main-tabs button").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
}

function renderAdminSelect() {
  $("#adminStore").innerHTML = stores.map((store) => `<option value="${store.id}">${store.name}</option>`).join("");
  syncAdminForm();
}

function syncAdminForm() {
  const store = stores.find((item) => item.id === $("#adminStore").value) || stores[0];
  if (!store) return;
  $("#adminStore").value = store.id;
  $("#adminName").value = store.name;
  $("#adminGenre").value = store.genre;
  $("#adminOverview").value = store.overview || "";
  $("#adminWait").value = store.waitTime === null ? "" : String(store.waitTime);
  $("#adminRank").value = store.rank;
  $("#adminPriceMin").value = store.priceMin ?? "";
  $("#adminPriceMax").value = store.priceMax ?? "";
  $("#adminHours").value = store.openingHours || "";
  $("#adminMenus").value = store.menus.map((menu) => `${menu.name}|${menu.price ?? ""}|${menu.description || ""}`).join("\n");
  $("#adminDiscount").value = store.studentDiscountDescription || "";
  $("#adminTips").value = store.tips.join("\n");
  $("#adminSeats").value = store.totalSeats ?? "";
  $("#adminTakeout").value = store.takeoutAvailable === null ? "" : String(store.takeoutAvailable);
  $("#adminPayments").value = store.payments.join(" / ");
  $("#adminQuiet").value = store.quietTimes.join("\n");
}

function renderAdminWaitOptions() {
  $("#adminWait").innerHTML = [
    ["", "情報なし"],
    ["0", "0分"],
    ["5", "5分"],
    ["10", "10分"],
    ["15", "15分"],
    ["20", "20分"],
    ["30", "30分"],
    ["35", "30分+"]
  ].map(([value, label]) => `<option value="${value}">${label}</option>`).join("");
}

function saveAdminForm(event) {
  event.preventDefault();
  const store = stores.find((item) => item.id === $("#adminStore").value);
  if (!store) return;
  store.name = $("#adminName").value.trim() || store.name;
  store.genre = $("#adminGenre").value.trim() || "未設定";
  store.overview = $("#adminOverview").value.trim();
  store.waitTime = $("#adminWait").value === "" ? null : Number($("#adminWait").value);
  store.lastUpdatedAt = nowTime();
  store.rank = Number($("#adminRank").value || stores.length);
  store.priceMin = $("#adminPriceMin").value ? Number($("#adminPriceMin").value) : null;
  store.priceMax = $("#adminPriceMax").value ? Number($("#adminPriceMax").value) : null;
  store.averagePrice = store.priceMin && store.priceMax ? Math.round((store.priceMin + store.priceMax) / 2) : store.priceMin || store.priceMax || null;
  store.openingHours = $("#adminHours").value.trim();
  store.menus = $("#adminMenus").value.split("\n").filter(Boolean).map((line, index) => {
    const [name, price, description] = line.split("|");
    return { name: name.trim(), price: price ? Number(price) : null, description: (description || "").trim(), isRecommended: index < 2 };
  });
  store.hasStudentDiscount = Boolean($("#adminDiscount").value.trim());
  store.studentDiscountDescription = $("#adminDiscount").value.trim();
  store.tips = $("#adminTips").value.split("\n").map((line) => line.trim()).filter(Boolean);
  store.totalSeats = $("#adminSeats").value ? Number($("#adminSeats").value) : null;
  store.takeoutAvailable = $("#adminTakeout").value === "" ? null : $("#adminTakeout").value === "true";
  store.payments = $("#adminPayments").value.split("/").map((item) => item.trim()).filter(Boolean);
  store.quietTimes = $("#adminQuiet").value.split("\n").map((line) => line.trim()).filter(Boolean);
  saveStores();
  render();
}

function addStore() {
  const id = `store-${Date.now()}`;
  stores.push({
    ...seedStores[0],
    id,
    name: "新規店舗",
    rank: stores.length + 1,
    waitTime: null,
    lastUpdatedAt: "未更新",
    x: 50,
    y: 50
  });
  saveStores();
  render();
  $("#adminStore").value = id;
  syncAdminForm();
}

function deleteStore() {
  if (stores.length <= 1) return;
  const id = $("#adminStore").value;
  stores = stores.filter((store) => store.id !== id);
  saveStores();
  render();
}

function render() {
  renderFilterOptions();
  renderPins();
  renderList();
  renderRanking();
  renderAdminSelect();
}

function closePanels() {
  $("#detailSheet").classList.remove("open");
  $("#adminPanel").classList.remove("open");
  $("#scrim").classList.remove("open");
}

renderAdminWaitOptions();
render();
detectMapImage();

$$(".main-tabs button").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
["genreFilter", "priceFilter", "paymentFilter", "studentDiscountFilter", "takeoutFilter", "emptyOnlyFilter", "sortSelect"].forEach((id) => {
  $(`#${id}`).addEventListener("change", () => {
    renderPins();
    renderList();
  });
});
$("#resetFilters").addEventListener("click", () => {
  $("#genreFilter").value = "all";
  $("#priceFilter").value = "all";
  $("#paymentFilter").value = "all";
  $("#studentDiscountFilter").checked = false;
  $("#takeoutFilter").checked = false;
  $("#emptyOnlyFilter").checked = false;
  renderPins();
  renderList();
});
$("#locateButton").addEventListener("click", locateUser);
$("#sheetClose").addEventListener("click", closePanels);
$("#scrim").addEventListener("click", closePanels);
$("#adminToggle").addEventListener("click", () => {
  $("#adminPanel").classList.add("open");
  $("#scrim").classList.add("open");
});
$("#adminClose").addEventListener("click", closePanels);
$("#adminStore").addEventListener("change", syncAdminForm);
$("#adminForm").addEventListener("submit", saveAdminForm);
$("#newStoreButton").addEventListener("click", addStore);
$("#deleteStoreButton").addEventListener("click", deleteStore);
