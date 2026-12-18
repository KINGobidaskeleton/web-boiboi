/* ============================================================
   1. DỮ LIỆU — bảng giá & lựa chọn (dễ sửa cho nhóm)
   ============================================================ */

/* Bảng giá mẫu. Đơn vị: đồng. */
const PRICES = {
  base: { female: 1490000, male: 1290000 },
  length: { short: 0, medium: 250000, long: 500000, thin: 150000 },
  texture: { straight: 0, wavy: 150000, curly: 250000, wave: 200000 }
};

const GENDERS = {
  female: { name: "Nữ", preview: "Nữ" },
  male: { name: "Nam", preview: "Nam" }
};

/* Danh sách độ dài thay đổi theo giới tính */
const LENGTHS = {
  female: [
    { id: "short", name: "Ngắn", desc: "Ngang cằm, nhẹ và gọn", price: PRICES.length.short },
    { id: "medium", name: "Trung bình", desc: "Chạm vai, mềm mại", price: PRICES.length.medium },
    { id: "long", name: "Dài", desc: "Quá vai, bay nhẹ", price: PRICES.length.long },
    { id: "thin", name: "Trọc / Bán trọc", desc: "Mũ tóc mỏng phủ đầu, tự nhiên", price: PRICES.length.thin }
  ],
  /* Tóc nam trong Tự thiết kế không có độ dài Ngắn — chỉ Trung bình, Dài và Trọc / Bán trọc. */
  male: [
    { id: "medium", name: "Trung bình", desc: "Vuốt nhẹ, có độ dày vừa", price: PRICES.length.medium },
    { id: "long", name: "Dài", desc: "Chạm vai, phóng khoáng", price: PRICES.length.long },
    { id: "thin", name: "Trọc / Bán trọc", desc: "Tóc mỏng phủ đầu, nhẹ tênh", price: PRICES.length.thin }
  ]
};

const TEXTURES = [
  { id: "straight", name: "Thẳng", desc: "Mượt, gọn và thanh thoát", price: PRICES.texture.straight },
  { id: "wavy", name: "Xoăn nhẹ", desc: "Gợn sóng mềm, tự nhiên", price: PRICES.texture.wavy },
  { id: "curly", name: "Xoăn lọn", desc: "Từng lọn nhỏ, mềm và dày", price: PRICES.texture.curly },
  { id: "wave", name: "Uốn sóng", desc: "Sóng lớn, bay nhẹ theo bước chân", price: PRICES.texture.wave }
];

/* Tóc nam chỉ có 3 kiểu: Thẳng, Xoăn nhẹ, Xoăn lọn (không có Uốn sóng). */
function texturesFor(gender) {
  return gender === "male" ? TEXTURES.filter((item) => item.id !== "wave") : TEXTURES;
}

const COLORS = [
  { id: "black", name: "Đen tự nhiên", hex: "#302A27", price: 0 },
  { id: "brownDark", name: "Nâu đậm", hex: "#55382E", price: 50000 },
  { id: "chestnut", name: "Nâu hạt dẻ", hex: "#7A4B33", price: 50000 },
  { id: "honey", name: "Vàng mật ong", hex: "#B98550", price: 120000 },
  { id: "silver", name: "Bạc khói", hex: "#A9A29B", price: 180000 },
  { id: "wine", name: "Đỏ rượu vang", hex: "#73333E", price: 150000 },
  { id: "roseAsh", name: "Hồng tro", hex: "#A97478", price: 180000 },
  { id: "plumBrown", name: "Nâu ánh tím", hex: "#684B56", price: 180000 }
];

const ACCESSORIES = [
  { id: "pearl", name: "Kẹp tóc ngọc trai", short: "Ngọc trai", desc: "Một chiếc kẹp nhỏ, dịu dàng", price: 49000 },
  { id: "flower", name: "Cài tóc hoa nhỏ", short: "Hoa nhỏ", desc: "Bông hoa vải thủ công", price: 59000 },
  { id: "headband", name: "Băng đô lụa", short: "Băng đô", desc: "Mềm, nhẹ, ôm vừa đầu", price: 79000 },
  { id: "turban", name: "Khăn turban mềm", short: "Turban", desc: "Một lớp khăn ấm áp đi kèm", price: 129000 }
];

/* Kích thước đầu — giúp tóc ôm vừa và tự nhiên hơn. */
const DESIGN_SIZES = [
  { id: "s", name: "Nhỏ (S)", desc: "Chu vi đầu 52 – 54 cm", price: 0, min: 52, max: 54 },
  { id: "m", name: "Vừa (M)", desc: "Chu vi đầu 55 – 57 cm", price: 0, min: 55, max: 57 },
  { id: "l", name: "Lớn (L)", desc: "Chu vi đầu 58 – 60 cm", price: 100000, min: 58, max: 60 },
  { id: "custom", name: "Đo riêng", desc: "Nhập chính xác số đo của bạn", price: 150000, min: 46, max: 64 }
];

const SHIPPING_FEE = 30000;
const FREE_SHIPPING_FROM = 2000000;
const DESIGN_DRAFT_KEY = "tocmay.design.draft";

/* Phụ kiện chỉ hiện cho phong cách phù hợp. */
const ACCESSORY_GENDERS = {
  pearl: ["female"],
  flower: ["female"],
  headband: ["female", "male"],
  turban: ["female", "male"]
};

/*
  BỘ ẢNH AI DÙNG CHUNG CHO PHẦN TỰ THIẾT KẾ
  Sinh bằng FLUX.1-schnell, lưu trong images/design/.
  Mỗi thẻ lựa chọn dùng một ảnh; nếu ảnh thiếu, giao diện tự quay về icon SVG.
*/
const DESIGN_IMAGE_SET = {
  gender: {
    female: "images/design/gender-female.webp",
    male: "images/design/gender-male.webp"
  },
  length: {
    female: {
      short: "images/design/length-f-short.webp",
      medium: "images/design/length-f-medium.webp",
      long: "images/design/length-f-long.webp",
      thin: "images/design/length-f-thin.webp"
    },
    male: {
      short: "images/design/length-m-short.webp",
      medium: "images/design/length-m-medium.webp",
      long: "images/design/length-m-long.webp",
      thin: "images/design/length-m-thin.webp"
    }
  },
  texture: {
    straight: "images/design/texture-straight.webp",
    wavy: "images/design/texture-wavy.webp",
    curly: "images/design/texture-curly.webp",
    wave: "images/design/texture-wave.webp"
  },
  color: {
    black: "images/design/color-black.webp",
    brownDark: "images/design/color-brownDark.webp",
    chestnut: "images/design/color-chestnut.webp",
    honey: "images/design/color-honey.webp",
    silver: "images/design/color-silver.webp",
    wine: "images/design/color-wine.webp",
    roseAsh: "images/design/color-roseAsh.webp",
    plumBrown: "images/design/color-plumBrown.webp"
  },
  accessory: {
    pearl: "images/design/acc-pearl.webp",
    flower: "images/design/acc-flower.webp",
    headband: "images/design/acc-headband.webp",
    turban: "images/design/acc-turban.webp"
  },
  scene: {
    review: "images/design/scene-review.webp",
    payment: "images/design/scene-payment.webp",
    done: "images/design/scene-done.webp"
  }
};

/*
  ẢNH THEO TỔ HỢP: images/design/combo/{f|m}-{độ dài}-{kiểu tóc}[-{màu}].webp
  Bước 3 hiện ảnh đúng độ dài đã chọn ở bước 2; bước 4 hiện đúng màu của kiểu đã chọn.
*/
function designComboSrc(gender, length, texture, color) {
  if (!gender || !length || !texture) return "";
  /* Bộ ảnh thật theo màu cho nam thẳng trung bình (Gemini) dùng định dạng JPG. */
  if (gender === "male" && length === "medium" && texture === "straight") {
    return `images/design/combo/m-medium-straight${color ? `-${color}` : ""}.jpg`;
  }
  /* Bộ ảnh thật cho nam dài xoăn lọn dùng JPG, trừ màu bạc khói chưa có ảnh mới nên vẫn dùng WebP cũ. */
  if (gender === "male" && length === "long" && texture === "curly" && color !== "silver") {
    return `images/design/combo/m-long-curly${color ? `-${color}` : ""}.jpg`;
  }
  const g = gender === "male" ? "m" : "f";
  return `images/design/combo/${g}-${length}-${texture}${color ? `-${color}` : ""}.webp`;
}

function designPhotoSrc(kind, key, gender) {
  const group = DESIGN_IMAGE_SET[kind];
  if (!group) return "";
  if (kind === "length") {
    return ((group[gender || "female"] || {})[key]) || "";
  }
  return group[key] || "";
}


/*
  ẢNH XEM TRƯỚC THEO TỔ HỢP:
  Khóa = `${gender}-${length}-${texture}`.
  Nếu ảnh chưa có, hệ thống tự quay về hình minh hoạ SVG cũ.
*/
const DESIGN_PREVIEW_IMAGES = IMAGE_CONFIG.design;
const DESIGN_IMAGE_STATUS = {};

/* ============================================================
   2. TRẠNG THÁI — giữ toàn bộ lựa chọn trong một object
   ============================================================ */
function createInitialState() {
  return {
    step: 1,
    maxStepReached: 1,
    gender: null,
    length: null,
    texture: null,
    color: null,
    size: null,
    headCircumference: "",
    accessories: [],
    paymentMode: null,
    contact: { name: "", phone: "", address: "", note: "" },
    orderCode: null,
    orderMeta: null,
    catalogProduct: null
  };
}

let state = createInitialState();

/* Màn mở đầu đang chạy? Dùng để trì hoãn nhạc tới nút "Vào tiệm". */
let introActive = document.documentElement.classList.contains("intro-pending");

/* ============================================================
   3. TIỆN ÍCH
   ============================================================ */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
const canAnimate = () => motionQuery.matches;

const money = new Intl.NumberFormat("vi-VN");

function formatMoney(value) {
  return money.format(Math.max(0, Math.round(value))) + "đ";
}

function priceText(value) {
  return value > 0 ? "+" + formatMoney(value) : "Không phụ phí";
}

function getColor() {
  return COLORS.find((c) => c.id === state.color) || COLORS[2];
}

function getLength(id = state.length) {
  const list = LENGTHS[state.gender] || [];
  /* Sản phẩm nam ngắn có sẵn (ngoài Tự thiết kế) vẫn tra được tên độ dài qua danh sách nữ. */
  return list.find((item) => item.id === id) || (LENGTHS.female || []).find((item) => item.id === id) || null;
}

function getTexture(id = state.texture) {
  return TEXTURES.find((item) => item.id === id) || null;
}

function getAccessory(id) {
  return ACCESSORIES.find((item) => item.id === id);
}

function getSize(id = state.size) {
  return DESIGN_SIZES.find((item) => item.id === id) || null;
}

function getSizeLabel() {
  const size = getSize();
  if (!size) return "";
  if (size.id === "custom") {
    return state.headCircumference ? `Đo riêng · ${state.headCircumference} cm` : "Đo riêng";
  }
  return size.name;
}

function totalPrice() {
  if (!state.gender) return 0;
  /* Mới chọn Nam/Nữ, chưa chọn gì thêm: chưa có sản phẩm nên chưa tính tiền. */
  if (!state.length && !state.texture && !state.color && !state.size && !state.accessories.length) return 0;
  const base = PRICES.base[state.gender] || 0;
  const length = getLength()?.price || 0;
  const texture = getTexture()?.price || 0;
  const color = state.color ? getColor().price : 0;
  const size = getSize()?.price || 0;
  const accessories = state.accessories.reduce((sum, id) => {
    return sum + (getAccessory(id)?.price || 0);
  }, 0);
  return base + length + texture + color + size + accessories;
}

/* Phí giao hàng dự kiến: miễn phí từ 2.000.000đ. */
function getShippingFee() {
  if (!state.gender && !state.catalogProduct) return 0;
  if (getOrderTotal() <= 0) return 0;
  return getOrderTotal() >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

function getGrandTotal() {
  return getOrderTotal() + getShippingFee();
}

function previewConfig() {
  const fallbackGender = state.gender || "female";
  return {
    gender: fallbackGender,
    length: state.length || (fallbackGender === "male" ? "short" : "medium"),
    texture: state.texture || "wave",
    color: state.color || "chestnut"
  };
}

/* ============================================================
   LƯU NHÁP — giữ lựa chọn khi lỡ tải lại trang
   ============================================================ */
function saveDesignDraft() {
  try {
    if (!state.gender) {
      localStorage.removeItem(DESIGN_DRAFT_KEY);
      return;
    }
    localStorage.setItem(DESIGN_DRAFT_KEY, JSON.stringify({
      gender: state.gender,
      length: state.length,
      texture: state.texture,
      color: state.color,
      size: state.size,
      headCircumference: state.headCircumference,
      accessories: state.accessories,
      step: state.step,
      maxStepReached: state.maxStepReached,
      savedAt: Date.now()
    }));
  } catch (error) {
    /* Trình duyệt chặn localStorage: bỏ qua, không ảnh hưởng luồng chính. */
  }
}

function readDesignDraft() {
  try {
    const raw = localStorage.getItem(DESIGN_DRAFT_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return data && typeof data === "object" ? data : null;
  } catch (error) {
    return null;
  }
}

function clearDesignDraft() {
  try {
    localStorage.removeItem(DESIGN_DRAFT_KEY);
  } catch (error) {
    /* bỏ qua */
  }
}

/* Khôi phục nháp đã lưu; chỉ nhận giá trị còn hợp lệ với dữ liệu hiện tại. */
function restoreDesignDraft() {
  const draft = readDesignDraft();
  if (!draft) return false;

  if (GENDERS[draft.gender]) state.gender = draft.gender;
  if (state.gender && (LENGTHS[state.gender] || []).some((item) => item.id === draft.length)) {
    state.length = draft.length;
  }
  if (texturesFor(state.gender).some((item) => item.id === draft.texture)) state.texture = draft.texture;
  if (COLORS.some((item) => item.id === draft.color)) state.color = draft.color;
  if (DESIGN_SIZES.some((item) => item.id === draft.size)) state.size = draft.size;
  const circumference = Number(draft.headCircumference);
  if (Number.isFinite(circumference) && circumference >= 46 && circumference <= 64) {
    state.headCircumference = String(circumference);
  }
  state.accessories = Array.isArray(draft.accessories)
    ? draft.accessories.filter((id) => ACCESSORIES.some((item) => item.id === id))
    : [];

  if (state.gender) document.body.dataset.gender = state.gender;

  const input = $("#headCircumference");
  if (input && state.size === "custom" && state.headCircumference) {
    input.value = state.headCircumference;
  }

  const validStep = Math.max(1, Math.min(6, Number(draft.maxStepReached) || 1));

  /* Chỉ mở khoá các bước đã hoàn tất liên tiếp, tránh nháp cũ thiếu bước mới. */
  let reached = 1;
  if (state.gender) reached = 2;
  if (reached === 2 && state.length) reached = 3;
  if (reached === 3 && state.texture) reached = 4;
  if (reached === 4 && state.color) reached = 5;
  if (reached === 5 && state.size) {
    const circumference = Number(state.headCircumference);
    const customOk = state.size !== "custom" || (Number.isFinite(circumference) && circumference >= 46 && circumference <= 64);
    if (customOk) reached = 6;
  }

  state.maxStepReached = Math.min(validStep, reached);
  return true;
}

/* Giá của đơn đang mở: sản phẩm có sẵn hoặc thiết kế tự chọn */
function getOrderTotal() {
  return state.catalogProduct ? state.catalogProduct.price : totalPrice();
}

function getProductName() {
  if (state.catalogProduct) return state.catalogProduct.name;
  if (!state.gender) return "Thiết kế riêng";
  const length = getLength()?.name || "";
  const texture = getTexture()?.name || "";
  const color = state.color ? getColor().name : "";
  const size = getSizeLabel();
  return [length, texture, color, size].filter(Boolean).join(" · ") || "Thiết kế riêng";
}

/* Người dùng đổi lựa chọn trong lúc thiết kế => quay về đơn thiết kế riêng */
function clearCatalogProduct() {
  if (!state.catalogProduct) return;
  state.catalogProduct = null;
  updateChosenWig();
  updateReview();
}

function getImagePath(key) {
  return key.split(".").reduce((node, part) => (node ? node[part] : undefined), IMAGE_CONFIG);
}

let mediaInitDone = false;
function initConfiguredImages(root = document) {
  $$("[data-background-key]", root).forEach((element) => {
    if (element.dataset.backgroundReady === "1") return;
    const src = getImagePath(element.dataset.backgroundKey);
    if (!src) return;
    element.style.setProperty("--hero-photo", `url("${src}")`);
    element.dataset.backgroundReady = "1";
  });

  $$("[data-image-key]", root).forEach((figure) => {
    if (figure.dataset.imageReady === "1") return;
    const key = figure.dataset.imageKey;
    const src = getImagePath(key);
    if (!src) return;

    const img = $("img[data-img-fallback]", figure);
    const file = $(".media__fallback code", figure);
    figure.dataset.file = src;
    figure.classList.remove("is-missing");
    if (file) file.textContent = src;
    if (img) {
      img.alt = img.alt || "Ảnh minh hoạ";
      resetImageSourceFallback(img, src);
      img.src = src;
    }
    figure.dataset.imageReady = "1";
  });
  mediaInitDone = true;
}

/* ============================================================
   XEM TRƯỚC ẢNH BẰNG CÁCH KÉO – THẢ
   Ảnh chỉ nằm trong bộ nhớ trình duyệt, tải lại trang là mất.
   ============================================================ */
const previewObjectUrls = new Map();
let dropStatusTimer = null;

function mediaPreviewKey(figure) {
  return figure.dataset.file || figure.dataset.imageKey || "";
}

function dropStatusElement() {
  let element = $("#dropStatus");
  if (!element) {
    element = document.createElement("div");
    element.id = "dropStatus";
    element.className = "drop-status";
    element.setAttribute("role", "status");
    element.setAttribute("aria-live", "polite");
    document.body.appendChild(element);
  }
  return element;
}

function showDropStatus(message, hold = false) {
  const element = dropStatusElement();
  element.textContent = message;
  element.classList.add("is-visible");
  if (dropStatusTimer) window.clearTimeout(dropStatusTimer);
  dropStatusTimer = null;
  if (!hold) {
    dropStatusTimer = window.setTimeout(() => element.classList.remove("is-visible"), 4500);
  }
}

function paintMediaPreview(figure, url) {
  const img = $("img[data-img-fallback]", figure);
  if (!img) return;
  figure.classList.remove("is-missing");
  figure.classList.add("has-preview");
  resetImageSourceFallback(img, url);
  delete img.dataset.imageFallbackOriginal;
  img.src = url;
  if (!figure.querySelector(".media-preview-badge")) {
    const badge = document.createElement("span");
    badge.className = "media-preview-badge";
    badge.textContent = "Xem trước";
    figure.appendChild(badge);
  }
}

function applyMediaPreviews(root = document) {
  $$(".media", root).forEach((figure) => {
    figure.title = "Kéo ảnh vào đây để xem trước";
    const key = mediaPreviewKey(figure);
    if (key && previewObjectUrls.has(key)) paintMediaPreview(figure, previewObjectUrls.get(key));
  });
}

function clearDragState() {
  document.body.classList.remove("is-dragging-media");
  $$(".media.is-drop-target").forEach((figure) => figure.classList.remove("is-drop-target"));
  const element = $("#dropStatus");
  if (element) element.classList.remove("is-visible");
}

function initMediaDropPreview() {
  const carriesFiles = (event) => Array.from(event.dataTransfer?.types || []).includes("Files");

  document.addEventListener("dragenter", (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    document.body.classList.add("is-dragging-media");
    showDropStatus("Thả ảnh vào một khung để xem trước. Ảnh chỉ nằm tạm trên trình duyệt, không tự lưu vào thư mục.", true);
  });

  document.addEventListener("dragover", (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    const figure = event.target instanceof Element ? event.target.closest(".media") : null;
    $$(".media.is-drop-target").forEach((item) => {
      if (item !== figure) item.classList.remove("is-drop-target");
    });
    if (figure) figure.classList.add("is-drop-target");
  });

  document.addEventListener("dragleave", (event) => {
    if (!carriesFiles(event)) return;
    if (!event.relatedTarget || !document.documentElement.contains(event.relatedTarget)) {
      clearDragState();
    }
  });

  document.addEventListener("drop", (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    const figure = event.target instanceof Element ? event.target.closest(".media") : null;
    const file = event.dataTransfer?.files?.[0];
    clearDragState();

    if (!figure) {
      showDropStatus("Thả ảnh vào một khung ảnh để xem trước.");
      return;
    }
    if (!file || !file.type.startsWith("image/")) {
      showDropStatus("File này không phải ảnh. Bạn chọn JPG, PNG hoặc WebP nhé.");
      return;
    }

    const key = mediaPreviewKey(figure);
    if (!key) return;
    const oldUrl = previewObjectUrls.get(key);
    if (oldUrl) URL.revokeObjectURL(oldUrl);
    const url = URL.createObjectURL(file);
    previewObjectUrls.set(key, url);
    applyMediaPreviews();

    const target = key.startsWith("images/") ? key : "đúng tên file trong thư mục images/";
    showDropStatus(`Đã xem trước "${file.name}". Ưng thì lưu ảnh vào ${target}; tải lại trang để bỏ xem trước.`);
  });

  window.addEventListener("dragover", (event) => {
    if (carriesFiles(event)) event.preventDefault();
  });
  window.addEventListener("drop", (event) => {
    if (carriesFiles(event)) event.preventDefault();
  });
  window.addEventListener("beforeunload", () => {
    previewObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  });

  applyMediaPreviews();
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ============================================================
   4. MINH HOẠ TÓC BẰNG SVG
   ============================================================ */

/* Chuyển màu hex sang rgb / pha màu */
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function mixColor(hex, target, amount) {
  const source = hexToRgb(hex);
  const mix = (a, b) => Math.round(a + (b - a) * amount);
  const toHex = (n) => n.toString(16).padStart(2, "0");
  return "#" + toHex(mix(source.r, target[0])) + toHex(mix(source.g, target[1])) + toHex(mix(source.b, target[2]));
}

function hairPalette(hex) {
  return {
    light: mixColor(hex, [255, 245, 232], 0.26),
    shade: mixColor(hex, [30, 16, 12], 0.22)
  };
}

let svgIdCounter = 0;

/* Đường viền tóc phía sau đầu — thay đổi theo giới tính & độ dài */
function backHairPath(gender, length) {
  if (length === "thin") return "";

  if (gender === "male") {
    if (length === "medium") {
      return "M108 113 C106 60 137 28 180 28 C223 28 254 60 252 113 C255 178 251 217 240 239 C232 254 218 250 215 230 L145 230 C142 250 128 254 120 239 C109 217 105 178 108 113 Z";
    }
    if (length === "long") {
      return "M105 111 C103 56 135 25 180 25 C225 25 257 56 255 111 C260 183 262 267 250 321 C245 344 228 347 222 321 C214 280 216 250 206 231 L154 231 C144 250 146 280 138 321 C132 347 115 344 110 321 C98 267 100 183 105 111 Z";
    }
    return "M108 118 C106 66 138 35 180 35 C222 35 254 66 252 118 C254 160 247 188 236 203 C228 213 218 207 218 191 L142 191 C142 207 132 213 124 203 C113 188 106 160 108 118 Z";
  }

  if (length === "medium") {
    return "M100 114 C98 58 135 26 180 26 C225 26 262 58 260 114 C263 181 266 253 254 318 C249 341 232 344 226 320 C219 287 221 250 209 230 L151 230 C139 250 141 287 134 320 C128 344 111 341 106 318 C94 253 97 181 100 114 Z";
  }
  if (length === "long") {
    return "M98 112 C96 56 133 24 180 24 C227 24 264 56 262 112 C267 189 276 283 262 375 C257 402 235 405 228 378 C216 335 219 281 208 247 L152 247 C141 281 144 335 132 378 C125 405 103 402 98 375 C84 283 93 189 98 112 Z";
  }
  return "M103 116 C101 61 136 29 180 29 C224 29 259 61 257 116 C260 157 254 199 241 223 C233 238 219 241 213 224 C208 209 210 178 205 159 L155 159 C150 178 152 209 147 224 C141 241 127 238 119 223 C106 199 100 157 103 116 Z";
}

/* Mái / tóc mái phía trước */
function frontHairPath(gender, length, texture) {
  if (length === "thin") {
    return "M111 121 C109 72 137 37 180 37 C223 37 251 72 249 121 C240 99 228 83 212 75 C204 84 193 89 180 91 C167 89 156 84 148 75 C132 83 120 99 111 121 Z";
  }

  if (gender === "male") {
    if (length === "medium") {
      return "M109 119 C107 69 136 35 180 35 C225 35 253 69 251 119 C242 87 227 68 210 59 C200 78 190 92 178 100 C164 92 154 79 148 63 C130 76 118 95 109 119 Z";
    }
    return "M111 121 C109 72 136 39 180 39 C224 39 251 72 249 121 C240 94 228 77 212 67 C204 80 193 88 180 91 C167 88 156 80 148 67 C132 77 120 94 111 121 Z";
  }

  if (texture === "curly") {
    return "M108 124 C106 70 136 31 180 31 C224 31 254 70 252 124 C245 102 236 85 221 74 C213 94 201 110 187 121 C177 106 166 91 157 77 C142 90 124 106 108 124 Z";
  }
  if (texture === "wave") {
    return "M107 124 C105 68 136 30 180 30 C225 30 255 68 253 124 C246 104 234 88 218 77 C209 96 198 112 184 124 C176 110 164 95 154 80 C138 93 121 108 107 124 Z";
  }
  if (texture === "wavy") {
    return "M108 124 C106 70 136 31 180 31 C224 31 254 70 252 124 C245 102 236 85 221 74 C213 94 201 110 187 121 C177 106 166 91 157 77 C142 90 124 106 108 124 Z";
  }
  return "M109 124 C107 71 136 32 180 32 C224 32 253 71 251 124 C243 100 233 82 219 70 C211 91 200 107 187 118 C177 104 165 88 155 73 C139 86 122 103 109 124 Z";
}

/* Lọn tóc hai bên rủ xuống, giúp thấy rõ độ dài */
function sideLocks(gender, length) {
  if (length === "thin") return "";

  if (gender === "male") {
    if (length === "long") {
      return `
        <path d="M110 116 C101 168 104 252 121 335 C136 314 145 225 141 136 Z" fill="var(--hair)"/>
        <path d="M250 116 C259 168 256 252 239 335 C224 314 215 225 219 136 Z" fill="var(--hair)"/>
      `;
    }
    if (length === "medium") {
      return `
        <path d="M112 118 C106 146 107 182 116 211 C126 195 131 163 130 126 Z" fill="var(--hair)"/>
        <path d="M248 118 C254 146 253 182 244 211 C234 195 229 163 230 126 Z" fill="var(--hair)"/>
      `;
    }
    return `
      <path d="M114 120 C111 138 112 158 117 175 C124 163 126 142 124 126 Z" fill="var(--hair)"/>
      <path d="M246 120 C249 138 248 158 243 175 C236 163 234 142 236 126 Z" fill="var(--hair)"/>
    `;
  }

  if (length === "long") {
    return `
      <path d="M108 114 C96 173 99 267 119 358 C136 335 147 232 143 134 Z" fill="var(--hair)"/>
      <path d="M252 114 C264 173 261 267 241 358 C224 335 213 232 217 134 Z" fill="var(--hair)"/>
    `;
  }
  if (length === "medium") {
    return `
      <path d="M109 115 C99 161 102 227 116 290 C130 270 138 199 136 132 Z" fill="var(--hair)"/>
      <path d="M251 115 C261 161 258 227 244 290 C230 270 222 199 224 132 Z" fill="var(--hair)"/>
    `;
  }
  return `
    <path d="M111 116 C102 149 103 186 114 214 C127 198 133 166 131 127 Z" fill="var(--hair)"/>
    <path d="M249 116 C258 149 257 186 246 214 C233 198 227 166 229 127 Z" fill="var(--hair)"/>
  `;
}

/* Các nét gợi chất liệu tóc: thẳng / xoăn nhẹ / xoăn lọn / uốn sóng */
function hairStrandMarks(gender, length, texture) {
  if (length === "thin") {
    return `
      <g fill="none" stroke="var(--hair)" stroke-linecap="round" opacity="0.42">
        <path d="M132 82 C140 68 151 59 164 55" stroke-width="1.6"/>
        <path d="M190 55 C205 61 217 72 225 86" stroke-width="1.4"/>
        <path d="M142 96 C151 85 161 80 171 78" stroke-width="1.2"/>
        <path d="M194 78 C206 81 217 89 224 99" stroke-width="1.1"/>
      </g>
      <g fill="var(--hair)" opacity="0.26">
        <circle cx="155" cy="68" r="1.1"/><circle cx="166" cy="62" r="1"/>
        <circle cx="181" cy="59" r="1.1"/><circle cx="197" cy="64" r="1"/>
        <circle cx="209" cy="72" r="1.1"/><circle cx="145" cy="77" r="1"/>
      </g>
    `;
  }

  const maleShort = gender === "male" && length === "short";
  const sideTop = maleShort ? 150 : length === "long" ? 165 : length === "medium" ? 160 : 145;
  const sideBottom = maleShort ? 204 : length === "long" ? 342 : length === "medium" ? 280 : 207;
  const span = sideBottom - sideTop;

  if (texture === "straight") {
    return `
      <g fill="none" stroke="var(--hair-light)" stroke-linecap="round" opacity="0.5">
        <path d="M135 92 C147 71 161 59 178 54" stroke-width="2.7"/>
        <path d="M160 104 C172 86 188 73 207 66" stroke-width="2.2"/>
        <path d="M124 ${sideTop} C116 ${sideTop + span * 0.32} 117 ${sideTop + span * 0.68} 124 ${sideBottom}" stroke-width="1.8" opacity="0.65"/>
        <path d="M236 ${sideTop} C244 ${sideTop + span * 0.32} 243 ${sideTop + span * 0.68} 236 ${sideBottom}" stroke-width="1.8" opacity="0.65"/>
      </g>
      <g fill="none" stroke="var(--hair-shade)" stroke-linecap="round" opacity="0.25">
        <path d="M149 111 C161 98 173 92 188 88" stroke-width="1.5"/>
        <path d="M120 ${sideTop + 22} C113 ${sideTop + span * 0.4} 115 ${sideTop + span * 0.75} 123 ${sideBottom - 12}" stroke-width="1.2"/>
        <path d="M240 ${sideTop + 22} C247 ${sideTop + span * 0.4} 245 ${sideTop + span * 0.75} 237 ${sideBottom - 12}" stroke-width="1.2"/>
      </g>
    `;
  }

  if (texture === "curly") {
    return `
      <g fill="none" stroke="var(--hair-light)" stroke-linecap="round" opacity="0.6">
        <path d="M130 93 c-8 7 -8 16 0 22 c8 6 8 15 0 21" stroke-width="2.2"/>
        <path d="M150 105 c-8 7 -8 16 0 22 c8 6 8 15 0 21" stroke-width="2"/>
        <path d="M207 78 c8 6 8 15 0 21 c-8 6 -8 15 0 22" stroke-width="2"/>
        <path d="M120 ${sideTop + 16} c-9 7 -9 17 0 24 c9 7 9 17 0 24 c-9 7 -9 17 0 24" stroke-width="2.6"/>
        <path d="M240 ${sideTop + 16} c9 7 9 17 0 24 c-9 7 -9 17 0 24 c9 7 9 17 0 24" stroke-width="2.6"/>
        <path d="M129 ${sideTop + 43} c-9 7 -9 17 0 24 c9 7 9 17 0 24" stroke-width="1.5" opacity="0.65"/>
        <path d="M231 ${sideTop + 43} c9 7 9 17 0 24 c-9 7 -9 17 0 24" stroke-width="1.5" opacity="0.65"/>
      </g>
      <g fill="none" stroke="var(--hair-shade)" stroke-linecap="round" opacity="0.3">
        <path d="M141 101 c-7 6 -7 14 0 20" stroke-width="2"/>
        <path d="M219 84 c7 6 7 14 0 20" stroke-width="2"/>
      </g>
    `;
  }

  if (texture === "wave") {
    return `
      <g fill="none" stroke="var(--hair-light)" stroke-linecap="round" opacity="0.54">
        <path d="M132 95 C148 79 164 89 180 70 C193 84 208 80 222 65" stroke-width="2.7"/>
        <path d="M149 108 C164 95 178 102 190 91" stroke-width="2"/>
        <path d="M122 ${sideTop + 8} C108 ${sideTop + 38} 136 ${sideTop + 62} 120 ${sideTop + 92} C108 ${sideTop + 116} 132 ${sideTop + 138} 119 ${sideBottom}" stroke-width="3"/>
        <path d="M238 ${sideTop + 8} C252 ${sideTop + 38} 224 ${sideTop + 62} 240 ${sideTop + 92} C252 ${sideTop + 116} 228 ${sideTop + 138} 241 ${sideBottom}" stroke-width="3"/>
      </g>
      <g fill="none" stroke="var(--hair-shade)" stroke-linecap="round" opacity="0.26">
        <path d="M137 118 C124 142 146 158 133 180 C122 199 141 214 132 232" stroke-width="1.5"/>
        <path d="M223 118 C236 142 214 158 227 180 C238 199 219 214 228 232" stroke-width="1.5"/>
      </g>
    `;
  }

  /* Xoăn nhẹ */
  return `
    <g fill="none" stroke="var(--hair-light)" stroke-linecap="round" opacity="0.52">
      <path d="M133 94 C145 78 158 83 168 68 C181 82 196 77 209 62" stroke-width="2.4"/>
      <path d="M147 107 C160 94 172 100 184 89" stroke-width="1.8"/>
      <path d="M123 ${sideTop + 8} C111 ${sideTop + 35} 132 ${sideTop + 58} 120 ${sideTop + 88} C111 ${sideTop + 110} 129 ${sideTop + 134} 121 ${sideBottom}" stroke-width="2.5"/>
      <path d="M237 ${sideTop + 8} C249 ${sideTop + 35} 228 ${sideTop + 58} 240 ${sideTop + 88} C249 ${sideTop + 110} 231 ${sideTop + 134} 239 ${sideBottom}" stroke-width="2.5"/>
    </g>
    <g fill="none" stroke="var(--hair-shade)" stroke-linecap="round" opacity="0.24">
      <path d="M137 121 C126 144 143 160 133 182" stroke-width="1.4"/>
      <path d="M223 121 C234 144 217 160 227 182" stroke-width="1.4"/>
    </g>
  `;
}

/* Phụ kiện nhỏ vẽ lên tóc */
function accessoryMarks(ids) {
  const list = Array.isArray(ids) ? ids : [];
  let out = "";

  if (list.includes("pearl")) {
    out += `
      <g transform="translate(227 127) rotate(22)">
        <rect x="-3" y="0" width="6" height="34" rx="3" fill="#FFF8F0" stroke="#D9BFA7" stroke-width="1.2"/>
        <circle cx="0" cy="8" r="4.7" fill="#FFFDF8" stroke="#D9BFA7" stroke-width="1"/>
        <circle cx="0" cy="18" r="4.7" fill="#FFFDF8" stroke="#D9BFA7" stroke-width="1"/>
        <circle cx="0" cy="28" r="4.7" fill="#FFFDF8" stroke="#D9BFA7" stroke-width="1"/>
        <circle cx="-1.5" cy="6.5" r="1.1" fill="#FFFFFF"/>
        <circle cx="-1.5" cy="16.5" r="1.1" fill="#FFFFFF"/>
        <circle cx="-1.5" cy="26.5" r="1.1" fill="#FFFFFF"/>
      </g>
    `;
  }

  if (list.includes("flower")) {
    out += `
      <g transform="translate(129 128)">
        <circle cx="0" cy="-8" r="5.4" fill="var(--accent)" opacity="0.82"/>
        <circle cx="7.6" cy="-2.5" r="5.4" fill="var(--accent)" opacity="0.78"/>
        <circle cx="4.7" cy="6.5" r="5.4" fill="var(--accent)" opacity="0.74"/>
        <circle cx="-4.7" cy="6.5" r="5.4" fill="var(--accent)" opacity="0.78"/>
        <circle cx="-7.6" cy="-2.5" r="5.4" fill="var(--accent)" opacity="0.82"/>
        <circle cx="0" cy="0" r="4.2" fill="#F7D8A8" stroke="#D8B47E" stroke-width="0.8"/>
      </g>
    `;
  }

  if (list.includes("headband")) {
    out += `
      <path d="M117 76 C132 45 157 32 180 32 C203 32 228 45 243 76" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" opacity="0.72"/>
      <path d="M117 76 C132 45 157 32 180 32 C203 32 228 45 243 76" fill="none" stroke="#FFF8F0" stroke-width="2" stroke-linecap="round" opacity="0.35"/>
      <path d="M205 48 C216 52 226 60 234 69" fill="none" stroke="var(--accent-deep)" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    `;
  }

  if (list.includes("turban")) {
    out += `
      <g>
        <path d="M111 101 C122 55 148 34 180 34 C212 34 238 55 249 101 C231 82 206 72 180 72 C154 72 129 82 111 101 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6" opacity="0.94"/>
        <path d="M229 65 C242 61 251 67 253 78 C243 77 235 80 230 87 C227 80 226 72 229 65 Z" fill="var(--accent)" opacity="0.8"/>
        <path d="M122 88 C140 70 159 63 180 63" fill="none" stroke="#FFF8F0" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
      </g>
    `;
  }

  return out;
}

/* Tạo toàn bộ SVG minh hoạ */
function buildHairMarkup(cfg, accessories = []) {
  const color = COLORS.find((item) => item.id === cfg.color) || COLORS[2];
  const palette = hairPalette(color.hex);
  const genderName = GENDERS[cfg.gender]?.name || "Nữ";
  const lengthName = ((LENGTHS[cfg.gender] || []).find((item) => item.id === cfg.length) || (LENGTHS.female || []).find((item) => item.id === cfg.length))?.name || "";
  const textureName = TEXTURES.find((item) => item.id === cfg.texture)?.name || "";
  const label = `Minh hoạ tóc ${genderName.toLowerCase()}, ${lengthName.toLowerCase()}, ${textureName.toLowerCase()}, màu ${color.name.toLowerCase()}`;

  /* Ảnh thật được xử lý ở paintDesignPreview; hàm này chỉ vẽ SVG dự phòng. */
  const uid = "hair" + (++svgIdCounter);
  const isThin = cfg.length === "thin";
  const isFemale = cfg.gender === "female";
  const facePath = isFemale
    ? "M114 116 C114 67 143 41 180 41 C217 41 246 67 246 116 C246 157 236 193 211 218 C200 230 190 236 180 238 C170 236 160 230 149 218 C124 193 114 157 114 116 Z"
    : "M111 116 C111 65 142 39 180 39 C218 39 249 65 249 116 C249 156 240 190 216 215 C205 226 194 232 180 234 C166 232 155 226 144 215 C120 190 111 156 111 116 Z";

  const back = backHairPath(cfg.gender, cfg.length);
  const thinBack = isThin
    ? `<g opacity="0.15"><path d="M108 122 C105 66 137 32 180 32 C223 32 255 66 252 122 C248 172 238 210 222 230 C232 190 228 140 214 96 C196 111 164 111 146 96 C132 140 128 190 138 230 C122 210 112 172 108 122Z" fill="var(--hair)"/></g>`
    : "";

  const earY = 147;
  const eyeY = 143;
  const browY = isFemale ? 126 : 124;

  return `
    <svg viewBox="0 0 360 440" role="img" aria-label="${label}" focusable="false"
         style="--hair:${color.hex};--hair-light:${palette.light};--hair-shade:${palette.shade};">
      <defs>
        <linearGradient id="${uid}-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8DCC7"/>
          <stop offset="0.58" stop-color="#F0C8AE"/>
          <stop offset="1" stop-color="#E3B093"/>
        </linearGradient>
        <linearGradient id="${uid}-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#EFD9C8"/>
          <stop offset="1" stop-color="#E3C5B2"/>
        </linearGradient>
      </defs>

      <!-- Bóng đổ mềm -->
      <ellipse cx="180" cy="414" rx="106" ry="14" fill="#8A5A3D" opacity="0.09"/>

      <!-- Tóc phía sau -->
      ${thinBack}
      ${back ? `<path d="${back}" fill="var(--hair)"/>` : ""}

      <!-- Cổ và bờ vai -->
      <path d="M157 232 L156 310 C164 326 196 326 204 310 L203 232 Z" fill="url(#${uid}-skin)"/>
      <path d="M158 267 C169 279 191 279 202 267 L202 291 C190 300 170 300 158 291 Z" fill="#C98C70" opacity="0.22"/>

      <path d="M52 440 C58 381 100 344 146 326 C156 350 166 362 180 364 C194 362 204 350 214 326 C260 344 302 381 308 440 Z" fill="url(#${uid}-cloth)"/>
      <path d="M146 326 C157 351 167 362 180 364 C193 362 203 351 214 326" fill="none" stroke="#FFF8F0" stroke-width="2" opacity="0.5"/>
      <path d="M83 388 C107 359 130 344 151 337" fill="none" stroke="#FFF8F0" stroke-width="1.4" opacity="0.26"/>
      <path d="M277 388 C253 359 230 344 209 337" fill="none" stroke="#FFF8F0" stroke-width="1.4" opacity="0.26"/>

      <!-- Tai -->
      <ellipse cx="${isFemale ? 113 : 111}" cy="${earY}" rx="10" ry="18" fill="url(#${uid}-skin)"/>
      <ellipse cx="${isFemale ? 247 : 249}" cy="${earY}" rx="10" ry="18" fill="url(#${uid}-skin)"/>
      <path d="M110 ${earY - 6} C116 ${earY - 2} 116 ${earY + 7} 111 ${earY + 10}" fill="none" stroke="#CD8E72" stroke-width="1.1" opacity="0.45"/>
      <path d="M250 ${earY - 6} C244 ${earY - 2} 244 ${earY + 7} 249 ${earY + 10}" fill="none" stroke="#CD8E72" stroke-width="1.1" opacity="0.45"/>

      <!-- Khuôn mặt -->
      <path d="${facePath}" fill="url(#${uid}-skin)"/>
      <path d="M126 192 C138 218 158 232 180 235 C202 232 222 218 234 192" fill="none" stroke="#D79B7F" stroke-width="1.1" opacity="0.22"/>

      <!-- Má hồng rất nhẹ -->
      <ellipse cx="145" cy="172" rx="14" ry="8" fill="#DE9A8F" opacity="0.16"/>
      <ellipse cx="215" cy="172" rx="14" ry="8" fill="#DE9A8F" opacity="0.16"/>

      <!-- Lông mày -->
      <path d="M145 ${browY} C153 ${browY - 5} 164 ${browY - 5} 171 ${browY}" fill="none" stroke="#5C4136" stroke-width="${isFemale ? 2.4 : 3.2}" stroke-linecap="round" opacity="0.88"/>
      <path d="M189 ${browY} C196 ${browY - 5} 207 ${browY - 5} 215 ${browY}" fill="none" stroke="#5C4136" stroke-width="${isFemale ? 2.4 : 3.2}" stroke-linecap="round" opacity="0.88"/>

      <!-- Mắt -->
      <path d="M145 ${eyeY} C151 ${eyeY - 7} 163 ${eyeY - 7} 169 ${eyeY} C163 ${eyeY + 7} 151 ${eyeY + 7} 145 ${eyeY} Z" fill="#4A3B35"/>
      <path d="M191 ${eyeY} C197 ${eyeY - 7} 209 ${eyeY - 7} 215 ${eyeY} C209 ${eyeY + 7} 197 ${eyeY + 7} 191 ${eyeY} Z" fill="#4A3B35"/>
      <circle cx="155" cy="${eyeY - 2}" r="1.5" fill="#FFFDF9"/>
      <circle cx="201" cy="${eyeY - 2}" r="1.5" fill="#FFFDF9"/>
      ${isFemale ? `
        <path d="M143 ${eyeY - 1} C150 ${eyeY - 10} 165 ${eyeY - 10} 172 ${eyeY - 1}" fill="none" stroke="#4A3B35" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M189 ${eyeY - 1} C196 ${eyeY - 10} 211 ${eyeY - 10} 218 ${eyeY - 1}" fill="none" stroke="#4A3B35" stroke-width="1.5" stroke-linecap="round"/>
      ` : ""}

      <!-- Mũi -->
      <path d="M180 149 C178 160 176 166 172 170 C176 174 185 174 189 170" fill="none" stroke="#C98C70" stroke-width="1.5" stroke-linecap="round" opacity="0.58"/>

      <!-- Môi -->
      <path d="M166 189 C173 184 187 184 194 189 C188 198 172 198 166 189 Z" fill="#C97F78" opacity="0.88"/>
      <path d="M169 190 C176 192 184 192 191 190" fill="none" stroke="#A95F5E" stroke-width="1" stroke-linecap="round" opacity="0.55"/>

      <!-- Tóc phía trước -->
      <path d="${frontHairPath(cfg.gender, cfg.length, cfg.texture)}" fill="var(--hair)"/>
      ${sideLocks(cfg.gender, cfg.length)}
      ${hairStrandMarks(cfg.gender, cfg.length, cfg.texture)}

      <!-- Phụ kiện đi kèm -->
      ${accessoryMarks(accessories)}

      <!-- Khuyên tai nhỏ cho phong cách nữ -->
      ${isFemale ? `
        <circle cx="111" cy="${earY + 27}" r="3.1" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.85"/>
        <circle cx="249" cy="${earY + 27}" r="3.1" fill="none" stroke="var(--accent)" stroke-width="1.5" opacity="0.85"/>
      ` : ""}
    </svg>
  `;
}

/* Vẽ / cross-fade minh hoạ vào một canvas */
function paintHairCanvas(canvas, cfg, accessories = []) {
  if (!canvas) return;

  const structureKey = `${cfg.gender}|${cfg.length}|${cfg.texture}|${(accessories || []).slice().sort().join(",")}`;
  const color = COLORS.find((item) => item.id === cfg.color) || COLORS[2];
  const palette = hairPalette(color.hex);
  const current = canvas.querySelector(".hair-layer.is-visible");

  /* Chỉ đổi màu: cập nhật biến CSS để màu chuyển dần, không dựng lại SVG */
  if (current && current.dataset.structure === structureKey) {
    current.style.setProperty("--hair", color.hex);
    current.style.setProperty("--hair-light", palette.light);
    current.style.setProperty("--hair-shade", palette.shade);
    return;
  }

  const layer = document.createElement("div");
  layer.className = "hair-layer";
  layer.dataset.structure = structureKey;
  layer.style.setProperty("--hair", color.hex);
  layer.style.setProperty("--hair-light", palette.light);
  layer.style.setProperty("--hair-shade", palette.shade);
  layer.innerHTML = buildHairMarkup(cfg, accessories);
  canvas.appendChild(layer);

  requestAnimationFrame(() => {
    layer.classList.add("is-visible");
  });

  $$(".hair-layer", canvas).forEach((oldLayer) => {
    if (oldLayer !== layer) {
      oldLayer.classList.remove("is-visible");
      window.setTimeout(() => oldLayer.remove(), 820);
    }
  });
}

/* Chọn ảnh mannequin chụp thật gần nhất với kiểu tóc đang thiết kế. */
function getDesignerPhotoProduct(cfg) {
  /* Trước khi chọn gì, giữ một ảnh mẫu trung tính cố định; chỉ đổi khi có lựa chọn. */
  if (!state.gender && !state.length && !state.texture && !state.catalogProduct) {
    return PRODUCTS.find((product) => product.id === "wig-01") || null;
  }

  let productId = "wig-01";
  if (cfg.gender === "female") {
    if (cfg.length === "short" || cfg.length === "thin") productId = "wig-07";
    else if (cfg.length === "medium") productId = "wig-04";
    else if (cfg.texture === "straight") productId = "wig-02";
    else productId = "wig-01";
  } else if (cfg.length === "short" && cfg.texture === "straight") {
    productId = "wig-08";
  } else if (cfg.length === "thin") {
    productId = "wig-09";
  } else {
    productId = cfg.texture === "curly" ? "wig-09" : ((cfg.texture === "wavy" || cfg.texture === "wave") ? "wig-10" : "wig-08");
  }
  return PRODUCTS.find((product) => product.id === productId) || null;
}

function getDesignerPhotoCandidates(cfg, photoKey) {
  const candidates = [];
  const addSource = (source) => {
    if (!source) return;
    imageSourceCandidates(source).forEach((candidate) => {
      if (!candidates.includes(candidate)) candidates.push(candidate);
    });
  };

  /* Cho phép sau này thêm ảnh chụp riêng cho đúng tổ hợp vào images/design/. */
  const nothingChosen = !state.gender && !state.length && !state.texture && !state.catalogProduct;
  /* Mới chọn Nam/Nữ, chưa chọn độ dài hay kiểu tóc: hiện ảnh chân dung của giới tính đó. */
  if (state.gender && !state.length && !state.texture && !state.catalogProduct) {
    addSource(designPhotoSrc("gender", cfg.gender));
  }
  if (!nothingChosen) {
    /* Ưu tiên bộ ảnh AI dùng chung: đúng độ dài trước, rồi kiểu tóc (nữ), rồi ảnh phong cách. */
    if (state.texture) {
      if (state.color) addSource(designComboSrc(cfg.gender, cfg.length, cfg.texture, state.color));
      addSource(designComboSrc(cfg.gender, cfg.length, cfg.texture));
    }
    addSource(designPhotoSrc("length", cfg.length, cfg.gender));
    if (cfg.gender !== "male") addSource(designPhotoSrc("texture", cfg.texture));
    addSource(designPhotoSrc("gender", cfg.gender));
    /* Sau đó mới tới ảnh chụp riêng theo tổ hợp (nếu có) trong IMAGE_CONFIG.design. */
    addSource(DESIGN_PREVIEW_IMAGES[photoKey]);
  }

  const product = getDesignerPhotoProduct(cfg);
  if (product) {
    const colorSource = getProductColorImagePath(product, cfg.color, 0);
    addSource(colorSource);
    if (colorSource !== product.image) addSource(product.image);
  }
  return candidates;
}

/* Bật/tắt hiệu ứng chờ khi đang dò ảnh xem trước. */
function setPreviewLoading(loading) {
  const stage = $("#designerCanvas")?.closest(".preview__stage");
  if (stage) stage.classList.toggle("is-loading", Boolean(loading));
}

/* Ưu tiên ảnh thật đúng tổ hợp; nếu chưa có, dùng ảnh sản phẩm gần nhất. */
function paintDesignPreview(canvas, cfg, accessories = []) {
  if (!canvas) return;

  const photoKey = `${cfg.gender}-${cfg.length}-${cfg.texture}`;
  const candidates = getDesignerPhotoCandidates(cfg, photoKey);
  const current = canvas.querySelector(".hair-layer.is-visible");
  if (!current || !current.classList.contains("hair-layer--photo")) {
    paintHairCanvas(canvas, cfg, accessories);
  }

  let index = 0;
  const tryNextPhoto = () => {
    if (index >= candidates.length) {
      if (current?.classList.contains("hair-layer--photo")) {
        current.classList.remove("is-visible");
      }
      setPreviewLoading(false);
      paintHairCanvas(canvas, cfg, accessories);
      return;
    }

    const photoPath = candidates[index++];
    const status = DESIGN_IMAGE_STATUS[photoPath];
    if (status === "missing") {
      tryNextPhoto();
      return;
    }
    if (status === "ok") {
      setPreviewLoading(false);
      paintPhotoPreview(canvas, photoKey, photoPath, cfg, accessories);
      return;
    }
    if (status === "loading") {
      setPreviewLoading(true);
      return;
    }

    setPreviewLoading(true);
    DESIGN_IMAGE_STATUS[photoPath] = "loading";
    const probe = new Image();
    probe.onload = () => {
      DESIGN_IMAGE_STATUS[photoPath] = "ok";
      setPreviewLoading(false);
      paintDesignPreview(canvas, previewConfig(), state.accessories);
    };
    probe.onerror = () => {
      DESIGN_IMAGE_STATUS[photoPath] = "missing";
      tryNextPhoto();
    };
    probe.src = photoPath;
  };

  tryNextPhoto();
}

function paintPhotoPreview(canvas, photoKey, photoPath, cfg, accessories = []) {
  const accKey = (accessories || []).slice().sort().join(",");
  const structureKey = `photo|${photoKey}|${photoPath}|${state.color || "none"}|${accKey}`;
  const current = canvas.querySelector(".hair-layer.is-visible");

  if (current && current.dataset.structure === structureKey) return;

  const genderName = GENDERS[cfg.gender]?.name || "";
  const lengthName = ((LENGTHS[cfg.gender] || []).find((item) => item.id === cfg.length) || (LENGTHS.female || []).find((item) => item.id === cfg.length))?.name || "";
  const textureName = TEXTURES.find((item) => item.id === cfg.texture)?.name || "";
  const fitting = `${genderName} · ${lengthName} · ${textureName}`;
  const color = COLORS.find((item) => item.id === cfg.color) || COLORS[2];
  const hasChosenColor = Boolean(state.color);
  const accItems = (accessories || []).map((id) => getAccessory(id)).filter(Boolean);

  const accMarkup = accItems.slice(0, 2).map((item) => (
    `<span class="photo-overlay__acc">${accessoryIcon(item.id)}${escapeHTML(item.short || item.name)}</span>`
  )).join("");
  const moreMarkup = accItems.length > 2 ? `<span class="photo-overlay__more">+${accItems.length - 2}</span>` : "";

  const layer = document.createElement("div");
  layer.className = "hair-layer hair-layer--photo";
  layer.dataset.structure = structureKey;
  layer.innerHTML = `
    <img src="${escapeHTML(photoPath)}" alt="Ảnh thật: ${escapeHTML(fitting)}" loading="eager">
    <div class="photo-overlay" aria-hidden="true">
      <span class="photo-overlay__color"><span class="photo-overlay__dot" style="--sw:${hasChosenColor ? color.hex : "#CBB9AA"}"></span>${escapeHTML(hasChosenColor ? color.name : "Chưa chọn màu")}</span>
      <span class="photo-overlay__acc-group">${accMarkup}${moreMarkup}</span>
    </div>
  `;
  canvas.appendChild(layer);

  requestAnimationFrame(() => layer.classList.add("is-visible"));

  $$(".hair-layer", canvas).forEach((oldLayer) => {
    if (oldLayer !== layer) {
      oldLayer.classList.remove("is-visible");
      window.setTimeout(() => oldLayer.remove(), 820);
    }
  });
}

/* ============================================================
   5. RENDER CÁC LỰA CHỌN
   ============================================================ */
function lengthIcon(length, gender) {
  if (length === "thin") {
    return `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <path d="M18 30c0-9 6.2-16 14-16s14 7 14 16" opacity="0.9"/>
        <path d="M17 31c-3 0-5 2.3-5 5.2 0 2.8 2 5 5 5" opacity="0.6"/>
        <path d="M47 31c3 0 5 2.3 5 5.2 0 2.8-2 5-5 5" opacity="0.6"/>
        <path d="M22 26c2.8 1.6 6 2.1 10 1.6M42 26c-2.7 1.5-5.8 2-9.5 1.6" opacity="0.45"/>
        <circle cx="26" cy="20" r="0.8" fill="currentColor" stroke="none"/>
        <circle cx="32" cy="17" r="0.8" fill="currentColor" stroke="none"/>
        <circle cx="38" cy="20" r="0.8" fill="currentColor" stroke="none"/>
      </svg>
    `;
  }

  const endY = length === "long" ? 55 : length === "medium" ? 48 : 39;
  const width = gender === "male" ? 13 : 15;
  return `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
      <path d="M32 11c-8.8 0-15 6.5-15 16v${length === "long" ? 3 : 1}c0 5 3.6 8.4 9 8.4s9-3.4 9-8.4v-${length === "long" ? 3 : 1}c0-9.5-6.2-16-15-16Z" opacity="0.35"/>
      <path d="M18 28c0-10 6.2-17 14-17s14 7 14 17v2c0 5.6-4.5 9.5-10.5 9.5S25 35.6 25 30" opacity="0.9"/>
      <path d="M18 30c-3 0-5 2.3-5 5.2 0 2.8 2 5 5 5M46 30c3 0 5 2.3 5 5.2 0 2.8-2 5-5 5" opacity="0.6"/>
      <path d="M17 33c-1.5 6.5-1.4 12.5.5 ${endY - 33}M47 33c1.5 6.5 1.4 12.5-.5 ${endY - 33}" opacity="0.9" stroke-width="${width / 7.5}"/>
      <path d="M20 22c3.3 2.3 7.6 3.1 12 2.4M44 22c-3.3 2.3-7.6 3.1-12 2.4" opacity="0.42"/>
    </svg>
  `;
}

function textureIcon(texture) {
  const strokes = {
    straight: `
      <path d="M12 12c4 9 4 22 0 33M23 10c5 11 5 26 0 38M34 12c4 9 4 22 0 33M45 10c5 11 5 26 0 38" />
    `,
    wavy: `
      <path d="M11 10c8 6-7 12 1 18 8 6-7 12 1 18 4 3 3 6 1 9M24 8c8 6-7 12 1 18 8 6-7 12 1 18 4 3 3 6 1 9M37 10c8 6-7 12 1 18 8 6-7 12 1 18 4 3 3 6 1 9M50 8c8 6-7 12 1 18 8 6-7 12 1 18 4 3 3 6 1 9" />
    `,
    curly: `
      <path d="M13 11c-6 5-6 11 0 16 6 5 6 11 0 16-6 5-6 11 0 16M26 10c-6 5-6 11 0 16 6 5 6 11 0 16-6 5-6 11 0 16M39 11c-6 5-6 11 0 16 6 5 6 11 0 16-6 5-6 11 0 16M52 10c-6 5-6 11 0 16 6 5 6 11 0 16-6 5-6 11 0 16" />
    `,
    wave: `
      <path d="M8 20c8-7 14 7 22 0s14 7 22 0M8 31c8-7 14 7 22 0s14 7 22 0M8 42c8-7 14 7 22 0s14 7 22 0" />
    `
  };
  return `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      ${strokes[texture] || strokes.straight}
    </svg>
  `;
}

function accessoryIcon(id) {
  const icons = {
    pearl: `
      <rect x="21" y="12" width="7" height="36" rx="3.5" transform="rotate(18 24 30)"/>
      <circle cx="29" cy="20" r="4.5"/><circle cx="31.5" cy="31" r="4.5"/><circle cx="34" cy="42" r="4.5"/>
    `,
    flower: `
      <circle cx="32" cy="18" r="6"/><circle cx="43" cy="27" r="6"/><circle cx="39" cy="40" r="6"/><circle cx="25" cy="40" r="6"/><circle cx="21" cy="27" r="6"/><circle cx="32" cy="30" r="4"/>
    `,
    headband: `
      <path d="M12 40c1-14 8.7-24 20-24s19 10 20 24"/>
      <path d="M12 40c-2 1-2 5 1 5 3 0 4-3 2-5M52 40c2 1 2 5-1 5-3 0-4-3-2-5"/>
      <path d="M25 18c4 2 9 2 14 0" opacity="0.55"/>
    `,
    turban: `
      <path d="M10 38c3-14 10-22 22-22s19 8 22 22"/>
      <path d="M10 38c8-7 14-10 22-10s14 3 22 10"/>
      <path d="M43 18c7 3 10 9 8 16 5-1 8-5 7-10-1-6-8-9-15-6Z"/>
      <path d="M20 26c7-5 17-5 24 0" opacity="0.55"/>
    `
  };
  return `
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      ${icons[id] || icons.pearl}
    </svg>
  `;
}

/* Ảnh AI trong thẻ lựa chọn; nếu ảnh lỗi thì hiện lại icon SVG. */
function choicePhotoMarkup(src, icon) {
  if (!src) return `<span class="choice-icon" aria-hidden="true">${icon}</span>`;
  return `
    <span class="choice-photo">
      <img src="${src}" alt="" loading="lazy" decoding="async"
           onerror="this.closest('.choice-photo').classList.add('is-missing')">
      <span class="choice-photo__fallback" aria-hidden="true">${icon}</span>
    </span>
  `;
}

function renderLengthOptions() {
  const container = $("#lengthOptions");
  if (!container) return;
  const options = LENGTHS[state.gender] || [];

  if (!options.length) {
    container.innerHTML = `<p class="step-sub" style="grid-column:1/-1;">Bạn chọn phong cách ở bước trước nhé.</p>`;
    return;
  }

  container.innerHTML = options.map((option) => {
    const photo = designPhotoSrc("length", option.id, state.gender);
    return `
    <button class="choice-card option-card${photo ? " card--media" : ""}${state.length === option.id ? " is-selected" : ""}"
            type="button" data-length="${option.id}" aria-pressed="${state.length === option.id}">
      ${choicePhotoMarkup(photo, lengthIcon(option.id, state.gender))}
      <span class="choice-copy">
        <span class="choice-name">${option.name}</span>
        <span class="choice-desc">${option.desc}</span>
        <span class="choice-price${option.price === 0 ? " choice-price--muted" : ""}">${priceText(option.price)}</span>
      </span>
      <span class="choice-check" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.3 3.2 3.1L13 4.7"/></svg>
      </span>
    </button>
  `;
  }).join("");
}

function renderTextureOptions() {
  const container = $("#textureOptions");
  if (!container) return;

  container.innerHTML = texturesFor(state.gender).map((option) => {
    const photo = state.gender && state.length
      ? designComboSrc(state.gender, state.length, option.id)
      : designPhotoSrc("texture", option.id);
    return `
    <button class="choice-card option-card${photo ? " card--media" : ""}${state.texture === option.id ? " is-selected" : ""}"
            type="button" data-texture="${option.id}" aria-pressed="${state.texture === option.id}">
      ${choicePhotoMarkup(photo, textureIcon(option.id))}
      <span class="choice-copy">
        <span class="choice-name">${option.name}</span>
        <span class="choice-desc">${option.desc}</span>
        <span class="choice-price${option.price === 0 ? " choice-price--muted" : ""}">${priceText(option.price)}</span>
      </span>
      <span class="choice-check" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.3 3.2 3.1L13 4.7"/></svg>
      </span>
    </button>
  `;
  }).join("");
}

function renderColorOptions() {
  const container = $("#colorOptions");
  if (!container) return;

  container.innerHTML = COLORS.map((color) => {
    const photo = state.gender && state.length && state.texture
      ? designComboSrc(state.gender, state.length, state.texture, color.id)
      : designPhotoSrc("color", color.id);
    const swatch = `<span class="color-card__dot" style="--sw:${color.hex}" aria-hidden="true"></span>`;
    return `
    <button class="color-card${photo ? " color-card--photo" : ""}${state.color === color.id ? " is-selected" : ""}"
            type="button" data-color="${color.id}" aria-pressed="${state.color === color.id}"
            aria-label="Màu ${color.name}, ${priceText(color.price)}">
      ${photo ? `
      <span class="color-card__photo">
        <img src="${photo}" alt="" loading="lazy" decoding="async"
             onerror="this.closest('.color-card__photo').classList.add('is-missing')">
        ${swatch}
      </span>
      ` : swatch}
      <span class="color-card__name">${color.name}</span>
      <span class="color-card__price">${priceText(color.price)}</span>
      <span class="color-card__check" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.3 3.2 3.1L13 4.7"/></svg>
      </span>
    </button>
  `;
  }).join("");
}

function availableAccessories() {
  const gender = state.gender || "female";
  return ACCESSORIES.filter((item) => {
    const allowed = ACCESSORY_GENDERS[item.id];
    return !allowed || allowed.includes(gender);
  });
}

function renderAccessoryOptions() {
  const container = $("#accessoryOptions");
  if (!container) return;

  container.innerHTML = availableAccessories().map((item) => {
    const selected = state.accessories.includes(item.id);
    const photo = designPhotoSrc("accessory", item.id);
    return `
      <button class="choice-card option-card${photo ? " card--media" : ""}${selected ? " is-selected" : ""}"
              type="button" data-accessory="${item.id}" aria-pressed="${selected}">
        ${choicePhotoMarkup(photo, accessoryIcon(item.id))}
        <span class="choice-copy">
          <span class="choice-name">${item.name}</span>
          <span class="choice-desc">${item.desc}</span>
          <span class="choice-price${item.price === 0 ? " choice-price--muted" : ""}">${priceText(item.price)}</span>
        </span>
        <span class="choice-check" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 8.3 3.2 3.1L13 4.7"/></svg>
        </span>
      </button>
    `;
  }).join("");
}

function renderSizeOptions() {
  const container = $("#sizeOptions");
  if (!container) return;

  container.innerHTML = DESIGN_SIZES.map((size) => {
    const selected = state.size === size.id;
    return `
      <button class="size-card${selected ? " is-selected" : ""}" type="button" data-size="${size.id}" aria-pressed="${selected}">
        <span class="size-card__icon" aria-hidden="true">${size.id === "custom" ? "＋" : size.id.toUpperCase()}</span>
        <span class="size-card__copy">
          <span class="size-card__name">${size.name}</span>
          <span class="size-card__desc">${size.desc}</span>
          <span class="size-card__price${size.price === 0 ? " size-card__price--muted" : ""}">${priceText(size.price)}</span>
        </span>
      </button>
    `;
  }).join("");

  updateSizeCustomPanel();
}

function updateSizeCustomPanel() {
  const panel = $("#sizeCustom");
  if (!panel) return;
  panel.hidden = state.size !== "custom";
}

/* ============================================================
   6. CẬP NHẬT UI
   ============================================================ */
let comboOptionsKey = "";
function refreshChoiceUI() {
  /* Ảnh ở bước 3 và 4 phụ thuộc phong cách + độ dài (+ kiểu tóc) nên dựng lại khi các lựa chọn này đổi. */
  const nextComboKey = `${state.gender}|${state.length}|${state.texture}`;
  if (nextComboKey !== comboOptionsKey) {
    comboOptionsKey = nextComboKey;
    renderTextureOptions();
    renderColorOptions();
  }

  $$(".gender-card[data-gender]").forEach((button) => {
    const active = state.gender === button.dataset.gender;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-length]").forEach((button) => {
    const active = state.length === button.dataset.length;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-texture]").forEach((button) => {
    const active = state.texture === button.dataset.texture;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-color]").forEach((button) => {
    const active = state.color === button.dataset.color;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  $$("[data-size]").forEach((button) => {
    const active = state.size === button.dataset.size;
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updateSizeCustomPanel();

  $$("[data-accessory]").forEach((button) => {
    const active = state.accessories.includes(button.dataset.accessory);
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updatePreview() {
  const canvas = $("#designerCanvas");
  if (!canvas) return;

  paintDesignPreview(canvas, previewConfig(), state.accessories);

  const nameEl = $("#previewName");
  const tagsEl = $("#previewTags");
  const totalEl = $("#previewTotal");
  const colorDot = $("#previewColorDot");
  const colorName = $("#previewColorName");

  if (!state.gender) {
    nameEl.textContent = "Thiết kế của bạn";
    tagsEl.innerHTML = `<span class="preview__tag">Bắt đầu từ bước 1</span>`;
    totalEl.textContent = "—";
    if (colorDot) colorDot.style.setProperty("--sw", "#7A4B33");
    if (colorName) colorName.textContent = "Màu tóc đang chọn";
    canvas.setAttribute("aria-label", "Minh hoạ mái tóc mẫu");
    updateChosenWig();
    return;
  }

  const length = getLength();
  const texture = getTexture();
  const color = getColor();

  nameEl.textContent = state.catalogProduct
    ? state.catalogProduct.name
    : state.length && state.texture
      ? `Tóc ${length.name.toLowerCase()} · ${texture.name.toLowerCase()}`
      : "Thiết kế đang hoàn thiện";

  const tagDefs = [{ label: GENDERS[state.gender].name, step: 1 }];
  if (length) tagDefs.push({ label: length.name, step: 2 });
  if (texture) tagDefs.push({ label: texture.name, step: 3 });
  if (state.color) tagDefs.push({ label: color.name, step: 4 });
  if (state.size) tagDefs.push({ label: getSizeLabel(), step: 5 });
  if (state.accessories.length) tagDefs.push({ label: `${state.accessories.length} phụ kiện`, step: 6 });

  tagsEl.innerHTML = tagDefs.map((tag) => (
    `<button class="preview__tag" type="button" data-edit-step="${tag.step}" aria-label="Sửa ${escapeHTML(tag.label)}">${escapeHTML(tag.label)}</button>`
  )).join("");
  totalEl.textContent = formatMoney(getOrderTotal());

  if (colorDot) colorDot.style.setProperty("--sw", color.hex);
  if (colorName) colorName.textContent = state.color ? color.name : "Chưa chọn màu";

  const accNames = state.accessories.map((id) => getAccessory(id)?.name).filter(Boolean);
  canvas.setAttribute(
    "aria-label",
    `Ảnh xem trước tóc ${GENDERS[state.gender].name.toLowerCase()}${length ? ", " + length.name.toLowerCase() : ""}${texture ? ", " + texture.name.toLowerCase() : ""}${state.color ? ", màu " + color.name.toLowerCase() : ""}${state.size ? ", " + getSizeLabel().toLowerCase() : ""}${accNames.length ? ", kèm " + accNames.join(", ") : ""}`
  );

  updateChosenWig();
}

function priceBreakdownRows() {
  if (state.catalogProduct) {
    return [{ label: `${state.catalogProduct.name} · bộ có sẵn`, value: state.catalogProduct.price }];
  }

  const rows = [];
  if (state.gender) {
    rows.push({ label: `Bộ tóc nền · ${GENDERS[state.gender].name}`, value: PRICES.base[state.gender] || 0 });
  }
  const length = getLength();
  if (length) rows.push({ label: `Kiểu dáng · ${length.name}`, value: length.price });
  const texture = getTexture();
  if (texture) rows.push({ label: `Kiểu tóc · ${texture.name}`, value: texture.price });
  if (state.color) rows.push({ label: `Màu tóc · ${getColor().name}`, value: getColor().price });
  const size = getSize();
  if (size) rows.push({ label: `Kích thước · ${getSizeLabel()}`, value: size.price });
  state.accessories.forEach((id) => {
    const accessory = getAccessory(id);
    if (accessory) rows.push({ label: `Phụ kiện · ${accessory.name}`, value: accessory.price });
  });
  return rows;
}

function renderPriceBreakdown() {
  const box = $("#priceBreakdown");
  if (!box) return;

  const rows = priceBreakdownRows();
  const shipping = getShippingFee();
  box.innerHTML = rows.map((row) => `
    <div class="price-line">
      <span>${escapeHTML(row.label)}</span>
      <strong>${row.value > 0 ? formatMoney(row.value) : "Miễn phí"}</strong>
    </div>
  `).join("") + `
    <div class="price-line${shipping === 0 ? " price-line--free" : ""}">
      <span>Phí giao hàng dự kiến</span>
      <strong>${shipping === 0 ? "Miễn phí" : formatMoney(shipping)}</strong>
    </div>
  `;
}

function updateReview() {
  const list = $("#reviewList");
  if (!list) return;

  const length = getLength();
  const texture = getTexture();
  const color = getColor();
  const accessoryNames = state.accessories.map((id) => getAccessory(id)?.name).filter(Boolean);

  const rows = [
    { label: "Phong cách", value: GENDERS[state.gender]?.name || "Chưa chọn", step: 1 },
    { label: "Kiểu dáng", value: length?.name || "Chưa chọn", step: 2 },
    { label: "Kiểu tóc", value: texture?.name || "Chưa chọn", step: 3 },
    { label: "Màu tóc", value: state.color ? `${color.name}` : "Chưa chọn", step: 4 },
    { label: "Kích thước", value: getSizeLabel() || "Chưa chọn", step: 5 },
    { label: "Phụ kiện", value: accessoryNames.length ? accessoryNames.join(", ") : "Không chọn", step: 6 }
  ];

  list.innerHTML = rows.map((row) => `
    <div class="review-row">
      <span class="review-label">${row.label}</span>
      <span class="review-value"><strong>${escapeHTML(row.value)}</strong></span>
      <button class="review-edit" type="button" data-edit-step="${row.step}" aria-label="Sửa ${escapeHTML(row.label)}">Sửa</button>
    </div>
  `).join("");

  renderPriceBreakdown();

  const subtotal = getOrderTotal();
  const shipping = getShippingFee();
  const grandTotal = subtotal + shipping;

  $("#reviewTotal").textContent = formatMoney(subtotal);

  const reviewShipping = $("#reviewShipping");
  if (reviewShipping) {
    reviewShipping.textContent = shipping === 0 ? "miễn phí" : formatMoney(shipping);
  }

  $("#paymentTotal").textContent = formatMoney(subtotal);
  const paymentShipping = $("#paymentShipping");
  if (paymentShipping) {
    paymentShipping.textContent = shipping === 0 ? "Miễn phí" : formatMoney(shipping);
  }
  const paymentGrand = $("#paymentGrandTotal");
  if (paymentGrand) paymentGrand.textContent = formatMoney(grandTotal);
}

function updateChosenWig() {
  const nameEl = $("#chosenWigName");
  const priceEl = $("#chosenWigPrice");
  if (!nameEl || !priceEl) return;
  nameEl.textContent = state.catalogProduct
    ? `${state.catalogProduct.name} · bộ có sẵn`
    : getProductName();
  priceEl.textContent = state.gender || state.catalogProduct ? formatMoney(getOrderTotal()) : "—";
}

function renderProgressDots() {
  const container = $("#progressDots");
  if (!container) return;

  container.innerHTML = Array.from({ length: 9 }, (_, index) => {
    const step = index + 1;
    const visited = step <= state.maxStepReached;
    const current = step === state.step;
    const done = visited && !current;
    const classes = ["progress-dot", visited ? "is-visited" : "", done ? "is-done" : "", current ? "is-current" : ""]
      .filter(Boolean)
      .join(" ");
    return `<button class="${classes}" type="button" data-progress-step="${step}" ${visited ? "" : "disabled"} ${current ? 'aria-current="step"' : ""} aria-label="Bước ${step}${current ? " (đang ở)" : ""}">${step}</button>`;
  }).join("");
}

function updateProgress() {
  const step = state.step;
  const fill = $("#progressFill");
  const counter = $("#stepCounter");
  const track = $("#progressTrack");
  const stepName = $("#stepName");
  const activeStep = $(`[data-step="${step}"]`);
  const name = activeStep?.dataset.name || "";

  if (fill) fill.style.width = `${(step / 9) * 100}%`;
  if (counter) counter.textContent = `Bước ${step} / 9`;
  if (stepName) stepName.textContent = name;
  if (track) track.setAttribute("aria-valuenow", String(step));

  renderProgressDots();
}

function isStepComplete(step) {
  switch (step) {
    case 1: return Boolean(state.gender);
    case 2: return Boolean(state.length);
    case 3: return Boolean(state.texture);
    case 4: return Boolean(state.color);
    case 5: {
      if (!state.size) return false;
      if (state.size !== "custom") return true;
      const circumference = Number(state.headCircumference);
      return Number.isFinite(circumference) && circumference >= 46 && circumference <= 64;
    }
    case 6: return true;
    case 7: return true;
    case 8: return Boolean(state.paymentMode);
    default: return true;
  }
}

function updateControls() {
  const activeStep = $(`.step[data-step="${state.step}"]`);
  if (!activeStep) return;

  const next = $(".js-next", activeStep);
  const hint = $("[data-hint]", activeStep);
  const complete = isStepComplete(state.step);

  if (next) next.disabled = !complete || isSubmittingOrder;

  /* Bước 1 là bước đầu: không có bước trước để quay lại (trước đây nút này đưa người dùng ra trang chủ). */
  const back = $(".js-back", activeStep);
  if (back) back.style.display = state.step === 1 ? "none" : "";

  const hints = {
    1: state.gender ? "Bạn có thể đổi phong cách bất cứ lúc nào." : "Chọn Nam hoặc Nữ để bắt đầu.",
    2: state.length ? "Độ dài đã được ghi nhận." : "Chọn một độ dài bạn thấy thoải mái.",
    3: state.texture ? "Kiểu tóc đã được ghi nhận." : "Chọn một kiểu tóc.",
    4: state.color ? "Màu tóc đã được ghi nhận." : "Chọn một màu tóc.",
    5: state.size === "custom"
      ? (isStepComplete(5) ? "Số đo đã được ghi nhận." : "Nhập chu vi đầu từ 46 đến 64 cm.")
      : (state.size ? `Cỡ ${getSize()?.name || ""} đã được ghi nhận.` : "Chọn một cỡ phù hợp."),
    6: state.accessories.length ? `Đã chọn ${state.accessories.length} phụ kiện.` : "Có thể bỏ qua, không sao cả.",
    7: "Bạn vẫn có thể quay lại chỉnh sửa.",
    8: state.paymentMode ? "Thông tin chỉ dùng để liên hệ." : "Chọn thanh toán khi nhận hàng để tiếp tục."
  };

  if (hint) hint.textContent = hints[state.step] || "";
}

/* ============================================================
   6.5. ROUTING BẰNG HASH + MENU 4 MỤC
   ============================================================ */
const ROUTE_HASHES = {
  about: "#/ve-tui-minh",
  menu: "#/menu-toc",
  design: "#/tu-thiet-ke",
  tryon: "#/thu-toc-ai",
  info: "#/thong-tin",
  policy: "#/chinh-sach"
};
const HASH_ROUTES = Object.fromEntries(Object.entries(ROUTE_HASHES).map(([key, value]) => [value, key]));
const ROUTE_TITLES = {
  about: "Tóc Mây — Chọn một mái tóc cho riêng bạn",
  menu: "Menu tóc — Tóc Mây",
  design: "Tự thiết kế — Tóc Mây",
  tryon: "Thử tóc AI — Tóc Mây",
  info: "Mây đồng hành — Tóc Mây",
  policy: "Chính sách — Tóc Mây"
};
let currentRoute = "about";

/* Trang Chính sách mở thẳng một mục: #/chinh-sach/doi-tra → mục #cs-doi-tra */
const POLICY_PREFIX = "#/chinh-sach/";
function policySectionFromHash(hash = location.hash) {
  return hash.startsWith(POLICY_PREFIX) ? decodeURIComponent(hash.slice(POLICY_PREFIX.length)) : "";
}
function routeFromHashLoose(hash = location.hash) {
  if (HASH_ROUTES[hash]) return HASH_ROUTES[hash];
  return policySectionFromHash(hash) ? "policy" : null;
}
function scrollToPolicySection(slug) {
  const target = slug && document.getElementById(`cs-${slug}`);
  if (!target) return;
  window.setTimeout(() => {
    stopSmoothScroll();
    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    scrollInstant(y);
    syncSmoothScroll(y);
  }, 60);
}

function routeFromHash(hash = location.hash) {
  return routeFromHashLoose(hash) || "about";
}

function jumpToTop() {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  stopSmoothScroll();
  window.scrollTo(0, 0);
  syncSmoothScroll(0);
  html.style.scrollBehavior = previous;
  if (typeof syncHeaderOnRoute === "function") syncHeaderOnRoute(currentRoute);
}

function updateNavIndicator(route = currentRoute) {
  const activeLink = $(`.nav-link[data-route="${route}"]`);
  const indicator = $("#navIndicator");
  const nav = $("#mainNav");
  if (indicator && !activeLink) {
    /* Trang không có trên menu (vd. Chính sách): bỏ gạch chân và trạng thái đang chọn */
    indicator.style.width = "0px";
    $$(".nav-link").forEach((link) => {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });
    return;
  }
  if (!activeLink || !indicator) return;

  $$(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link === activeLink);
    if (link === activeLink) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  indicator.style.width = `${activeLink.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;

  if (nav && (activeLink.offsetLeft < nav.scrollLeft || activeLink.offsetLeft + activeLink.offsetWidth > nav.scrollLeft + nav.clientWidth)) {
    nav.scrollTo({
      left: Math.max(0, activeLink.offsetLeft - 18),
      behavior: canAnimate() ? "smooth" : "auto"
    });
  }
}

function applyRoute(route, options = {}) {
  const nextRoute = ROUTE_HASHES[route] ? route : "about";
  const previousRoute = document.body.dataset.route;
  currentRoute = nextRoute;
  document.body.dataset.route = nextRoute;

  const productDialog = $("#productDialog");
  if (productDialog?.open) closeProductDialog({ instant: true });

  $$(".route").forEach((section) => {
    section.classList.toggle("is-active", section.dataset.route === nextRoute);
  });

  document.title = ROUTE_TITLES[nextRoute] || ROUTE_TITLES.about;
  updateNavIndicator(nextRoute);

  if (options.scroll !== false) {
    jumpToTop();
  }

  syncHomeFrame(nextRoute);
  syncMenu3dFrame(nextRoute);
  if (nextRoute === "info") populateContactInfo();
  if (nextRoute === "menu") {
    requestAnimationFrame(moveFilterInk);
    if (previousRoute !== "menu") armMenuReveal($$("#productGrid .product-card"));
  }
  if (nextRoute === "tryon") checkTryOnBackendStatus();
  initConfiguredImages();

  /* Hiện các phần đang nằm trong khung nhìn sau khi đổi route. */
  requestAnimationFrame(() => {
    const active = $(`.route[data-route="${nextRoute}"]`);
    if (!active) return;
    $$(".reveal", active).forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        window.setTimeout(() => element.classList.add("is-visible"), 30);
      }
    });
  });
}

/* Trang chủ nằm trong iframe: chỉ tải khi mở lần đầu, báo cho khung biết lúc bị ẩn để dừng WebGL. */
function syncHomeFrame(route) {
  const frame = document.getElementById("homeFrame");
  if (!frame) return;
  const visible = route === "about";
  document.documentElement.classList.toggle("is-home", visible);
  if (visible && !frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
  try {
    frame.contentWindow?.postMessage({ type: "tocmay:home-visible", visible }, location.origin);
    if (visible && typeof postHomeInset === "function") postHomeInset();
  } catch (error) {
    /* file:// không có origin chung — bỏ qua. */
  }
}

/* Mép giấy xé (theo dải tối ở trang chủ): một đường rách nhiều tầng nhiễu,
   lõi sợi giấy sáng chạy dọc mép. Vẽ một lần, dùng qua biến CSS:
   --tearplate  mép footer: giấy sáng phía trên, màu footer phía dưới
   --tearmask   mặt nạ (lật dọc) cắt mép dưới của một khối ảnh
   --tearcore   lõi giấy sáng (lật dọc) phủ lên mép đã cắt */
function initTearEdge() {
  try {
    const W = 2400, H = 220;
    let seed = 23 >>> 0;
    const rnd = () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const M = 512, tab = new Float32Array(M);
    for (let i = 0; i < M; i++) tab[i] = rnd();
    const mix = (a, b, t) => a + (b - a) * t;
    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const fade = (t) => t * t * (3 - 2 * t);
    const noise = (a, off) => {
      const i = Math.floor(a), f = fade(a - i);
      return mix(tab[(((i + off) % M) + M) % M], tab[(((i + 1 + off) % M) + M) % M], f);
    };
    const edgeFor = (shift) => {
      const edge = new Float32Array(W);
      for (let i = 0; i < W; i++) {
        const u = i / W;
        let y = H * 0.5;
        y += (noise(u * 2.6, shift) - 0.5) * H * 0.40;
        y += (noise(u * 7, 71 + shift) - 0.5) * H * 0.24;
        y += (noise(u * 23, 137 + shift) - 0.5) * H * 0.13;
        y += (noise(u * 77, 211 + shift) - 0.5) * H * 0.06;
        y += (noise(u * 220, 283 + shift) - 0.5) * H * 0.025;
        const bite = noise(u * 13, 349 + shift);
        if (bite > 0.8) y -= (bite - 0.8) * 5 * H * 0.10;
        edge[i] = y;
      }
      return edge;
    };
    const NIGHT = [36, 26, 23];       /* #241A17 — màu footer */
    const CORE = [236, 224, 216];     /* lõi giấy sáng lộ ra ở mép rách */
    const core = H * 0.048;

    /* mode: "plate" | "mask" | "core"; flip = lật dọc (phần giữ lại nằm phía trên) */
    const paint = (edge, mode, flip) => {
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(W, H);
      for (let i = 0; i < W; i++) {
        const u = i / W;
        const fib = Math.pow(noise(u * 300, 307), 2.4) * H * 0.13 + H * 0.010;
        for (let y = 0; y < H; y++) {
          const k = ((flip ? H - 1 - y : y) * W + i) * 4;
          const t = (y - edge[i]) / core;
          let a, r = CORE[0], g = CORE[1], b = CORE[2];
          if (t >= 0) {
            const m = Math.min(1, t * t * (3 - 2 * Math.min(t, 1)));
            if (mode === "plate") {
              r = mix(CORE[0], NIGHT[0], m); g = mix(CORE[1], NIGHT[1], m); b = mix(CORE[2], NIGHT[2], m);
              a = 1;
            } else if (mode === "mask") {
              a = 1;
            } else {
              a = 1 - m;                 /* chỉ giữ dải lõi sáng sát mép */
            }
          } else {
            const up = edge[i] - y;
            a = up < fib ? clamp01(1 - up / fib) : 0;
            a *= a * (0.55 + 0.45 * noise(u * 640 + y * 0.8, 401));
            if (mode === "mask") a = 0;  /* sợi giấy thuộc về lớp lõi, không cắt ảnh */
          }
          img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b;
          img.data[k + 3] = Math.round(clamp01(a) * 255);
        }
      }
      ctx.putImageData(img, 0, 0);
      return `url(${canvas.toDataURL("image/png")})`;
    };

    const root = document.documentElement.style;
    root.setProperty("--tearplate", paint(edgeFor(0), "plate", false));
    const second = edgeFor(97);       /* đường rách khác để hai mép không giống nhau */
    root.setProperty("--tearmask", paint(second, "mask", true));
    root.setProperty("--tearcore", paint(second, "core", true));
  } catch (error) {
    /* Không vẽ được thì giữ mép thẳng dự phòng trong CSS. */
  }
}

/* Mục sản phẩm 3D (menu3d): tải khi mở Menu tóc, gửi tiến độ cuộn + khoảng chừa cho header */
let menu3dReady = false, menu3dPending = null, menu3dLast = "";
function syncMenu3dFrame(route) {
  const frame = document.getElementById("menu3dFrame");
  if (frame && route === "menu" && !frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
}
function menu3dFilter(filter) {
  const frame = document.getElementById("menu3dFrame");
  if (!frame) return;
  if (!menu3dReady) { menu3dPending = filter; return; }
  frame.contentWindow?.postMessage({ type: "tocmay:menu3d-filter", filter }, location.origin);
}
function initMenu3d() {
  const wrap = document.getElementById("menuProducts");
  const frame = document.getElementById("menu3dFrame");
  if (!wrap || !frame) return;
  /* Khớp khung: cuộn tới gần thì tự kéo khung vừa đúng màn hình rồi mới cho cuộn từng sản phẩm */
  const shield = document.getElementById("menu3dShield");
  let snapAt = 0;
  let freeQueued = false;
  const syncFree = () => {
    freeQueued = false;
    if (currentRoute !== "menu") return;
    /* Cảm ứng: khung luôn nhận thao tác vuốt (đầu/cuối danh sách tự trả cuộn cho trang); chỉ cần tự khớp khung khi cuộn dừng */
    wrap.classList.toggle("is-free", !touchMode.matches && Math.abs(wrap.getBoundingClientRect().top) > 3);
  };
  const touchMode = window.matchMedia("(pointer: coarse)");
  let lastY = window.scrollY, dir = 0, snapTimer = 0;
  window.addEventListener("scroll", () => {
    if (!touchMode.matches || currentRoute !== "menu") return;
    const y = window.scrollY;
    if (y !== lastY) dir = y > lastY ? 1 : -1;
    lastY = y;
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      const entering = (dir > 0 && r.top > 0 && r.top < vh * 0.85) || (dir < 0 && r.top < 0 && r.top > -vh * 0.85);
      if (entering && Math.abs(r.top) > 3) window.scrollTo({ top: Math.max(0, window.scrollY + r.top), behavior: "smooth" });
    }, 140);
  }, { passive: true });
  const queueFree = () => { if (!freeQueued) { freeQueued = true; requestAnimationFrame(syncFree); } };
  window.addEventListener("scroll", queueFree, { passive: true });
  window.addEventListener("resize", queueFree, { passive: true });
  window.addEventListener("hashchange", queueFree);
  queueFree();
  shield?.addEventListener("wheel", (e) => {
    const r = wrap.getBoundingClientRect();
    const dy = e.deltaY;
    const approach = (r.top > 0 && dy > 0) || (r.top < 0 && dy < 0);
    if (!approach) return;
    e.preventDefault(); e.stopPropagation();
    if (performance.now() - snapAt < 800) return;
    snapAt = performance.now();
    const y = Math.max(0, window.scrollY + r.top);
    if (canAnimate()) { smoothCurrent = window.scrollY; smoothTarget = Math.min(y, smoothScrollMax()); startSmoothScroll(); }
    else { stopSmoothScroll(); scrollInstant(y); syncSmoothScroll(y); }
  }, { passive: false });
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const d = event.data || {};
    if (d.type === "tocmay:menu3d-ready") {
      menu3dReady = true; menu3dLast = "";
      if (menu3dPending) { const f = menu3dPending; menu3dPending = null; menu3dFilter(f); }
    } else if (d.type === "tocmay:menu3d-goto") {
      const r = wrap.getBoundingClientRect();
      const y = Math.max(0, r.top + window.scrollY + d.p * Math.max(1, r.height - frame.offsetHeight));
      if (canAnimate()) {
        smoothCurrent = window.scrollY;
        smoothTarget = Math.min(y, smoothScrollMax());
        startSmoothScroll();
      } else { stopSmoothScroll(); scrollInstant(y); syncSmoothScroll(y); }
    } else if (d.type === "tocmay:menu3d-open") {
      if (PRODUCTS.some((item) => item.id === d.id)) openProductDialog(d.id);
    } else if (d.type === "tocmay:menu3d-add") {
      const product = PRODUCTS.find((item) => item.id === d.id);
      if (product) addToCart(product, d.color);
    } else if (d.type === "tocmay:menu3d-wheel") {
      if (!smoothWheelEnabled()) { window.scrollBy(0, d.dy); return; }
      smoothCurrent = window.scrollY;
      smoothTarget = Math.max(0, Math.min(smoothScrollMax(), (smoothRunning ? smoothTarget : smoothCurrent) + d.dy));
      startSmoothScroll();
    }
  });
}

function initHomeFrame() {
  const frame = document.getElementById("homeFrame");
  const top = document.getElementById("siteTop");
  if (top) {
    const setTop = () => {
      document.documentElement.style.setProperty("--site-top-h", `${top.offsetHeight}px`);
      if (typeof postHomeInset === "function") postHomeInset();
    };
    setTop();
    if ("ResizeObserver" in window) new ResizeObserver(setTop).observe(top);
    window.addEventListener("resize", setTop, { passive: true });
  }
  if (!frame) return;

  frame.addEventListener("load", () => {
    if (typeof postHomeInset === "function") postHomeInset(true);
  });

  /* Liên kết và tiến độ cuộn trong trang chủ gửi lên trang cha */
  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data || {};
    if (data.type === "tocmay:home-scroll") {
      homeScrollY = Math.max(0, Number(data.y) || 0);
      if (currentRoute === "about") updateSiteTop(homeScrollY);
      return;
    }
    if (data.type === "tocmay:home-ready") {
      if (typeof postHomeInset === "function") postHomeInset(true);
      try {
        frame.contentWindow.postMessage({ type: "tocmay:header-state", hidden: !!siteTop?.classList.contains("is-hidden") }, location.origin);
      } catch (error) {
        /* bỏ qua */
      }
      return;
    }
    /* Trang chủ ở đầu trang: header trượt theo đúng cú cuộn (p: 0 = hiện đủ, 1 = khuất hẳn) */
    if (data.type === "tocmay:home-header-offset") {
      if (currentRoute !== "about" || !siteTop) return;
      const p = Math.max(0, Math.min(1, Number(data.p) || 0));
      siteTop.classList.toggle("is-scrubbing", p > 0 && p < 1);
      if (p >= 1) {
        homeHeaderHeld = true;
        siteTop.style.setProperty("--hdr-scrub", "0");
        setSiteTopHidden(true, true);
      } else {
        homeHeaderHeld = p > 0;
        siteTop.style.setProperty("--hdr-scrub", String(p));
        setSiteTopHidden(false, true);
      }
      return;
    }
    if (data.type !== "tocmay:navigate") return;
    if (data.action === "chat") {
      const panel = document.getElementById("chatPanel");
      if (panel?.hidden) document.getElementById("chatToggle")?.click();
      return;
    }
    if (data.route === "design") {
      openDesigner();
      return;
    }
    if (data.route) navigateTo(data.route);
    if (data.filter) setProductFilter(data.filter);
  });
}

/* Chuyển cảnh 3D (Three.js, dùng chung bản trong home/assets):
   lưới ô vuông 3D lật vào theo làn sóng toả ra từ chỗ vừa bấm, phủ kín màn hình, hiện tên mục;
   đổi trang lúc phủ kín, rồi các ô đổ ập về phía người xem để lộ trang mới. */
let routeTransitioning = false;
let route3d = null;
let route3dLoading = null;
let routeLastPointer = null;
document.addEventListener("pointerdown", (event) => {
  routeLastPointer = { x: event.clientX, y: event.clientY };
}, true);
function loadRoute3d() {
  if (!route3dLoading) {
    /* import() tính đường dẫn theo file script (js/app.js), nên đổi sang địa chỉ tuyệt đối theo trang */
    route3dLoading = import(new URL("home/assets/three.module.js", document.baseURI).href).catch(() => null);
  }
  return route3dLoading;
}
/* Tải sẵn khi trang rảnh, để lần bấm đầu tiên không phải chờ */
window.addEventListener("load", () => {
  const idle = window.requestIdleCallback || ((fn) => window.setTimeout(fn, 1200));
  idle(() => { if (canAnimate()) loadRoute3d(); });
});

/* Tông mây riêng cho từng mục: light = mặt mây hứng nắng, shadow = bụng mây, sky = nền trời khi mây phủ kín, ink = màu chữ */
const ROUTE_SKIES = {
  about:  { light: "#fffaf5", shadow: "#e8bfa9", sky: "#fde8db", glow: "#fff4ea", ink: "#8E542C" }, /* bình minh màu đào */
  menu:   { light: "#fff8fa", shadow: "#e6aebf", sky: "#fbe2ea", glow: "#fff3f6", ink: "#A54E62" }, /* hồng anh đào */
  design: { light: "#fbf9ff", shadow: "#c5badf", sky: "#ebe6f8", glow: "#f7f4ff", ink: "#5C4F8A" }, /* tím oải hương */
  tryon:  { light: "#f8fbff", shadow: "#b3c9de", sky: "#e2edf7", glow: "#f3f8ff", ink: "#355A70" }, /* trời xanh nhạt */
  info:   { light: "#fffbf3", shadow: "#e3c99c", sky: "#fbefd9", glow: "#fff8ea", ink: "#8A6A2C" }, /* nắng vàng chiều */
  policy: { light: "#fbfaf8", shadow: "#cbc2ba", sky: "#f2ede8", glow: "#fbf8f5", ink: "#5E4F47" }
};

const ROUTE_NOISE_GLSL = `
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=vnoise(p)*a;p*=2.03;a*=.52;}return s;}
`;

/* Bộ 4 cụm mây (2x2) vẽ một lần trên canvas: nhiều khối tròn mềm chồng nhau, sáng phía trên-trái.
   Kênh màu = độ hứng sáng, kênh alpha = độ dày của mây. */
function buildCloudAtlas(THREE) {
  const S = 256, canvas = document.createElement("canvas");
  canvas.width = canvas.height = S * 2;
  const g = canvas.getContext("2d");
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 4; k++) {
    const ox = (k % 2) * S, oy = (k >> 1) * S;
    g.save();
    g.beginPath(); g.rect(ox, oy, S, S); g.clip();
    /* lớp bụng mây xám nhạt trước, khối sáng phủ lên sau, cuối cùng là vài sợi mỏng ở rìa */
    for (let pass = 0; pass < 3; pass++) {
      const count = pass === 0 ? 12 : pass === 1 ? 34 : 18;
      for (let i = 0; i < count; i++) {
        const a = rnd() * Math.PI * 2;
        const rr = Math.pow(rnd(), 0.65) * S * (pass === 2 ? 0.28 : 0.22);
        const x = ox + S / 2 + Math.cos(a) * rr * 1.2;
        const y = oy + S / 2 + Math.sin(a) * rr * 0.75 + (pass === 0 ? 14 : pass === 1 ? -4 : 0);
        const r = S * (pass === 2 ? 0.05 + rnd() * 0.06 : 0.09 + rnd() * 0.12);
        const grd = g.createRadialGradient(x - r * 0.32, y - r * 0.42, r * 0.04, x, y, r);
        if (pass === 0) {
          grd.addColorStop(0, "rgba(150,150,150,0.85)"); grd.addColorStop(1, "rgba(140,140,140,0)");
        } else if (pass === 1) {
          grd.addColorStop(0, "rgba(255,255,255,0.8)"); grd.addColorStop(0.45, "rgba(236,236,236,0.55)"); grd.addColorStop(1, "rgba(210,210,210,0)");
        } else {
          grd.addColorStop(0, "rgba(245,245,245,0.35)"); grd.addColorStop(1, "rgba(230,230,230,0)");
        }
        g.fillStyle = grd;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    }
    g.restore();
  }
  /* làm mịn: các khối tròn hoà vào nhau thành mây bông, không còn lổn nhổn như bọt */
  const soft = document.createElement("canvas");
  soft.width = soft.height = S * 2;
  const sg = soft.getContext("2d");
  sg.filter = "blur(6px)";
  sg.drawImage(canvas, 0, 0);
  const tex = new THREE.CanvasTexture(soft);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

function setupRoute3d(THREE, curtain) {
  const canvas = document.createElement("canvas");
  canvas.className = "route-curtain__canvas";
  curtain.insertBefore(canvas, curtain.firstChild);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  /* mây vốn mềm: giữ độ phân giải 1x để nhẹ máy */
  renderer.setPixelRatio(1);
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 1, 12000);

  /* Nền trời phía sau mây: đặc dần khi mây chụm kín, có quầng sáng ở giữa như nắng xuyên mây */
  const skyMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      uA: { value: 0 }, uT: { value: 0 },
      uSky: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uShadow: { value: new THREE.Color() }
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: ROUTE_NOISE_GLSL + `
      uniform float uA, uT; uniform vec3 uSky, uGlow, uShadow; varying vec2 vUv;
      void main(){
        vec2 q = vUv * vec2(3.0, 2.0);
        float mist = fbm(q + vec2(uT * 0.05, 0.0));
        vec3 col = mix(uShadow, uSky, smoothstep(0.0, 0.85, vUv.y * 0.6 + mist * 0.7));
        float d = distance(vUv, vec2(0.5, 0.52));
        col = mix(col, uGlow, 0.85 * exp(-d * d * 7.0));
        gl_FragColor = vec4(col, uA);
        #include <colorspace_fragment>
      }`
  });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), skyMat);
  sky.frustumCulled = false;
  sky.renderOrder = 0;
  scene.add(sky);

  /* Các khối mây: mỗi khối là một tấm phẳng hướng về camera, lấy 1 trong 4 cụm mây của atlas */
  const MAX = 720;
  const geo = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1, 1));
  const info = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4);
  geo.setAttribute("aInfo", info);
  const puffMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      uTex: { value: buildCloudAtlas(THREE) }, uFade: { value: 1 },
      uLight: { value: new THREE.Color() }, uShadow: { value: new THREE.Color() }
    },
    vertexShader: `
      attribute vec4 aInfo; /* x: cụm mây trong atlas, y: độ cao trong đám mây (0 đáy, 1 đỉnh), z: góc xoay, w: độ đậm */
      varying vec2 vUv; varying float vH; varying float vDen;
      void main(){
        float c = cos(aInfo.z), s = sin(aInfo.z);
        vec2 pr = mat2(c, -s, s, c) * position.xy;
        vUv = (uv + vec2(mod(aInfo.x, 2.0), floor(aInfo.x / 2.0))) * 0.5;
        vH = aInfo.y + position.y * 0.3;
        vDen = aInfo.w;
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(pr, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D uTex; uniform vec3 uLight, uShadow; uniform float uFade;
      varying vec2 vUv; varying float vH; varying float vDen;
      void main(){
        vec4 t = texture2D(uTex, vUv);
        float a = t.a * vDen * uFade;
        if (a < 0.004) discard;
        float lit = clamp(t.r * (0.62 + 0.55 * vH), 0.0, 1.0);
        vec3 col = mix(uShadow, uLight, smoothstep(0.25, 0.95, lit));
        gl_FragColor = vec4(col, a);
        #include <colorspace_fragment>
      }`
  });
  const puffs = new THREE.InstancedMesh(geo, puffMat, MAX);
  puffs.frustumCulled = false;
  puffs.renderOrder = 1;
  puffs.count = 0;
  scene.add(puffs);

  /* scale: tỉ lệ điểm ảnh của canvas mây — tự hạ còn 0.75 nếu máy vẽ không kịp (mây mềm nên gần như không thấy khác) */
  return { THREE, renderer, scene, camera, sky, skyMat, puffs, puffMat, info, MAX, dummy: new THREE.Object3D(), clouds: [], w: 0, h: 0, scale: 1 };
}

/* Dựng lại bầy mây theo kích thước màn hình: lưới đám mây phủ kín, xếp từ xa đến gần để hoà màu đúng */
function layoutRoute3d(st) {
  const { THREE } = st;
  const w = window.innerWidth, h = window.innerHeight;
  st.renderer.setSize(w, h, false);
  st.camera.aspect = w / h;
  const camZ = (h / 2) / Math.tan(THREE.MathUtils.degToRad(20));
  st.camera.position.set(0, 0, camZ);
  st.camera.updateProjectionMatrix();
  st.camZ = camZ;
  /* nền trời đặt sâu phía sau, phóng to cho vừa khung nhìn */
  const skyZ = -700, k = (camZ - skyZ) / camZ;
  st.sky.position.set(0, 0, skyZ);
  st.sky.scale.set(w * k * 1.05, h * k * 1.05, 1);
  if (w === st.w && h === st.h && st.clouds.length) return;
  st.w = w; st.h = h;

  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cell = w < 700 ? 210 : 300;
  const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / (cell * 0.72)) + 1;
  const clouds = [];
  const diag = Math.hypot(w, h);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = (c / (cols - 1) - 0.5) * w * 1.05 + (rnd() - 0.5) * cell * 0.5;
      const ty = (0.5 - r / (rows - 1)) * h * 1.05 + (rnd() - 0.5) * cell * 0.4;
      clouds.push({ tx, ty, tz: -260 + rnd() * 330, size: cell * (1.0 + rnd() * 0.5) });
    }
  }
  /* vài đám mây lớn ở tiền cảnh lướt qua sát camera cho có chiều sâu */
  for (let i = 0; i < (w < 700 ? 3 : 5); i++) {
    clouds.push({ tx: (rnd() - 0.5) * w, ty: (rnd() - 0.5) * h, tz: 220 + rnd() * 260, size: cell * (1.2 + rnd() * 0.6), fore: true });
  }
  clouds.forEach((cl) => {
    /* hướng bay vào: từ ngoài rìa, chụm về giữa màn hình */
    let ang = Math.atan2(cl.ty, cl.tx);
    if (Math.hypot(cl.tx, cl.ty) < 40) ang = rnd() * Math.PI * 2;
    ang += (rnd() - 0.5) * 0.5;
    cl.dx = Math.cos(ang); cl.dy = Math.sin(ang);
    cl.dist = diag * 0.62 + rnd() * diag * 0.25;
    cl.delay = rnd() * 220 + (cl.fore ? 160 : 0);
    cl.dur = 720 + rnd() * 260;
    cl.outDelay = rnd() * 160;
    cl.drift = (rnd() - 0.5) * 30;
    /* các khối trong một đám mây tích: đáy dẹt rộng, đỉnh bồng lên */
    const puffs = [];
    const nBase = 4 + Math.floor(rnd() * 2), nTop = 2 + Math.floor(rnd() * 3);
    for (let i = 0; i < nBase; i++) {
      puffs.push({ x: (i / (nBase - 1) - 0.5) * 0.95 + (rnd() - 0.5) * 0.12, y: -0.12 + (rnd() - 0.5) * 0.06, s: 0.55 + rnd() * 0.25, h: 0.15, z: rnd() * 6 });
    }
    for (let i = 0; i < nTop; i++) {
      puffs.push({ x: (rnd() - 0.5) * 0.6, y: 0.1 + rnd() * 0.18, s: 0.6 + rnd() * 0.3, h: 0.7 + rnd() * 0.3, z: 8 + rnd() * 6 });
    }
    cl.puffs = puffs.map((p) => ({ ...p, cell: Math.floor(rnd() * 4), rot: (rnd() - 0.5) * 0.5, den: 0.85 + rnd() * 0.15 }));
  });
  /* xa vẽ trước, gần vẽ sau */
  clouds.sort((a, b) => a.tz - b.tz);
  st.clouds = clouds;
  let n = 0;
  const arr = st.info.array;
  clouds.forEach((cl) => cl.puffs.forEach((p) => {
    if (n >= st.MAX) return;
    p.index = n;
    arr[n * 4] = p.cell; arr[n * 4 + 1] = p.h; arr[n * 4 + 2] = p.rot; arr[n * 4 + 3] = p.den;
    n++;
  }));
  st.info.needsUpdate = true;
  st.puffCount = n;
}

function playRouteTransition(nextRoute, swap) {
  const curtain = document.getElementById("routeCurtain");
  const label = document.getElementById("routeCurtainLabel");
  if (!curtain || !label || !canAnimate() || routeTransitioning) { swap(); return; }
  routeTransitioning = true;
  let swapped = false;
  const doSwap = () => { if (!swapped) { swapped = true; swap(); } };
  const bail = () => { doSwap(); curtain.classList.remove("is-on", "is-blocking"); routeTransitioning = false; };

  /* Chưa tải xong Three.js thì chờ tối đa 700ms, quá thì đổi trang ngay */
  Promise.race([loadRoute3d(), new Promise((res) => window.setTimeout(() => res("timeout"), 700))]).then((THREE) => {
    if (!THREE || THREE === "timeout") { bail(); return; }
    try {
      if (!route3d) route3d = setupRoute3d(THREE, curtain);
      runRoute3d(route3d, curtain, label, nextRoute, doSwap);
    } catch (error) {
      bail();
    }
  });
}

function runRoute3d(st, curtain, label, nextRoute, doSwap) {
  const { THREE } = st;
  layoutRoute3d(st);
  const w = st.w, h = st.h;
  const tone = ROUTE_SKIES[nextRoute] || ROUTE_SKIES.about;
  st.puffMat.uniforms.uLight.value.set(tone.light);
  st.puffMat.uniforms.uShadow.value.set(tone.shadow);
  st.skyMat.uniforms.uSky.value.set(tone.sky);
  st.skyMat.uniforms.uGlow.value.set(tone.glow);
  st.skyMat.uniforms.uShadow.value.set(tone.shadow).lerp(new THREE.Color(tone.sky), 0.55);

  const stage = document.getElementById("routeCurtainStage");
  const top = document.getElementById("siteTop");
  stage.style.top = `${top ? Math.max(0, top.getBoundingClientRect().bottom) : 0}px`;
  stage.style.setProperty("--route-ink", tone.ink);
  const link = document.querySelector(`.nav-link[data-route="${nextRoute}"]`);
  label.textContent = link ? link.textContent.trim() : (ROUTE_TITLES[nextRoute] || "").split(" — ")[0];

  const IN_END = 1150, HOLD = 380, OUT_DUR = 1000;
  /* đo thời gian khung hình (bỏ 3 khung đầu: lúc đó đang biên dịch shader, nạp texture):
     trung bình chậm hơn ~40fps thì hạ độ phân giải canvas mây */
  let probeFrames = 0, probeStart = 0;
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeIn = (x) => x * x * x;
  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  let outStart = Infinity, done = false;
  const start = performance.now();
  st.puffs.count = st.puffCount;
  curtain.classList.add("is-on", "is-blocking");

  const stageIn = stage.animate(
    [{ opacity: 0, transform: "translate3d(0,12px,0) scale(0.98)" }, { opacity: 1, transform: "translate3d(0,0,0) scale(1)" }],
    { duration: 560, delay: IN_END - 320, fill: "forwards", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );

  const frame = (now) => {
    const t = now - start;
    const secs = t / 1000;
    if (st.scale === 1 && probeFrames < 13) {
      if (++probeFrames === 4) probeStart = now;
      else if (probeFrames === 13 && (now - probeStart) / 9 > 25) {
        st.scale = 0.75;
        st.renderer.setPixelRatio(st.scale);
        st.renderer.setSize(st.w, st.h, false);
      }
    }
    const out = t >= outStart;
    const po = out ? clamp((t - outStart) / OUT_DUR) : 0;

    /* nền trời đặc dần khi mây gần chụm kín, tan nhanh lúc mây bắt đầu tản */
    st.skyMat.uniforms.uA.value = out ? 1 - clamp(po / 0.42) : clamp((t - 430) / 560);
    st.skyMat.uniforms.uT.value = secs;

    const d = st.dummy;
    st.clouds.forEach((cl) => {
      let x, y, z;
      if (!out) {
        const e = easeOut(clamp((t - cl.delay) / cl.dur));
        const k = 1 - e;
        x = cl.tx + cl.dx * cl.dist * k;
        y = cl.ty + cl.dy * cl.dist * k;
        z = cl.tz - k * 140;
      } else {
        /* tản ra bốn phía và lao về phía người xem như đang bay xuyên qua mây */
        const e = easeIn(clamp((t - outStart - cl.outDelay) / (OUT_DUR - 160)));
        x = cl.tx + cl.dx * cl.dist * 1.1 * e;
        y = cl.ty + cl.dy * cl.dist * 1.1 * e;
        z = cl.tz + e * 420;
      }
      x += cl.drift * secs;
      cl.puffs.forEach((p) => {
        if (p.index === undefined) return;
        d.position.set(x + p.x * cl.size, y + p.y * cl.size, z + p.z);
        d.rotation.set(0, 0, 0);
        d.scale.setScalar(p.s * cl.size);
        d.updateMatrix();
        st.puffs.setMatrixAt(p.index, d.matrix);
      });
    });
    st.puffs.instanceMatrix.needsUpdate = true;
    st.renderer.render(st.scene, st.camera);

    if (t >= IN_END && outStart === Infinity) {
      doSwap();
      outStart = t + HOLD;
      stage.animate([{ opacity: 1 }, { opacity: 0, transform: "translate3d(0,-8px,0) scale(1.02)" }], { duration: 320, delay: HOLD - 80, fill: "forwards", easing: "ease-in" })
        .finished.then(() => stageIn.cancel(), () => {});
    }
    if (out && po > 0.55) curtain.classList.remove("is-blocking");
    if (out && po >= 1) done = true;
    if (done) {
      st.puffs.count = 0;
      st.skyMat.uniforms.uA.value = 0;
      st.renderer.render(st.scene, st.camera);
      stage.getAnimations().forEach((a) => a.cancel());
      curtain.classList.remove("is-on", "is-blocking");
      routeTransitioning = false;
      return;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function navigateTo(route) {
  const nextRoute = ROUTE_HASHES[route] ? route : "about";
  const swap = () => {
    if (location.hash !== ROUTE_HASHES[nextRoute]) {
      try {
        history.pushState(null, "", ROUTE_HASHES[nextRoute]);
      } catch (error) {
        location.hash = ROUTE_HASHES[nextRoute];
      }
    }
    applyRoute(nextRoute);
  };
  if (nextRoute === currentRoute || introActive) swap();
  else playRouteTransition(nextRoute, swap);
}

function initRouting() {
  const initial = introActive ? "about" : routeFromHash();
  if (introActive || !routeFromHashLoose()) {
    try {
      history.replaceState(null, "", ROUTE_HASHES[initial]);
    } catch (error) {
      location.hash = ROUTE_HASHES[initial];
    }
  }
  applyRoute(initial);
  if (initial === "policy") scrollToPolicySection(policySectionFromHash());
}

/* ============================================================
   6.6. MENU TÓC — LỌC & CHI TIẾT SẢN PHẨM
   ============================================================ */
let activeProductFilter = "all";
let productFilterTimer = null;
let currentProduct = null;
let currentProductColor = null;
const selectedProductColors = new Map();

function productLabelsMarkup(product) {
  const labels = [...(product.labels || [])];
  return labels.map((label) => {
    const cls = label === "Mẫu tạm" ? " product-label--sample" : "";
    return `<span class="product-label${cls}">${escapeHTML(label)}</span>`;
  }).join("");
}

function productCardMarkup(product, options = {}) {
  const isCare = product.type === "care";
  const extraClass = options.featured ? " product-card--featured" : "";
  const delayStyle = options.delay ? ` style="--d: ${options.delay}ms"` : "";
  const itemLabel = isCare ? "Sản phẩm chăm sóc tóc" : "Bộ tóc";
  const swatches = (product.cardColors || []).map((colorId) => {
    const color = COLORS.find((item) => item.id === colorId);
    if (!color) return "";
    return `
      <button class="product-card__swatch${colorId === product.colors?.[0] ? " is-active" : ""}"
              type="button" data-product-swatch="${escapeHTML(colorId)}"
              aria-label="Xem màu ${escapeHTML(color.name)}"
              aria-pressed="${colorId === product.colors?.[0]}">
        <span style="--sw:${color.hex}" aria-hidden="true"></span>
      </button>
    `;
  }).join("");
  return `
    <article class="product-card${extraClass}" data-product-id="${escapeHTML(product.id)}"${delayStyle}>
      <button class="product-card__button" type="button" data-product-id="${escapeHTML(product.id)}" aria-label="Xem chi tiết ${itemLabel.toLowerCase()} ${escapeHTML(product.name)}"></button>
      <figure class="media product-card__media" data-file="${escapeHTML(product.image)}">
        <img class="media__img" src="${escapeHTML(product.image)}" alt="${itemLabel} ${escapeHTML(product.name)}" loading="lazy" data-img-fallback${product.imagePos ? ` style="object-position:${escapeHTML(product.imagePos)}"` : ""}>
        <figcaption class="media__fallback">
          <strong>${product.sample ? "Ảnh mẫu — sẽ thay sau" : "Ảnh đang được chuẩn bị"}</strong>
          <code>${escapeHTML(product.image)}</code>
        </figcaption>
        <span class="product-card__curtain" aria-hidden="true"></span>
      </figure>
      <div class="product-card__body">
        <div class="product-labels">${productLabelsMarkup(product)}</div>
        <h2 class="product-card__name">${escapeHTML(product.name)}</h2>
        <p class="product-card__desc">${escapeHTML(product.description)}</p>
        ${swatches ? `<div class="product-card__swatches" role="group" aria-label="Chọn màu cho ${escapeHTML(product.name)}">${swatches}</div>` : ""}
        ${options.featured ? "" : `
        <div class="product-card__footer">
          <span class="product-price">${formatMoney(product.price)}</span>
          <span class="product-more">${product.sample ? "Giá mẫu" : "Xem chi tiết"}</span>
        </div>`}
      </div>
    </article>
  `;
}

function updateProductCardColor(button) {
  const card = button.closest(".product-card");
  const product = PRODUCTS.find((item) => item.id === card?.dataset.productId);
  const media = card?.querySelector(".product-card__media");
  if (!card || !product || !media) return;

  const colorId = button.dataset.productSwatch;
  const source = getProductColorImagePath(product, colorId, 0);
  const fallback = source !== product.image ? product.image : "";
  setMediaSource(media, source, `Bộ tóc ${product.name}`, fallback);
  const image = media.querySelector("img[data-img-fallback]");
  card.dataset.selectedColor = colorId;
  selectedProductColors.set(product.id, colorId);
  if (canAnimate()) {
    media.classList.remove("is-swapping");
    void media.offsetWidth;
    media.classList.add("is-swapping");
    window.setTimeout(() => media.classList.remove("is-swapping"), 520);
  }

  $$(".product-card__swatch", card).forEach((swatch) => {
    const active = swatch.dataset.productSwatch === colorId;
    swatch.classList.toggle("is-active", active);
    swatch.setAttribute("aria-pressed", String(active));
  });
}

function renderProducts(filter = activeProductFilter) {
  const grid = $("#productGrid");
  const count = $("#productCount");
  if (!grid) return;

  const filtered = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((product) => (product.tags || []).includes(filter));

  grid.innerHTML = filtered.length
    ? filtered.map(productCardMarkup).join("")
    : `<p class="product-empty">Chưa có sản phẩm phù hợp với bộ lọc này.<br><span class="no-results-note">Bạn thử chọn “Tất cả” nhé.</span></p>`;

  if (count) rollMenuCount(count, filtered.length);
  if (grid.dataset.flip !== "1") armMenuReveal($$(".product-card", grid));
  initConfiguredImages(grid);
  applyMediaPreviews(grid);
}

/* Số sản phẩm chạy từ giá trị cũ sang giá trị mới */
function rollMenuCount(count, target) {
  const from = Number(count.dataset.value || 0);
  count.dataset.value = String(target);
  if (!canAnimate() || from === target || !count.offsetParent) {
    count.textContent = `${target} sản phẩm`;
    return;
  }
  const start = performance.now();
  const duration = 520;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    count.textContent = `${Math.round(from + (target - from) * eased)} sản phẩm`;
    if (t < 1 && count.dataset.value === String(target)) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  window.setTimeout(() => {
    if (count.dataset.value === String(target)) count.textContent = `${target} sản phẩm`;
  }, duration + 80);
  bumpMenuCount();
}

/* Thẻ chỉ hiện ra (kèm màn che ảnh) khi được cuộn tới */
let menuRevealObserver = null;
function armMenuReveal(cards) {
  if (!cards.length || !canAnimate() || !("IntersectionObserver" in window)) return;
  if (!menuRevealObserver) {
    menuRevealObserver = new IntersectionObserver((entries) => {
      const shown = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return (ra.top - rb.top) || (ra.left - rb.left);
        });
      shown.forEach((card, index) => {
        menuRevealObserver.unobserve(card);
        card.style.setProperty("--rd", `${index * 90}ms`);
        card.dataset.reveal = "in";
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
  }
  cards.forEach((card) => {
    card.dataset.reveal = "pending";
    menuRevealObserver.unobserve(card);
    menuRevealObserver.observe(card);
  });
}

/* Lọc kiểu FLIP: thẻ bị loại thu nhỏ biến mất, thẻ ở lại trượt sang chỗ mới, thẻ mới hiện ra */
let menuFlipToken = 0;
function flipProducts(grid, filter) {
  const token = ++menuFlipToken;
  const nextIds = new Set(
    (filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => (p.tags || []).includes(filter))).map((p) => p.id)
  );
  const oldCards = $$(".product-card", grid);
  const firstRects = new Map(oldCards.map((card) => [card.dataset.productId, card.getBoundingClientRect()]));
  const startHeight = grid.getBoundingClientRect().height;
  const leaving = oldCards.filter((card) => !nextIds.has(card.dataset.productId));

  leaving.forEach((card, index) => {
    card.animate(
      [
        { opacity: 1, transform: "none", filter: "blur(0)" },
        { opacity: 0, transform: "perspective(900px) translateY(18px) rotateX(-10deg) scale(0.86)", filter: "blur(6px)" }
      ],
      { duration: 280, delay: index * 22, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" }
    );
  });
  const wait = leaving.length ? Math.min(280 + leaving.length * 22, 460) : 0;

  productFilterTimer = window.setTimeout(() => {
    if (token !== menuFlipToken) return;
    grid.dataset.flip = "1";
    renderProducts(filter);
    delete grid.dataset.flip;

    const endHeight = grid.getBoundingClientRect().height;
    if (Math.abs(endHeight - startHeight) > 1) {
      grid.animate([{ height: `${startHeight}px` }, { height: `${endHeight}px` }], {
        duration: 560, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)"
      });
    }

    const newcomers = [];
    $$(".product-card", grid).forEach((card) => {
      const first = firstRects.get(card.dataset.productId);
      if (!first) {
        newcomers.push(card);
        return;
      }
      const last = card.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = first.width / last.width || 1;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      card.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${sx})`, transformOrigin: "0 0" },
          { transform: "none", transformOrigin: "0 0" }
        ],
        { duration: 680, easing: "cubic-bezier(0.2, 0.85, 0.2, 1)" }
      );
    });
    armMenuReveal(newcomers);
  }, wait);
}

/* Tách tiêu đề thành từng từ để từng từ trồi lên khỏi "khe" */
function splitMenuTitle() {
  const title = $("#menuTitle");
  if (!title || title.dataset.split) return;
  title.dataset.split = "1";
  title.setAttribute("aria-label", title.textContent.replace(/\s+/g, " ").trim());
  let wordIndex = 0;
  const splitNode = (parent) => {
    Array.from(parent.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.append(" ");
            return;
          }
          const outer = document.createElement("span");
          outer.className = "mt-w";
          outer.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.className = "mt-i";
          inner.style.setProperty("--wi", wordIndex++);
          inner.textContent = part;
          outer.append(inner);
          fragment.append(outer);
        });
        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== "BR") {
        splitNode(node);
      }
    });
  };
  splitNode(title);
}

/* ---------- Hiệu ứng trang Menu tóc ---------- */
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

function bumpMenuCount() {
  const count = $("#productCount");
  if (!count || !canAnimate()) return;
  count.classList.remove("is-bump");
  void count.offsetWidth;
  count.classList.add("is-bump");
}

function moveFilterInk() {
  const bar = $("#route-menu .filter-bar");
  const ink = bar && $(".filter-ink", bar);
  const active = bar && $(".filter-btn.is-active", bar);
  if (!ink || !active || !active.offsetWidth) return;
  ink.style.width = `${active.offsetWidth}px`;
  ink.style.transform = `translateX(${active.offsetLeft}px)`;
  bar.classList.add("has-ink");
  if (bar.scrollWidth > bar.clientWidth) {
    bar.scrollTo({
      left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2,
      behavior: canAnimate() ? "smooth" : "auto"
    });
  }
}

function initMenuEffects() {
  const bar = $("#route-menu .filter-bar");
  if (bar && !$(".filter-ink", bar)) {
    const ink = document.createElement("span");
    ink.className = "filter-ink";
    ink.setAttribute("aria-hidden", "true");
    bar.appendChild(ink);
  }
  window.addEventListener("resize", () => requestAnimationFrame(moveFilterInk));
  if (document.fonts?.ready) document.fonts.ready.then(moveFilterInk);
  requestAnimationFrame(moveFilterInk);

  const grid = $("#productGrid");
  if (!grid) return;
  let tiltCard = null;
  let frame = 0;
  let lastEvent = null;

  const resetTilt = (card) => {
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.removeProperty("--rx");
    card.style.removeProperty("--ry");
    card.style.removeProperty("--px");
    card.style.removeProperty("--py");
  };

  const applyTilt = () => {
    frame = 0;
    if (!lastEvent || !tiltCard) return;
    const rect = tiltCard.getBoundingClientRect();
    const x = (lastEvent.clientX - rect.left) / rect.width;
    const y = (lastEvent.clientY - rect.top) / rect.height;
    tiltCard.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
    tiltCard.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    tiltCard.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    tiltCard.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    tiltCard.style.setProperty("--px", (x - 0.5).toFixed(3));
    tiltCard.style.setProperty("--py", (y - 0.5).toFixed(3));
  };

  /* Dọn trạng thái sau khi thẻ hiện xong để hover/nghiêng hoạt động bình thường */
  grid.addEventListener("animationend", (event) => {
    const card = event.target;
    if (event.animationName === "menuCardIn" && card.classList.contains("product-card")) {
      delete card.dataset.reveal;
      card.style.removeProperty("--rd");
    }
  });

  splitMenuTitle();

  /* Đốm sáng theo chuột ở đầu trang */
  const head = $("#route-menu .page-head");
  if (head) {
    head.addEventListener("pointermove", (event) => {
      if (!canAnimate() || event.pointerType !== "mouse") return;
      const rect = head.getBoundingClientRect();
      head.style.setProperty("--hx", `${event.clientX - rect.left}px`);
      head.style.setProperty("--hy", `${event.clientY - rect.top + 40}px`);
      head.classList.add("is-lit");
    });
    head.addEventListener("pointerleave", () => head.classList.remove("is-lit"));
  }

  /* Nút lọc: hút nhẹ theo chuột như nam châm + gợn sóng khi bấm */
  $$("#route-menu .filter-btn").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      if (!canAnimate() || !finePointerQuery.matches) return;
      const rect = button.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      button.style.translate = `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
    });
    button.addEventListener("pointerleave", () => { button.style.translate = ""; });
    button.addEventListener("pointerdown", (event) => {
      if (!canAnimate()) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "menu-ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.append(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  grid.addEventListener("pointermove", (event) => {
    if (!canAnimate() || !finePointerQuery.matches || event.pointerType !== "mouse") return;
    const card = event.target.closest(".product-card");
    if (card !== tiltCard) {
      resetTilt(tiltCard);
      tiltCard = card;
      if (card) card.classList.add("is-tilting");
    }
    lastEvent = event;
    if (card && !frame) frame = requestAnimationFrame(applyTilt);
  });
  grid.addEventListener("pointerleave", () => {
    resetTilt(tiltCard);
    tiltCard = null;
  });
}

function renderFeaturedProducts() {
  const grid = $("#featuredProductGrid");
  if (!grid) return;
  const featured = PRODUCTS.filter((product) => product.featured);
  grid.innerHTML = featured
    .map((product, index) => productCardMarkup(product, { featured: true, delay: index * 120 }))
    .join("");
  initConfiguredImages(grid);
  applyMediaPreviews(grid);
}

function setProductFilter(filter) {
  menu3dFilter(filter);
  if (filter === activeProductFilter) return;
  activeProductFilter = filter;

  $$(".filter-btn").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  moveFilterInk();

  const grid = $("#productGrid");
  if (!grid) return;

  if (productFilterTimer) window.clearTimeout(productFilterTimer);

  if (canAnimate() && grid.offsetParent && "animate" in grid) {
    flipProducts(grid, filter);
  } else if (canAnimate()) {
    grid.classList.add("is-updating");
    productFilterTimer = window.setTimeout(() => {
      renderProducts(filter);
      requestAnimationFrame(() => grid.classList.remove("is-updating"));
    }, 160);
  } else {
    renderProducts(filter);
  }
}

function setMediaSource(figure, src, alt, originalFallback = "") {
  if (!figure) return;
  const img = $("img[data-img-fallback]", figure);
  const code = $(".media__fallback code", figure);
  figure.classList.remove("is-missing");
  figure.dataset.file = src || "";
  if (code) code.textContent = src || "";
  if (img) {
    img.removeAttribute("src");
    img.alt = alt || "";
    resetImageSourceFallback(img, src);
    if (originalFallback) img.dataset.imageFallbackOriginal = originalFallback;
    else delete img.dataset.imageFallbackOriginal;
    if (src) img.src = src;
  }
}

/* --- Bộ ảnh trong hộp thoại sản phẩm --- */
let galleryImages = [];
let galleryIndex = 0;

function getProductGallery(product) {
  if (!product?.image) return [];
  const main = product.image;
  if (product.type === "care" && !product.imageCount) return [main];
  const count = Math.max(1, Math.min(12, Number(product.imageCount) || 7));
  const extras = Array.from({ length: count - 1 }, (_, index) => main.replace(/(\.[^./\\]+)$/, `-${index + 2}$1`));
  return [main, ...extras];
}

function getProductColorImagePath(product, colorId, imageIndex = 0) {
  const src = product?.image;
  const defaultColor = product?.colors?.[0];
  if (!src || !colorId || colorId === defaultColor) return src;

  const extension = src.match(/\.[^./\\]+$/)?.[0] || "";
  const stem = extension ? src.slice(0, -extension.length) : src;
  return `${stem}-${colorId}${imageIndex ? `-${imageIndex + 1}` : ""}${extension}`;
}

function getProductGalleryColorPath(product, imageIndex, colorId) {
  const src = galleryImages[imageIndex];
  if (!src || !product || !colorId || colorId === product.colors?.[0]) return src;
  return getProductColorImagePath(product, colorId, imageIndex);
}

function markThumbState(img) {
  const button = img.closest(".gallery-thumb");
  if (!button) return;
  button.classList.toggle("is-missing", img.complete && img.naturalWidth === 0);
}

function renderProductGallery(product, selectedIndex = 0) {
  const strip = $("#dialogThumbs");
  if (!strip) return;

  const colorNote = $("#galleryColorNote");
  if (colorNote) colorNote.hidden = true;
  galleryImages = getProductGallery(product);
  galleryIndex = Math.max(0, Math.min(galleryImages.length - 1, selectedIndex));

  strip.innerHTML = galleryImages.map((src, index) => {
    const colorSrc = getProductGalleryColorPath(product, index, currentProductColor);
    const preview = previewObjectUrls.get(src);
    const displaySrc = preview || colorSrc;
    const originalFallback = !preview && colorSrc !== src ? src : "";
    return `
      <button class="gallery-thumb" type="button" role="tab" aria-selected="false" aria-label="Ảnh ${index + 1}" data-gallery-index="${index}">
        <img src="${escapeHTML(displaySrc)}" alt="" loading="lazy" data-img-fallback
          data-image-fallback-original="${escapeHTML(originalFallback)}">
        <span class="gallery-thumb__fallback" aria-hidden="true">${index + 1}</span>
      </button>
    `;
  }).join("");

  $$(".gallery-thumb img", strip).forEach((img) => {
    markThumbState(img);
    img.addEventListener("load", () => markThumbState(img));
    img.addEventListener("error", () => window.setTimeout(() => markThumbState(img), 0));
  });

  strip.scrollLeft = 0;
  selectGalleryImage(galleryIndex, { scroll: false });
}

function selectGalleryImage(index, options = {}) {
  if (!galleryImages.length) return;
  const strip = $("#dialogThumbs");
  const media = $("#dialogMedia");
  if (!strip || !media) return;

  galleryIndex = Math.max(0, Math.min(galleryImages.length - 1, index));
  const src = galleryImages[galleryIndex];
  const preview = previewObjectUrls.get(src);
  const colorSrc = getProductGalleryColorPath(currentProduct, galleryIndex, currentProductColor);
  const displaySrc = preview || colorSrc;
  const originalFallback = !preview && colorSrc !== src ? src : "";

  media.classList.remove("has-preview");
  media.querySelector(".media-preview-badge")?.remove();
  const mediaLabel = currentProduct?.type === "care" ? "Sản phẩm" : "Bộ tóc";
  setMediaSource(media, displaySrc, `${mediaLabel} ${currentProduct?.name || ""}`, originalFallback);
  if (preview) paintMediaPreview(media, preview);

  const image = $("img[data-img-fallback]", media);
  if (image) {
    const syncMissing = () => {
      media.classList.toggle("is-missing", image.complete && image.naturalWidth === 0);
    };
    image.addEventListener("load", syncMissing, { once: true });
    image.addEventListener("error", syncMissing, { once: true });
    window.setTimeout(syncMissing, 500);
  }

  $$(".gallery-thumb", strip).forEach((button) => {
    const active = Number(button.dataset.galleryIndex) === galleryIndex;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });

  if (options.scroll !== false) {
    const active = $(".gallery-thumb.is-active", strip);
    if (active) {
      const left = active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: canAnimate() ? "smooth" : "auto" });
    }
  }
}

function shiftGallery(direction) {
  if (!galleryImages.length) return;
  selectGalleryImage(galleryIndex + direction);
}

function updateDialogSelection() {
  $$("[data-detail-color]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.detailColor === currentProductColor);
    button.setAttribute("aria-pressed", String(button.dataset.detailColor === currentProductColor));
  });
}

function openProductDialog(productId, sourceCard = null) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;
  finishDialogClose();

  const isCareProduct = product.type === "care";
  currentProduct = product;
  const selectedColor = selectedProductColors.get(product.id);
  currentProductColor = product.colors?.includes(selectedColor)
    ? selectedColor
    : (product.colors?.[0] || "");

  const dialog = $("#productDialog");
  if (!dialog) return;
  dialog.classList.toggle("product-dialog--care", isCareProduct);
  dialog.classList.toggle("product-dialog--square", product.imageAspect === "1 / 1");

  $("#dialogTitle").textContent = product.name;
  $("#dialogDesc").textContent = product.description;
  $("#dialogLabels").innerHTML = productLabelsMarkup(product);
  $("#dialogWigDetails").hidden = isCareProduct;
  $("#dialogCareDetails").hidden = !isCareProduct;
  $("#dialogLength").textContent = product.length || "";
  $("#dialogTexture").textContent = product.texture || "";
  $("#dialogMaterial").textContent = product.material || "";
  $("#dialogSuitable").textContent = product.suitable || "Sử dụng hằng ngày";
  $("#dialogCareType").textContent = product.careType || "";
  $("#dialogCareSize").textContent = product.careSize || "";
  $("#dialogCareUse").textContent = product.careUse || "";
  $("#dialogCareSuitable").textContent = product.careSuitable || "";
  $("#dialogColorSection").hidden = isCareProduct;
  $("#dialogGiftSection").hidden = isCareProduct;
  $("#dialogPrice").textContent = formatMoney(product.price);
  $("#dialogBuy").textContent = "Đặt mua";
  $("#dialogCustomize").hidden = isCareProduct;
  $("#dialogNote").textContent = isCareProduct
    ? "Tụi mình sẽ xác nhận lại đơn và phí giao hàng trước khi gửi."
    : "Bộ tóc có sẵn có thể được chỉnh màu hoặc phụ kiện theo yêu cầu. Tụi mình sẽ xác nhận lại trước khi làm.";

  renderProductGallery(product);
  if (isCareProduct) {
    const sampleNote = $("#galleryColorNote");
    if (sampleNote) {
      sampleNote.textContent = "";
      sampleNote.hidden = true;
    }
  }

  $("#dialogColors").innerHTML = (product.colors || []).map((colorId) => {
    const color = COLORS.find((item) => item.id === colorId);
    if (!color) return "";
    return `
      <button class="detail-color" type="button" data-detail-color="${color.id}" aria-pressed="false">
        <span class="detail-color__dot" style="--sw:${color.hex}" aria-hidden="true"></span>
        ${escapeHTML(color.name)}
      </button>
    `;
  }).join("");

  $("#dialogGifts").innerHTML = (product.accessories || []).map((gift) => (
    `<span class="detail-gift">${escapeHTML(gift)}</span>`
  )).join("") || `<span class="detail-gift">Không có phụ kiện đi kèm</span>`;

  updateDialogSelection();

  const wasOpen = dialog.open;
  if (!wasOpen) dialog.showModal();
  document.body.classList.add("dialog-open");
  if (!wasOpen) animateDialogOpen(dialog, sourceCard);
}

/* ---------- Hiệu ứng mở / đóng hộp chi tiết sản phẩm ----------
   Ảnh trên thẻ "bay" đến khung ảnh trong hộp (shared element),
   khung hộp mở ra như vén màn, nội dung bên phải hiện lần lượt.
   Khi đóng, mọi thứ thu lại và ảnh bay về đúng thẻ đã bấm. */
const DIALOG_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
let dialogSourceCard = null;
let dialogCloseTimer = 0;

function dialogStaggerTargets(dialog) {
  return [
    ...$$(".product-dialog__copy > :not([hidden])", dialog),
    ...$$(".product-gallery__thumbs, .product-dialog__close", dialog)
  ];
}

function makeDialogGhost(dialog, card) {
  const cardImg = card && $(".product-card__media .media__img", card);
  const cardMedia = card && $(".product-card__media", card);
  if (!cardImg || !cardMedia || cardMedia.classList.contains("is-missing")) return null;
  const rect = cardMedia.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight || !rect.width) return null;
  const ghost = document.createElement("div");
  ghost.className = "dialog-ghost";
  ghost.setAttribute("aria-hidden", "true");
  ghost.style.backgroundImage = `url("${(cardImg.currentSrc || cardImg.src).replace(/"/g, "%22")}")`;
  ghost.style.backgroundPosition = getComputedStyle(cardImg).objectPosition;
  dialog.append(ghost);
  return { ghost, rect };
}

function rectKeyframe(rect, radius) {
  return {
    left: `${rect.left}px`, top: `${rect.top}px`,
    width: `${rect.width}px`, height: `${rect.height}px`,
    borderRadius: `${radius}px`
  };
}

function animateDialogOpen(dialog, card) {
  dialogSourceCard = card || null;
  if (!canAnimate() || !("animate" in dialog)) return;
  const panel = $(".product-dialog__panel", dialog);
  const media = $(".product-dialog__media", dialog);
  dialog.classList.remove("is-closing");
  dialog.classList.add("is-opening");

  panel.animate(
    [
      { opacity: 0, transform: "translateY(28px) scale(0.94)", clipPath: "inset(6% 8% 6% 8% round 40px)" },
      { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0 round 32px)" }
    ],
    { duration: 720, easing: DIALOG_EASE }
  );

  dialogStaggerTargets(dialog).forEach((el, index) => {
    el.animate(
      [
        { opacity: 0, transform: "translate3d(0, 16px, 0)", filter: "blur(4px)" },
        { opacity: 1, transform: "none", filter: "blur(0)" }
      ],
      { duration: 620, delay: 200 + index * 55, easing: DIALOG_EASE, fill: "backwards" }
    );
  });

  const flight = makeDialogGhost(dialog, card);
  if (flight && media) {
    const target = media.getBoundingClientRect();
    media.animate([{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 820, easing: "ease-out" });
    const anim = flight.ghost.animate(
      [
        { ...rectKeyframe(flight.rect, 10), opacity: 1 },
        { ...rectKeyframe(target, 22), opacity: 1, offset: 0.78 },
        { ...rectKeyframe(target, 22), opacity: 0 }
      ],
      { duration: 820, easing: DIALOG_EASE, fill: "forwards" }
    );
    card.classList.add("is-dialog-source");
    anim.finished.catch(() => {}).finally(() => flight.ghost.remove());
    window.setTimeout(() => flight.ghost.remove(), 900);
  } else if (media) {
    media.animate(
      [{ opacity: 0, transform: "scale(1.06)" }, { opacity: 1, transform: "none" }],
      { duration: 800, delay: 80, easing: DIALOG_EASE, fill: "backwards" }
    );
  }
  window.setTimeout(() => dialog.classList.remove("is-opening"), 820);
}

function finishDialogClose() {
  const dialog = $("#productDialog");
  window.clearTimeout(dialogCloseTimer);
  dialogCloseTimer = 0;
  if (!dialog) return;
  $$(".dialog-ghost", dialog).forEach((ghost) => ghost.remove());
  dialog.getAnimations({ subtree: true }).forEach((anim) => anim.cancel());
  dialog.classList.remove("is-closing", "is-opening");
  $$(".product-card.is-dialog-source").forEach((card) => card.classList.remove("is-dialog-source"));
  if (dialog.open) dialog.close();
  document.body.classList.remove("dialog-open");
}

function closeProductDialog(options = {}) {
  const dialog = $("#productDialog");
  if (!dialog?.open) {
    document.body.classList.remove("dialog-open");
    return;
  }
  if (options.instant || !canAnimate() || !("animate" in dialog) || dialog.classList.contains("is-closing")) {
    finishDialogClose();
    return;
  }

  dialog.classList.add("is-closing");
  const panel = $(".product-dialog__panel", dialog);
  const media = $(".product-dialog__media", dialog);
  const card = dialogSourceCard && document.contains(dialogSourceCard) ? dialogSourceCard : null;
  const DURATION = 520;

  dialogStaggerTargets(dialog).reverse().forEach((el, index) => {
    el.animate(
      [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translate3d(0, 10px, 0)" }],
      { duration: 220, delay: index * 18, easing: "ease-in", fill: "forwards" }
    );
  });

  const cardMedia = card && $(".product-card__media", card);
  const back = cardMedia && cardMedia.getBoundingClientRect();
  const visible = back && back.width && back.bottom > 0 && back.top < window.innerHeight;
  if (visible && media) {
    const from = media.getBoundingClientRect();
    const flight = makeDialogGhost(dialog, card);
    if (flight) {
      media.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" });
      flight.ghost.animate(
        [
          { ...rectKeyframe(from, 22), opacity: 1 },
          { ...rectKeyframe(back, 10), opacity: 1 }
        ],
        { duration: DURATION, delay: 60, easing: DIALOG_EASE, fill: "forwards" }
      );
    }
  }

  panel.animate(
    [
      { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0 round 32px)" },
      { opacity: 0, transform: "translateY(18px) scale(0.96)", clipPath: "inset(4% 6% 4% 6% round 40px)" }
    ],
    { duration: 360, delay: 60, easing: "cubic-bezier(0.5, 0, 0.75, 0)", fill: "forwards" }
  );

  dialogCloseTimer = window.setTimeout(finishDialogClose, (visible ? DURATION + 60 : 420));
}

function applyProductToDesign(product, colorId, asCatalog) {
  const chosenColor = product.colors?.includes(colorId) ? colorId : (product.colors?.[0] || "chestnut");
  state.gender = product.gender;
  state.length = product.lengthId;
  state.texture = product.textureId;
  state.color = chosenColor;
  state.size = null;
  state.headCircumference = "";
  state.accessories = [];
  state.catalogProduct = asCatalog ? { id: product.id, name: product.name, price: product.price } : null;

  document.body.dataset.gender = product.gender;
  renderLengthOptions();
  renderSizeOptions();
  refreshChoiceUI();
  updatePreview();
  updateReview();
  updateControls();
}

function startProductOrder(product, colorId) {
  if (!product) return;
  closeProductDialog();
  clearCatalogProduct();
  applyProductToDesign(product, colorId, true);
  state.paymentMode = "money";
  updatePaymentMode("money");
  navigateTo("design");

  if (state.step !== 8) {
    goToStep(8, 1);
  } else {
    updateProgress();
    updateControls();
    updateChosenWig();
    updateReview();
  }

  startMusic();
  window.setTimeout(scrollToDesigner, 320);
}

function customizeProduct(product, colorId) {
  if (!product) return;
  closeProductDialog();
  applyProductToDesign(product, colorId, false);
  state.paymentMode = null;
  $$("input[name='paymentMode']").forEach((input) => { input.checked = false; });
  $$("[data-pay-option]").forEach((option) => option.classList.remove("is-selected"));
  $("#paymentBlock").hidden = true;
  updateControls();
  navigateTo("design");

  if (state.step !== 2) {
    goToStep(2, 1);
  } else {
    updateProgress();
    updateControls();
  }

  startMusic();
  window.setTimeout(scrollToDesigner, 320);
}

/* ============================================================
   6.7. THÔNG TIN LIÊN HỆ & FAQ
   ============================================================ */
function populateContactInfo() {
  if (typeof CONTACT_INFO === "undefined") return;
  const phone = $("#contactPhone");
  const email = $("#contactEmail");
  const address = $("#contactAddress");
  const hours = $("#contactHours");
  const socials = $("#socialLinks");

  if (phone) {
    phone.textContent = CONTACT_INFO.phone;
    phone.href = `tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`;
  }
  if (email) {
    email.textContent = CONTACT_INFO.email;
    email.href = `mailto:${CONTACT_INFO.email}`;
  }
  if (address) address.textContent = CONTACT_INFO.address;
  if (hours) hours.textContent = CONTACT_INFO.hours;

  if (socials) {
    socials.innerHTML = (CONTACT_INFO.social || []).map((item) => (
      `<a class="social-link" href="${escapeHTML(item.href)}" target="_blank" rel="noopener">${escapeHTML(item.label)}</a>`
    )).join("");
  }

  /* Chân trang dùng chung nguồn thông tin liên hệ */
  const footerPhone = $("#footerPhone");
  const footerEmail = $("#footerEmail");
  const footerHours = $("#footerHours");
  const footerAddress = $("#footerAddress");
  const footerSocials = $("#footerSocials");
  if (footerPhone) {
    footerPhone.textContent = CONTACT_INFO.phone;
    footerPhone.href = `tel:${CONTACT_INFO.phone.replace(/[^\d+]/g, "")}`;
  }
  if (footerEmail) {
    footerEmail.textContent = CONTACT_INFO.email;
    footerEmail.href = `mailto:${CONTACT_INFO.email}`;
  }
  if (footerHours) footerHours.textContent = CONTACT_INFO.hours;
  if (footerAddress) footerAddress.textContent = CONTACT_INFO.address;
  if (footerSocials) {
    footerSocials.innerHTML = (CONTACT_INFO.social || []).map((item) => (
      `<li><a href="${escapeHTML(item.href)}" target="_blank" rel="noopener">${escapeHTML(item.label)}</a></li>`
    )).join("");
  }
  const footerYear = $("#footerYear");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());
  initVisitStats();
}

/* Bộ đếm lượt truy cập ở chân trang — số liệu lấy từ server.ps1 (/api/visits) */
function initVisitStats() {
  const box = document.getElementById("visitStats");
  if (!box) return;
  if (location.protocol === "file:") { box.hidden = true; return; }

  const makeId = () => (window.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : `v${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  let visitorId = "";
  try {
    visitorId = localStorage.getItem("tm_visitor_id") || "";
    if (!/^[A-Za-z0-9-]{8,64}$/.test(visitorId)) {
      visitorId = makeId();
      localStorage.setItem("tm_visitor_id", visitorId);
    }
  } catch (_) { visitorId = makeId(); }

  let needHit = true;
  try { needHit = !sessionStorage.getItem("tm_visit_counted"); } catch (_) {}

  const numberFmt = new Intl.NumberFormat("vi-VN");
  const fields = {};
  box.querySelectorAll("[data-visit]").forEach((el) => { fields[el.dataset.visit] = el; });

  const render = (data) => {
    ["online", "today", "week", "month", "prevMonth", "total"].forEach((key) => {
      if (fields[key] && Number.isFinite(Number(data[key]))) fields[key].textContent = numberFmt.format(Number(data[key]));
    });
    if (fields.since && /^\d{4}-\d{2}-\d{2}$/.test(data.since || "")) {
      const [y, m, d] = data.since.split("-");
      fields.since.textContent = `${d}/${m}/${y}`;
    }
  };

  let busy = false;
  const ping = async () => {
    if (busy) return;
    busy = true;
    try {
      const res = await fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: visitorId, hit: needHit }),
        cache: "no-store"
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.ok) return;
      if (needHit) {
        needHit = false;
        try { sessionStorage.setItem("tm_visit_counted", "1"); } catch (_) {}
      }
      render(data);
    } catch (_) {
      /* Mở bằng server tĩnh không có API: giữ dấu — */
    } finally {
      busy = false;
    }
  };

  ping();
  setInterval(() => { if (document.visibilityState === "visible") ping(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") ping(); });
}

function initFaq() {
  $$(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      $$(".faq-question").forEach((otherButton) => {
        const otherPanel = document.getElementById(otherButton.getAttribute("aria-controls"));
        otherButton.setAttribute("aria-expanded", "false");
        if (otherPanel) {
          otherPanel.style.maxHeight = "0px";
          otherPanel.classList.remove("is-open");
          otherPanel.setAttribute("aria-hidden", "true");
        }
      });

      if (willOpen) {
        button.setAttribute("aria-expanded", "true");
        panel.classList.add("is-open");
        panel.setAttribute("aria-hidden", "false");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

/* ============================================================
   7. CHUYỂN BƯỚC
   ============================================================ */
let isTransitioning = false;
let isSubmittingOrder = false;

function scrollToDesigner() {
  const designer = $("#designer");
  if (!designer || designer.hidden) return;
  const behavior = canAnimate() ? "smooth" : "auto";
  window.setTimeout(() => {
    stopSmoothScroll();
    designer.scrollIntoView({ behavior, block: "start" });
  }, 40);
}

/*
  Đổi bước (Tiếp theo / Quay lại): KHÔNG kéo trang về đầu phần thiết kế.
  Giữ nguyên vị trí đang đọc; chỉ cuộn nhẹ khi tiêu đề bước mới nằm ngoài tầm nhìn
  (ví dụ bước trước dài, người dùng đang ở cuối trang).
*/
function keepStepInView(step) {
  window.setTimeout(() => {
    const anchor = $(".step-title", step) || step;
    if (!anchor) return;
    const top = anchor.getBoundingClientRect().top;
    const topSafe = 120;                                  /* chừa thanh menu */
    const bottomSafe = window.innerHeight * 0.75;
    if (top >= topSafe && top <= bottomSafe) return;      /* đã thấy: không cuộn */
    stopSmoothScroll();
    const y = Math.max(0, window.scrollY + top - topSafe - 16);
    if (canAnimate()) window.scrollTo({ top: y, behavior: "smooth" });
    else scrollInstant(y);
  }, 60);
}

function goToStep(target, direction = 1, options = {}) {
  if (target < 1 || target > 9) return;
  if (isTransitioning) return;

  const current = $(`.step.is-active`);
  const next = $(`.step[data-step="${target}"]`);
  if (!next) return;

  if (target === state.step && current) {
    updateProgress();
    updateControls();
    if (target >= 7) updateReview();
    return;
  }

  const finish = () => {
    isTransitioning = false;
  };

  const swap = () => {
    if (current) {
      current.classList.remove("is-active", "is-leaving-left", "is-leaving-right");
      current.style.pointerEvents = "";
    }

    state.step = target;
    state.maxStepReached = Math.max(state.maxStepReached || 1, target);
    next.classList.add("is-active");

    if (canAnimate()) {
      const enterClass = direction > 0 ? "is-entering-right" : "is-entering-left";
      next.classList.add(enterClass);
      window.setTimeout(() => next.classList.remove(enterClass), 760);
    }

    updateProgress();
    updateControls();

    if (target >= 7) updateReview();
    if (target === 8) {
      updateChosenWig();
      updateReview();
    }

    const isDone = target === 9;
    $("#previewPanel").hidden = isDone;
    $("#designerGrid").classList.toggle("is-complete", isDone);

    if (!isDone) saveDesignDraft();

    const announce = $("#stepAnnounce");
    if (announce) {
      announce.textContent = isDone
        ? "Đơn đã được ghi nhận. Cảm ơn bạn."
        : `Bước ${target}. ${next.dataset.name}.`;
    }

    if (!isDone) {
      keepStepInView(next);
    } else {
      window.setTimeout(() => {
        $("#designer").scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "start" });
      }, 40);
    }

    const title = $(".step-title", next);
    if (title) {
      window.setTimeout(() => title.focus({ preventScroll: true }), 80);
    }

    window.setTimeout(finish, 450);
  };

  isTransitioning = true;

  if (!canAnimate() || !current) {
    swap();
    return;
  }

  current.classList.add(direction > 0 ? "is-leaving-left" : "is-leaving-right");
  current.style.pointerEvents = "none";
  window.setTimeout(swap, 230);
}

function handleNext() {
  if (isTransitioning || isSubmittingOrder) return;
  if (!isStepComplete(state.step)) return;

  if (state.step === 8) {
    submitOrder();
    return;
  }

  if (state.step < 8) {
    goToStep(state.step + 1, 1);
  }
}

function handleBack() {
  if (isTransitioning) return;
  if (state.step > 1) {
    goToStep(state.step - 1, -1);
    return;
  }
  navigateTo("about");
}

/* ============================================================
   8. MỞ KHU THIẾT KẾ & NHẠC NỀN
   ============================================================ */
function openDesigner() {
  state.catalogProduct = null;
  navigateTo("design");

  if (state.step === 9) {
    resetDesigner();
  } else {
    updatePreview();
    updateControls();
    updateProgress();
  }

  startMusic();
}

/* ============================================================
   9. SỰ KIỆN LỰA CHỌN
   ============================================================ */
function selectGender(gender) {
  if (!GENDERS[gender]) return;
  clearCatalogProduct();
  const changed = state.gender !== gender;
  state.gender = gender;

  if (changed) {
    document.body.dataset.gender = gender;

    /* Nếu đổi giới tính làm độ dài cũ không còn hợp lệ, bỏ lựa chọn cũ */
    const validLengths = LENGTHS[gender].map((item) => item.id);
    if (state.length && !validLengths.includes(state.length)) {
      state.length = null;
    }
    if (state.texture && !texturesFor(gender).some((item) => item.id === state.texture)) {
      state.texture = null;
    }

    /* Bỏ phụ kiện không phù hợp với phong cách mới */
    const allowed = availableAccessories().map((item) => item.id);
    state.accessories = state.accessories.filter((id) => allowed.includes(id));

    renderLengthOptions();
    renderAccessoryOptions();
  }

  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

function selectLength(length) {
  clearCatalogProduct();
  state.length = length;
  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

function selectTexture(texture) {
  clearCatalogProduct();
  state.texture = texture;
  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

function selectColor(color) {
  clearCatalogProduct();
  state.color = color;
  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

function selectSize(size) {
  clearCatalogProduct();
  state.size = size;
  if (size !== "custom") state.headCircumference = "";

  const input = $("#headCircumference");
  if (input) {
    input.value = state.headCircumference || "";
    input.classList.remove("is-invalid");
  }
  const error = $("#headCircumferenceError");
  if (error) error.textContent = "";

  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();

  if (size === "custom") {
    window.setTimeout(() => $("#headCircumference")?.focus({ preventScroll: true }), 80);
  }
}

function setHeadCircumference(value) {
  clearCatalogProduct();
  state.headCircumference = String(value || "").trim();
  const input = $("#headCircumference");
  const error = $("#headCircumferenceError");
  const circumference = Number(state.headCircumference);
  const invalid = state.headCircumference !== "" && (!Number.isFinite(circumference) || circumference < 46 || circumference > 64);

  if (input) input.classList.toggle("is-invalid", invalid);
  if (error) error.textContent = invalid ? "Chu vi đầu nên nằm trong khoảng 46 – 64 cm." : "";

  updatePreview();
  updateControls();
  saveDesignDraft();
}

function toggleAccessory(id) {
  if (!getAccessory(id)) return;
  clearCatalogProduct();
  const index = state.accessories.indexOf(id);
  if (index >= 0) state.accessories.splice(index, 1);
  else state.accessories.push(id);
  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

function skipAccessories() {
  clearCatalogProduct();
  state.accessories = [];
  refreshChoiceUI();
  updatePreview();
  updateControls();
  saveDesignDraft();
}

/* ============================================================
   10. FORM & ĐƠN HÀNG
   ============================================================ */
function syncContactFields(source) {
  $$("[data-contact]").forEach((field) => {
    const key = field.dataset.contact;
    if (field !== source && field.value !== state.contact[key]) {
      field.value = state.contact[key];
    }
  });
}

function updatePaymentMode(mode) {
  if (mode !== "money") return;
  state.paymentMode = mode;

  $$("input[name='paymentMode']").forEach((input) => {
    input.checked = input.value === mode;
  });

  $$("[data-pay-option]").forEach((option) => {
    option.classList.toggle("is-selected", option.dataset.payOption === mode);
  });

  $("#paymentBlock").hidden = false;

  const warning = $("#payWarning");
  if (warning) {
    warning.textContent = "";
    warning.classList.remove("is-visible");
  }

  updateReview();
  updateControls();
  saveDesignDraft();
}

function captureForms() {
  $$("[data-contact]").forEach((field) => {
    state.contact[field.dataset.contact] = field.value.trim();
  });
}

/* ============================================================
   KIỂM TRA FORM THANH TOÁN
   ============================================================ */
const PAY_FIELDS = [
  {
    key: "name",
    input: "#payName",
    error: '[data-error-for="name"]',
    validate(value) {
      const text = value.trim();
      if (!text) return "Bạn nhập tên giúp tụi mình nhé.";
      if (text.length < 2) return "Tên hơi ngắn, bạn kiểm tra lại nhé.";
      return "";
    }
  },
  {
    key: "phone",
    input: "#payPhone",
    error: '[data-error-for="phone"]',
    validate(value) {
      const digits = normalizePhone(value);
      if (!digits) return "Bạn nhập số điện thoại để tụi mình liên hệ.";
      if (!/^(?:0\d{9,10}|\+84\d{9,10})$/.test(digits)) {
        return "Số điện thoại chưa đúng. Ví dụ: 0912 345 678.";
      }
      return "";
    }
  },
  {
    key: "address",
    input: "#payAddress",
    error: '[data-error-for="address"]',
    validate(value) {
      const text = value.trim();
      if (!text) return "Bạn nhập địa chỉ nhận hàng nhé.";
      if (text.length < 10) return "Địa chỉ cần chi tiết hơn (số nhà, đường, phường/xã…).";
      return "";
    }
  }
];

function normalizePhone(value) {
  return String(value || "").replace(/[\s.\-()]/g, "");
}

function setFieldState(field, message) {
  const input = $(field.input);
  const errorEl = $(field.error);
  if (input) {
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }
  if (errorEl) errorEl.textContent = message;
}

function clearFieldError(key) {
  const field = PAY_FIELDS.find((item) => item.key === key);
  if (field) setFieldState(field, "");
}

function validatePaymentForm() {
  let firstInvalid = null;

  PAY_FIELDS.forEach((field) => {
    const input = $(field.input);
    const message = field.validate(input?.value || "");
    setFieldState(field, message);
    if (message && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus({ preventScroll: false });
    firstInvalid.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "center" });
    return false;
  }
  return true;
}

/* Lưu đơn trên trình duyệt để xem lại (bản demo, không gửi lên máy chủ). */
const ORDER_HISTORY_KEY = "tocmay.orders";
function saveOrderToHistory(order) {
  try {
    const raw = localStorage.getItem(ORDER_HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const next = [order, ...(Array.isArray(list) ? list : [])].slice(0, 20);
    localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(next));
  } catch (error) {
    /* bỏ qua */
  }
}

function submitOrder() {
  if (state.step !== 8 || isTransitioning || isSubmittingOrder) return;

  const warning = $("#payWarning");

  if (!state.paymentMode) {
    if (warning) {
      warning.textContent = "Bạn xác nhận thanh toán khi nhận hàng nhé.";
      warning.classList.add("is-visible");
    }
    $(".pay-option")?.focus();
    return;
  }

  captureForms();

  if (!validatePaymentForm()) {
    if (warning) {
      warning.textContent = "Bạn kiểm tra lại thông tin được đánh dấu ở trên nhé.";
      warning.classList.add("is-visible");
    }
    return;
  }

  if (warning) {
    warning.textContent = "";
    warning.classList.remove("is-visible");
  }

  const activeStep = $(".step.is-active");
  const submitBtn = activeStep ? $(".js-next", activeStep) : null;
  if (submitBtn) {
    submitBtn.dataset.idleLabel = submitBtn.innerHTML;
    submitBtn.innerHTML = "Đang ghi nhận…";
  }

  isSubmittingOrder = true;
  updateControls();

  window.setTimeout(() => {
    if (submitBtn && submitBtn.dataset.idleLabel) {
      submitBtn.innerHTML = submitBtn.dataset.idleLabel;
    }
    isSubmittingOrder = false;
    finalizeOrder();
  }, 420);
}

function finalizeOrder() {
  /* Mã đơn 4 chữ số — chỉ lưu trên trình duyệt của bạn (bản demo). */
  const code = "#" + String(Math.floor(1000 + Math.random() * 9000));
  state.orderCode = code;

  const shipping = getShippingFee();
  const meta = [
    "Bộ tóc: " + getProductName(),
    "Thanh toán khi nhận hàng",
    "Tổng thanh toán " + formatMoney(getGrandTotal())
  ];
  state.orderMeta = meta;

  $("#orderCode").textContent = state.orderCode;
  $("#confirmMeta").innerHTML = meta.map((item) => `<span>${escapeHTML(item)}</span>`).join("");

  const contact = state.contact;
  const detailRows = [
    ["Người nhận", contact.name],
    ["Điện thoại", contact.phone],
    ["Địa chỉ", contact.address],
    ["Tạm tính", formatMoney(getOrderTotal())],
    ["Phí giao hàng", shipping === 0 ? "Miễn phí" : formatMoney(shipping)],
    ["Tổng thanh toán", formatMoney(getGrandTotal())]
  ];
  if (contact.note) detailRows.push(["Ghi chú", contact.note]);

  const detailEl = $("#confirmDetail");
  if (detailEl) {
    detailEl.innerHTML = detailRows.map(([label, value]) => (
      `<div class="confirm-detail__row"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`
    )).join("");
  }

  saveOrderToHistory({
    code: state.orderCode,
    createdAt: new Date().toISOString(),
    contact: { ...contact },
    design: {
      gender: state.gender,
      length: state.length,
      texture: state.texture,
      color: state.color,
      size: state.size,
      headCircumference: state.headCircumference,
      accessories: [...state.accessories]
    },
    subtotal: getOrderTotal(),
    shipping,
    total: getGrandTotal()
  });

  clearDesignDraft();
  goToStep(9, 1);
  window.setTimeout(startPetals, 350);
}

/* ============================================================
   XUẤT / CHIA SẺ THIẾT KẾ
   ============================================================ */
function buildDesignSummaryText() {
  return [
    "Thiết kế tóc — Tóc Mây",
    "Phong cách: " + (GENDERS[state.gender]?.name || "Chưa chọn"),
    "Kiểu dáng: " + (getLength()?.name || "Chưa chọn"),
    "Kiểu tóc: " + (getTexture()?.name || "Chưa chọn"),
    "Màu tóc: " + (state.color ? getColor().name : "Chưa chọn"),
    "Kích thước: " + (getSizeLabel() || "Chưa chọn"),
    "Phụ kiện: " + (state.accessories.map((id) => getAccessory(id)?.name).filter(Boolean).join(", ") || "Không chọn"),
    "Tạm tính: " + formatMoney(getOrderTotal())
  ].join("\n");
}

async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch (fallbackError) {
      return false;
    }
  }
}

async function copyDesignSummary() {
  if (!state.gender) {
    showDropStatus("Bạn chọn phong cách trước rồi mình chép mô tả nhé.");
    return;
  }
  const ok = await copyTextToClipboard(buildDesignSummaryText());
  showDropStatus(ok ? "Đã chép mô tả thiết kế." : "Chưa chép được. Bạn thử lại giúp mình nhé.");
}

async function copyOrderCode() {
  if (!state.orderCode) return;
  const ok = await copyTextToClipboard(state.orderCode);
  showDropStatus(ok ? `Đã chép mã đơn ${state.orderCode}.` : "Chưa chép được mã đơn.");
}

/* Tải ảnh thiết kế: chụp lớp đang hiển thị (ảnh thật hoặc minh hoạ SVG) thành PNG. */
async function downloadDesignImage() {
  const canvasEl = $("#designerCanvas");
  const layer = canvasEl?.querySelector(".hair-layer.is-visible");
  if (!layer) return;
  if (!state.gender) {
    showDropStatus("Bạn chọn phong cách trước rồi mình tải ảnh nhé.");
    return;
  }

  const W = 900;
  const H = 1200;
  const footer = 250;
  const out = document.createElement("canvas");
  out.width = W;
  out.height = H;
  const ctx = out.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#FFFCF8");
  bg.addColorStop(1, "#F4E2D3");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  let source = null;
  const img = layer.querySelector("img");
  try {
    if (img && img.complete && img.naturalWidth) {
      source = img;
    } else {
      const svg = layer.querySelector("svg");
      if (svg) {
        const clone = svg.cloneNode(true);
        clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clone.setAttribute("width", "720");
        clone.setAttribute("height", "880");
        const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        source = await new Promise((resolve, reject) => {
          const probe = new Image();
          probe.onload = () => resolve(probe);
          probe.onerror = () => reject(new Error("svg"));
          probe.src = url;
        }).finally(() => URL.revokeObjectURL(url));
      }
    }
  } catch (error) {
    source = null;
  }

  const mediaW = W - 120;
  const mediaH = H - footer - 70;
  if (source) {
    const scale = Math.min(mediaW / source.width, mediaH / source.height);
    const drawW = source.width * scale;
    const drawH = source.height * scale;
    ctx.drawImage(source, (W - drawW) / 2, 50 + (mediaH - drawH) / 2, drawW, drawH);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#4A3B35";
  ctx.font = "600 40px Montserrat, 'Segoe UI', sans-serif";
  ctx.fillText("Tóc Mây", W / 2, H - footer + 10);

  ctx.font = "500 24px Montserrat, 'Segoe UI', sans-serif";
  ctx.fillStyle = "#7A655A";
  const title = [
    GENDERS[state.gender]?.name || "Thiết kế",
    getLength()?.name,
    getTexture()?.name
  ].filter(Boolean).join(" · ");
  ctx.fillText(title, W / 2, H - footer + 54);

  const color = getColor();
  ctx.fillText(
    [state.color ? color.name : "Chưa chọn màu", getSizeLabel()].filter(Boolean).join(" · "),
    W / 2,
    H - footer + 90
  );

  const accessories = state.accessories.map((id) => getAccessory(id)?.name).filter(Boolean);
  ctx.fillText(accessories.length ? accessories.join(" · ") : "Không kèm phụ kiện", W / 2, H - footer + 126);

  ctx.font = "600 32px Montserrat, 'Segoe UI', sans-serif";
  ctx.fillStyle = "#B04A57";
  ctx.fillText(formatMoney(getOrderTotal()), W / 2, H - footer + 178);

  out.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `toc-may-${state.gender || "thiet-ke"}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    showDropStatus("Đã tải ảnh thiết kế.");
  }, "image/png");
}

/* Mở Thử tóc AI với đúng phong cách / kiểu tóc / màu đang chọn. */
function openTryOnWithDesign() {
  if (!state.gender) {
    navigateTo("tryon");
    return;
  }

  tryonState.gender = state.gender;
  const list = getTryOnProductsByGender(state.gender);
  const product = list.find((item) => item.lengthId === state.length && item.textureId === state.texture)
    || list.find((item) => item.lengthId === state.length)
    || list[0];

  if (product) {
    tryonState.productId = product.id;
    const colors = product.colors || [];
    tryonState.colorId = colors.includes(state.color) ? state.color : (colors[0] || "black");
  }

  navigateTo("tryon");
  renderTryOnProducts();

  $$("[data-tryon-gender]").forEach((button) => {
    const active = button.dataset.tryonGender === state.gender;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  window.setTimeout(() => {
    $("#tryonProductGrid")?.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "center" });
  }, 320);
}

/* In / lưu phiếu xác nhận đơn (mở cửa sổ in riêng). */
function printOrder() {
  if (!state.orderCode) return;

  const contact = state.contact;
  const rows = [
    ["Mã đơn", state.orderCode],
    ["Người nhận", contact.name],
    ["Điện thoại", contact.phone],
    ["Địa chỉ", contact.address],
    ["Bộ tóc", getProductName()],
    ["Phụ kiện", state.accessories.map((id) => getAccessory(id)?.name).filter(Boolean).join(", ") || "Không chọn"],
    ["Hình thức", "Thanh toán khi nhận hàng"],
    ["Tạm tính", formatMoney(getOrderTotal())],
    ["Phí giao hàng", getShippingFee() === 0 ? "Miễn phí" : formatMoney(getShippingFee())],
    ["Tổng thanh toán", formatMoney(getGrandTotal())]
  ];
  if (contact.note) rows.push(["Ghi chú", contact.note]);

  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Đơn ${escapeHTML(state.orderCode)} — Tóc Mây</title>
    <style>
      body { font-family: 'Segoe UI', Arial, sans-serif; color: #4A3B35; margin: 40px; }
      h1 { font-size: 22px; margin: 0 0 4px; letter-spacing: 0.04em; }
      p.muted { color: #8A7266; font-size: 12px; margin: 0 0 20px; }
      table { width: 100%; border-collapse: collapse; font-size: 13px; }
      td { padding: 9px 10px; border-bottom: 1px solid #EADCD0; vertical-align: top; }
      td:first-child { width: 34%; color: #8A7266; }
      .total td { border-bottom: 0; font-weight: 700; font-size: 15px; color: #B04A57; }
      .note { margin-top: 22px; font-size: 11px; color: #8A7266; line-height: 1.6; }
    </style></head><body>
    <h1>Tóc Mây</h1>
    <p class="muted">Phiếu xác nhận đơn — ${escapeHTML(new Date().toLocaleString("vi-VN"))}</p>
    <table>
      ${rows.map(([label, value]) => `<tr><td>${escapeHTML(label)}</td><td>${escapeHTML(value)}</td></tr>`).join("")}
      <tr class="total"><td>Tổng thanh toán</td><td>${escapeHTML(formatMoney(getGrandTotal()))}</td></tr>
    </table>
    <p class="note">Đơn được ghi nhận trên trình duyệt của bạn (bản demo). Tụi mình sẽ liên hệ xác nhận trước khi giao tóc.</p>
    </body></html>`;

  const win = window.open("", "_blank", "width=760,height=920");
  if (!win) {
    showDropStatus("Trình duyệt đang chặn cửa sổ in. Bạn cho phép popup rồi thử lại nhé.");
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  window.setTimeout(() => win.print(), 400);
}

/* ============================================================
   11. CÁNH HOA Ở MÀN XÁC NHẬN
   ============================================================ */
function startPetals() {
  if (!canAnimate()) return;
  const container = $("#petals");
  if (!container) return;

  container.innerHTML = "";
  const colors = ["var(--accent)", "var(--accent-soft)", "#F5D3BE"];

  for (let i = 0; i < 26; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    const x = 4 + Math.random() * 92;
    const size = 7 + Math.random() * 8;
    const duration = 4.8 + Math.random() * 3.4;
    const delay = Math.random() * 2.2;
    const drift = -45 + Math.random() * 90;
    const rotation = 140 + Math.random() * 320;
    petal.style.setProperty("--x", `${x}%`);
    petal.style.setProperty("--s", `${size}px`);
    petal.style.setProperty("--dur", `${duration}s`);
    petal.style.setProperty("--delay", `${delay}s`);
    petal.style.setProperty("--drift", `${drift}px`);
    petal.style.setProperty("--rot", `${rotation}deg`);
    petal.style.setProperty("--c", colors[i % colors.length]);
    container.appendChild(petal);
  }

  window.setTimeout(() => {
    if (container) container.innerHTML = "";
  }, 9000);
}

/* ============================================================
   12. RESET
   ============================================================ */
function resetDesigner() {
  const previousStep = state.step;
  state = createInitialState();

  /* Giữ bước cũ tạm thời để goToStep nhận ra đây là một lần chuyển màn hình */
  state.step = previousStep;

  clearDesignDraft();

  document.body.removeAttribute("data-gender");
  $("#paymentForm")?.reset();
  $("#paymentBlock").hidden = true;
  $("#payWarning").textContent = "";
  $("#payWarning").classList.remove("is-visible");
  $("#confirmDetail").innerHTML = "";
  $("#confirmMeta").innerHTML = "";
  const circumferenceError = $("#headCircumferenceError");
  if (circumferenceError) circumferenceError.textContent = "";
  const circumferenceInput = $("#headCircumference");
  if (circumferenceInput) {
    circumferenceInput.value = "";
    circumferenceInput.classList.remove("is-invalid");
  }

  PAY_FIELDS.forEach((field) => setFieldState(field, ""));

  $$("input[name='paymentMode']").forEach((input) => { input.checked = false; });
  $$("[data-pay-option]").forEach((option) => option.classList.remove("is-selected"));

  renderLengthOptions();
  renderSizeOptions();
  renderAccessoryOptions();
  refreshChoiceUI();
  updatePreview();
  updateReview();
  updateControls();
  updateProgress();

  $("#previewPanel").hidden = false;
  $("#designerGrid").classList.remove("is-complete");
  $("#petals").innerHTML = "";

  goToStep(1, -1);
}

/* ============================================================
   13. NHẠC NỀN — PLAYLIST 2 KÊNH, CROSSFADE, LOCALSTORAGE
   ============================================================ */
const audioA = $("#audioA");
const audioB = $("#audioB");
const audioControl = $("#audioControl");
const musicToggle = $("#musicToggle");
const musicVolume = $("#musicVolume");
const AUDIO_DEFAULT_VOLUME = 0.25;
const AUDIO_STORAGE_ENABLED = "tocmay.music.enabled";
const AUDIO_STORAGE_VOLUME = "tocmay.music.volume";

let musicEnabled = true;
let musicVolumeValue = AUDIO_DEFAULT_VOLUME;
let activeAudio = audioA;
let currentTrackIndex = 0;
let audioStarted = false;
let firstInteractionDone = false;
const trackFailures = new Set();
const audioFadeFrames = new Map();

try {
  const savedEnabled = localStorage.getItem(AUDIO_STORAGE_ENABLED);
  if (savedEnabled === "0") musicEnabled = false;
  const savedVolumeValue = localStorage.getItem(AUDIO_STORAGE_VOLUME);
  if (savedVolumeValue !== null) {
    const savedVolume = Number(savedVolumeValue);
    if (Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 1) {
      musicVolumeValue = savedVolume;
    }
  }
} catch (error) {
  /* Trình duyệt chặn localStorage: bỏ qua, dùng mặc định. */
}

if (musicVolume) musicVolume.value = String(musicVolumeValue);
if (audioA) audioA.volume = 0;
if (audioB) audioB.volume = 0;

function setMusicUI(isPlaying) {
  if (!audioControl || !musicToggle) return;
  audioControl.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Tắt nhạc nền" : "Bật nhạc nền");
}

function saveMusicSettings() {
  try {
    localStorage.setItem(AUDIO_STORAGE_ENABLED, musicEnabled ? "1" : "0");
    localStorage.setItem(AUDIO_STORAGE_VOLUME, String(musicVolumeValue));
  } catch (error) {
    /* Không lưu được cũng không sao. */
  }
}

function fadeAudioElement(audio, target, duration = 1200, onDone) {
  if (!audio) {
    onDone?.();
    return;
  }
  const previousFrame = audioFadeFrames.get(audio);
  if (previousFrame) cancelAnimationFrame(previousFrame);

  const startVolume = audio.volume;
  const startedAt = performance.now();

  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    audio.volume = Math.max(0, Math.min(1, startVolume + (target - startVolume) * eased));
    if (progress < 1) {
      audioFadeFrames.set(audio, requestAnimationFrame(tick));
    } else {
      audioFadeFrames.delete(audio);
      onDone?.();
    }
  };

  audioFadeFrames.set(audio, requestAnimationFrame(tick));
}

function nextAvailableTrack(fromIndex = 0) {
  for (let step = 0; step < AUDIO_TRACKS.length; step += 1) {
    const index = (fromIndex + step) % AUDIO_TRACKS.length;
    if (!trackFailures.has(index)) return index;
  }
  return -1;
}

function playTrack(index, crossfade = false) {
  if (!musicEnabled || !AUDIO_TRACKS.length) return;
  if (index < 0) {
    setMusicUI(false);
    return;
  }

  const source = activeAudio;
  const target = crossfade ? (source === audioA ? audioB : audioA) : source;

  if (!target) return;
  target.loop = false;
  target.src = AUDIO_TRACKS[index];
  target.volume = 0;

  const promise = target.play();

  if (!promise || typeof promise.then !== "function") {
    activeAudio = target;
    currentTrackIndex = index;
    audioStarted = true;
    fadeAudioElement(target, musicVolumeValue, 1400);
    setMusicUI(true);
    return;
  }

  promise
    .then(() => {
      trackFailures.delete(index);
      audioStarted = true;
      currentTrackIndex = index;

      if (crossfade && source !== target) {
        fadeAudioElement(source, 0, 1400, () => {
          source.pause();
        });
      }

      fadeAudioElement(target, musicVolumeValue, 1400);
      activeAudio = target;
      setMusicUI(true);
    })
    .catch(() => {
      /* File thiếu/hỏng hoặc trình duyệt chặn: thử bài kế tiếp trong im lặng. */
      trackFailures.add(index);
      target.pause();
      const nextIndex = nextAvailableTrack(index + 1);
      if (nextIndex >= 0 && nextIndex !== index) {
        playTrack(nextIndex, crossfade);
      } else {
        setMusicUI(false);
      }
    });
}

function startMusic() {
  if (!musicEnabled) return;

  if (!audioStarted || activeAudio.paused) {
    const startIndex = nextAvailableTrack(currentTrackIndex);
    if (startIndex >= 0) {
      activeAudio = activeAudio || audioA;
      playTrack(startIndex, false);
    }
    return;
  }

  fadeAudioElement(activeAudio, musicVolumeValue, 500);
  setMusicUI(true);
}

function stopMusic() {
  if (!audioA || !audioB) return;
  fadeAudioElement(audioA, 0, 500, () => audioA.pause());
  fadeAudioElement(audioB, 0, 500, () => audioB.pause());
  setMusicUI(false);
}

function toggleMusic() {
  if (!musicEnabled) {
    musicEnabled = true;
    trackFailures.clear();
    audioStarted = false;
    saveMusicSettings();
    startMusic();
    return;
  }

  if (!audioStarted || (audioA?.paused && audioB?.paused)) {
    trackFailures.clear();
    startMusic();
    return;
  }

  musicEnabled = false;
  saveMusicSettings();
  stopMusic();
}

function advanceTrack() {
  if (!musicEnabled || !AUDIO_TRACKS.length) return;
  const nextIndex = nextAvailableTrack((currentTrackIndex + 1) % AUDIO_TRACKS.length);
  if (nextIndex < 0) {
    setMusicUI(false);
    return;
  }
  playTrack(nextIndex, true);
}

[audioA, audioB].forEach((audio) => {
  if (!audio) return;
  audio.addEventListener("ended", () => {
    if (audio === activeAudio) advanceTrack();
  });
});

musicToggle?.addEventListener("click", toggleMusic);

musicVolume?.addEventListener("input", () => {
  const value = Math.max(0, Math.min(1, Number(musicVolume.value) || 0));
  musicVolumeValue = value;
  if (activeAudio) activeAudio.volume = value;
  saveMusicSettings();
});

/* Nhạc bắt đầu sau tương tác đầu tiên, không làm gián đoạn khi đổi route. */
function armFirstInteractionMusic() {
  const start = (event) => {
    if (firstInteractionDone || introActive) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("#audioControl")) return;
    firstInteractionDone = true;
    if (musicEnabled) startMusic();
    document.removeEventListener("pointerdown", start, true);
    document.removeEventListener("keydown", start, true);
    document.removeEventListener("click", start, true);
  };

  document.addEventListener("pointerdown", start, true);
  document.addEventListener("keydown", start, true);
  document.addEventListener("click", start, true);
}

setMusicUI(false);

/* ============================================================
   14. PARALLAX & HEADER
   ============================================================ */
const siteHeader = $("#siteHeader");
const siteTop = $("#siteTop");
const promoBar = $("#promoBar");
let scrollTicking = false;
let lastScrollY = window.scrollY;
let homeScrollY = 0;
let lastHomeInsetTop = -1;
let promoBaseHeight = readPromoHeight();
/* Trang chủ ở đầu trang tự ẩn header trước khi cho nội dung cuộn: giữ trạng thái ẩn đó
   cho tới khi người dùng cuộn ngược lên (không bật lại chỉ vì vị trí cuộn còn gần 0). */
let homeHeaderHeld = false;

/* Ẩn/hiện header và báo cho trang chủ (trong khung) biết header đang ở trạng thái nào */
function setSiteTopHidden(hidden, fromHome = false) {
  if (!siteTop) return;
  const changed = siteTop.classList.contains("is-hidden") !== hidden;
  if (!fromHome && changed) {
    /* trang cha tự ẩn/hiện (cuộn giữa trang): bỏ độ trượt theo tay, để hiệu ứng trượt thường chạy */
    siteTop.classList.remove("is-scrubbing");
    siteTop.style.setProperty("--hdr-scrub", "0");
  }
  siteTop.classList.toggle("is-hidden", hidden);
  /* thay đổi do chính trang chủ yêu cầu thì không cần báo ngược lại */
  if (!changed || fromHome) return;
  const frame = document.getElementById("homeFrame");
  try {
    frame?.contentWindow?.postMessage({ type: "tocmay:header-state", hidden }, location.origin);
  } catch (error) {
    /* file:// không có origin chung — bỏ qua. */
  }
}

function readPromoHeight() {
  const value = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--promo-h"));
  return Number.isFinite(value) ? value : (promoBar?.offsetHeight || 42);
}

function postHomeInset(force = false) {
  const frame = document.getElementById("homeFrame");
  if (!frame?.contentWindow) return;
  const fullTop = Math.round(promoBaseHeight + (siteHeader?.offsetHeight || 94));
  if (!force && fullTop === lastHomeInsetTop) return;
  lastHomeInsetTop = fullTop;
  try {
    frame.contentWindow.postMessage({ type: "tocmay:home-inset", top: fullTop }, location.origin);
  } catch (error) {
    /* file:// không có origin chung — bỏ qua. */
  }
}

function updateSiteTop(y) {
  const scrollPos = Math.max(0, Number(y) || 0);

  if (siteHeader) {
    siteHeader.classList.toggle("is-scrolled", scrollPos > 14);
  }

  /* Thanh ưu đãi thu dần khi lướt xuống, header mờ và trượt ẩn ngay khi cuộn xuống. */
  if (siteTop && promoBar) {
    const promoProgress = Math.min(1, Math.max(0, scrollPos / 90));
    promoBar.style.height = `${Math.round(promoBaseHeight * (1 - promoProgress))}px`;
    promoBar.style.opacity = String(1 - promoProgress * 0.85);

    const delta = scrollPos - lastScrollY;
    const goingDown = delta > 2;
    const goingUp = delta < -2;
    if (goingUp) homeHeaderHeld = false;
    if (scrollPos > 20 && goingDown) setSiteTopHidden(true);
    else if (goingUp || (scrollPos < 12 && !homeHeaderHeld)) setSiteTopHidden(false);

    if (Math.abs(delta) >= 2 || scrollPos === 0) {
      lastScrollY = scrollPos;
    }
  } else {
    lastScrollY = scrollPos;
  }
}

function syncHeaderOnRoute(route) {
  const activeY = route === "about" ? homeScrollY : window.scrollY;
  lastScrollY = activeY;
  homeHeaderHeld = false;
  if (siteTop) {
    siteTop.classList.remove("is-scrubbing");
    siteTop.style.setProperty("--hdr-scrub", "0");
  }
  updateSiteTop(activeY);
  setSiteTopHidden(false);
  /* luôn báo trang chủ là header đang hiện đủ, kể cả khi lúc rời đi header còn trượt dở */
  try {
    document.getElementById("homeFrame")?.contentWindow?.postMessage({ type: "tocmay:header-state", hidden: false }, location.origin);
  } catch (error) {
    /* bỏ qua */
  }
}

function onScrollFrame() {
  const y = window.scrollY;

  if (currentRoute !== "about") {
    updateSiteTop(y);
  }
  scrollTicking = false;
}

function requestScrollFrame() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(onScrollFrame);
  }
}

window.addEventListener("scroll", requestScrollFrame, { passive: true });
window.addEventListener("resize", () => {
  promoBaseHeight = readPromoHeight();
  postHomeInset();
  if (currentRoute === "about") updateSiteTop(homeScrollY);
  requestScrollFrame();
}, { passive: true });

motionQuery.addEventListener?.("change", () => {
  if (!canAnimate()) stopSmoothScroll();
  else requestScrollFrame();
});

/* ============================================================
   14.1. CUỘN MƯỢT CÓ QUÁN TÍNH — wheel lerp như web tham khảo
   ============================================================ */
const SMOOTH_SCROLL_LERP = 0.1;
let smoothTarget = window.scrollY;
let smoothCurrent = window.scrollY;
let smoothFrame = 0;
let smoothRunning = false;

function smoothScrollMax() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function smoothWheelEnabled() {
  return canAnimate() && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/* Cuộn tức thì, bỏ qua scroll-behavior: smooth của <html>.
   Ưu tiên tuỳ chọn behavior "instant": không phải ghi đè style của <html> mỗi khung hình
   (việc đó buộc trình duyệt tính lại style toàn trang lúc đang cuộn mượt). */
const SCROLL_INSTANT_OK = (() => {
  try {
    window.scrollTo({ top: window.scrollY, behavior: "instant" });
    return true;
  } catch (error) {
    return false;
  }
})();
function scrollInstant(top) {
  if (SCROLL_INSTANT_OK) {
    window.scrollTo({ top, behavior: "instant" });
    return;
  }
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, top);
  html.style.scrollBehavior = previous;
}

function smoothStep() {
  smoothFrame = 0;
  if (!smoothRunning) return;

  const distance = smoothTarget - smoothCurrent;
  if (Math.abs(distance) < 0.5) {
    smoothCurrent = smoothTarget;
    smoothRunning = false;
    scrollInstant(smoothCurrent);
    return;
  }

  smoothCurrent += distance * SMOOTH_SCROLL_LERP;
  scrollInstant(smoothCurrent);
  smoothFrame = requestAnimationFrame(smoothStep);
}

function startSmoothScroll() {
  if (!smoothRunning) smoothRunning = true;
  if (!smoothFrame) smoothFrame = requestAnimationFrame(smoothStep);
}

function stopSmoothScroll() {
  smoothRunning = false;
  if (smoothFrame) {
    cancelAnimationFrame(smoothFrame);
    smoothFrame = 0;
  }
  smoothTarget = smoothCurrent = window.scrollY;
}

function syncSmoothScroll(value = window.scrollY) {
  smoothTarget = smoothCurrent = value;
}

window.addEventListener("wheel", (event) => {
  if (!smoothWheelEnabled() || event.ctrlKey || event.defaultPrevented) return;
  if (document.documentElement.classList.contains("intro-pending")) return;
  if (document.body.classList.contains("dialog-open")) return;

  const target = event.target instanceof Element ? event.target : null;
  if (target?.closest(".chat-panel__messages, .chat-panel, dialog, .product-gallery__strip, .preview__stage")) return;

  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
  const delta = event.deltaY * unit;
  if (!delta || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

  event.preventDefault();
  smoothCurrent = window.scrollY;
  smoothTarget = Math.max(0, Math.min(smoothScrollMax(), (smoothRunning ? smoothTarget : smoothCurrent) + delta));
  startSmoothScroll();
}, { passive: false });

/* Kéo thanh cuộn hoặc dùng bàn phím: đồng bộ lại mốc quán tính. */
window.addEventListener("scroll", () => {
  if (!smoothRunning) syncSmoothScroll(window.scrollY);
}, { passive: true });

window.addEventListener("resize", () => {
  smoothTarget = Math.min(smoothTarget, smoothScrollMax());
  if (!smoothRunning) syncSmoothScroll(window.scrollY);
}, { passive: true });

/* ============================================================
   15. REVEAL KHI CUỘN
   ============================================================ */
function initReveal() {
  const targets = $$(".reveal, .poem");

  if (!("IntersectionObserver" in window)) {
    targets.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px"
  });

  targets.forEach((element) => observer.observe(element));
}

/* ============================================================
   15.4. BỘ SƯU TẬP — ảnh chủ đề lớn (tự chạy khi có từ 2 ảnh)
   ============================================================ */
function initShowcase() {
  const track = $("#showcaseTrack");
  const viewport = track?.closest(".showcase-viewport");
  if (!track || !viewport) return;

  const slides = $$(".showcase-slide", track);
  if (slides.length < 2) return;

  const dots = $$("[data-showcase-dot]");
  const prevButton = $("#showcasePrev");
  const nextButton = $("#showcaseNext");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const AUTOPLAY_MS = 6500;
  let index = 0;
  let direction = 1;
  let timer = null;
  let paused = false;
  let pointerStartX = null;
  let revealed = false;

  const render = () => {
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.classList.toggle("is-active", active && revealed);
      slide.setAttribute("aria-hidden", String(!active));
      slide.tabIndex = active ? 0 : -1;
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
      dot.tabIndex = active ? 0 : -1;
    });
  };

  const goTo = (nextIndex) => {
    const total = slides.length;
    if (nextIndex >= total) {
      direction = -1;
      nextIndex = total - 2;
    } else if (nextIndex < 0) {
      direction = 1;
      nextIndex = 1;
    }
    index = Math.max(0, Math.min(total - 1, nextIndex));
    render();
  };

  const schedule = () => {
    window.clearInterval(timer);
    if (reduced.matches || paused) return;
    timer = window.setInterval(() => goTo(index + direction), AUTOPLAY_MS);
  };

  prevButton?.addEventListener("click", () => {
    goTo(index - 1);
    schedule();
  });
  nextButton?.addEventListener("click", () => {
    goTo(index + 1);
    schedule();
  });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.showcaseDot);
      direction = target >= index ? 1 : -1;
      goTo(target);
      schedule();
    });
  });

  viewport.addEventListener("pointerenter", () => { paused = true; schedule(); });
  viewport.addEventListener("pointerleave", () => { paused = false; schedule(); });
  viewport.addEventListener("focusin", () => { paused = true; schedule(); });
  viewport.addEventListener("focusout", () => { paused = false; schedule(); });

  viewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStartX = event.clientX;
  });
  viewport.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const delta = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(delta) < 45) return;
    goTo(index + (delta < 0 ? 1 : -1));
    schedule();
  });
  viewport.addEventListener("pointercancel", () => { pointerStartX = null; });

  track.closest(".showcase")?.addEventListener("keydown", (event) => {
    if (event.target.closest("a, button")) return;
    if (event.key === "ArrowLeft") { goTo(index - 1); schedule(); }
    if (event.key === "ArrowRight") { goTo(index + 1); schedule(); }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearInterval(timer);
    } else {
      schedule();
    }
  });

  /* Bật hiệu ứng chữ vào: chờ một nhịp để trạng thái ẩn ban đầu được vẽ trước */
  track.closest(".showcase")?.classList.add("is-armed");
  render();
  window.setTimeout(() => {
    revealed = true;
    render();
  }, 80);
  schedule();
}

/* ============================================================
   15.45. CHỌN THEO NHU CẦU — mỗi nhu cầu lần lượt xuất hiện
   ============================================================ */
function initNeedsRotation() {
  const stage = $("#needsStage");
  if (!stage) return;

  const images = $$("[data-need-image]", stage);
  const copies = $$("[data-need-copy]", stage);
  const tabs = $$("[data-need-tab]", stage);
  const badge = $("#needsBadge");
  if (images.length < 2) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const DURATION = 6500;
  let index = 0;
  let timer = null;
  let paused = false;

  const activate = (next) => {
    index = ((next % images.length) + images.length) % images.length;

    images.forEach((image, i) => image.classList.toggle("is-active", i === index));

    copies.forEach((copy, i) => {
      const active = i === index;
      copy.classList.toggle("is-active", active);
      copy.setAttribute("aria-hidden", String(!active));
      copy.tabIndex = active ? 0 : -1;
    });

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    if (badge) badge.textContent = String(index + 1).padStart(2, "0");
  };

  const schedule = () => {
    window.clearInterval(timer);
    /* Vòng đếm giờ quanh nút số: tắt rồi bật lại để chạy lại từ đầu cùng nhịp với timer */
    stage.classList.remove("is-timing");
    if (reduced.matches || paused || document.hidden) return;
    void stage.offsetWidth;
    stage.classList.add("is-timing");
    timer = window.setInterval(() => activate(index + 1), DURATION);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      activate(i);
      schedule();
    });
  });

  stage.addEventListener("pointerenter", () => { paused = true; schedule(); });
  stage.addEventListener("pointerleave", () => { paused = false; schedule(); });
  stage.addEventListener("focusin", () => { paused = true; schedule(); });
  stage.addEventListener("focusout", () => { paused = false; schedule(); });

  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      activate(index + 1);
      schedule();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      activate(index - 1);
      schedule();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearInterval(timer);
      stage.classList.remove("is-timing");
    } else {
      schedule();
    }
  });

  activate(0);
  schedule();
}

/* ============================================================
   15.5. MÀN MỞ ĐẦU
   ============================================================ */
const INTRO_STORAGE_KEY = "tocmay.intro.seen";
let introReadyTimer = null;

function setIntroPageInert(isInert) {
  ["#main", "#siteTop", "#siteHeader", ".site-footer", "#audioControl", "#chatWidget", ".skip-link", "#productDialog"].forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) element.inert = isInert;
  });
}

function setupIntroVideo(scene) {
  const video = $("#introVideo");
  if (!video || !INTRO_MEDIA.enabled || !INTRO_MEDIA.video) return;

  video.hidden = false;
  video.poster = INTRO_MEDIA.poster || "";
  video.src = INTRO_MEDIA.video;

  const showVideo = () => {
    video.classList.add("is-ready");
    scene.classList.add("has-video");
  };
  const fallbackToSvg = () => {
    video.classList.remove("is-ready");
    video.hidden = true;
  };

  video.addEventListener("canplay", showVideo, { once: true });
  video.addEventListener("error", fallbackToSvg, { once: true });

  const playPromise = video.play();
  if (playPromise?.catch) playPromise.catch(fallbackToSvg);
}

function initIntroScene() {
  const scene = $("#introScene");
  if (!scene) return;

  if (!introActive) {
    scene.hidden = true;
    scene.setAttribute("aria-hidden", "true");
    document.documentElement.classList.add("intro-seen");
    return;
  }

  scene.hidden = false;
  scene.removeAttribute("aria-hidden");
  document.documentElement.classList.add("intro-pending");
  setIntroPageInert(true);

  const enterButton = $("#introEnter");
  const skipButton = $("#introSkip");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealEnter = () => {
    if (!introActive || !enterButton) return;
    enterButton.disabled = false;
    enterButton.classList.add("is-ready");
  };

  if (reduced) {
    revealEnter();
  } else {
    introReadyTimer = window.setTimeout(revealEnter, 5200);
  }

  enterButton?.addEventListener("click", () => dismissIntro(true));
  skipButton?.addEventListener("click", () => dismissIntro(false));
  scene.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dismissIntro(false);
  });

  setupIntroVideo(scene);

  window.setTimeout(() => scene.focus({ preventScroll: true }), 80);
}

function dismissIntro(startMusicAfter) {
  if (!introActive) return;
  introActive = false;

  if (introReadyTimer) {
    window.clearTimeout(introReadyTimer);
    introReadyTimer = null;
  }

  const scene = $("#introScene");
  const video = $("#introVideo");
  if (video) video.pause();

  if (scene) {
    scene.classList.add("is-leaving");
    scene.setAttribute("aria-hidden", "true");
  }

  document.documentElement.classList.remove("intro-pending");
  document.documentElement.classList.add("intro-dismissed");
  setIntroPageInert(false);

  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch (error) {
    /* Không lưu được sessionStorage: intro có thể hiện lại ở lần tải sau. */
  }

  if (startMusicAfter) startMusic();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hideDelay = reduced ? 30 : 900;

  window.setTimeout(() => {
    if (scene) {
      scene.hidden = true;
      scene.classList.remove("is-leaving");
      scene.setAttribute("aria-hidden", "true");
    }
    document.documentElement.classList.add("intro-seen");
  }, hideDelay);
}

/* ============================================================
   16. GẮN SỰ KIỆN & KHỞI TẠO
   ============================================================ */
/* Chat tư vấn nhanh chạy trực tiếp trên trang, không cần dịch vụ backend. */
function chatBotReply(message) {
  const text = String(message || "")
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

  if (/tre em|be may|song nho|cho be|con toi|con em/.test(text)) {
    return "Hiện tại Tóc Mây chưa bán các mẫu tóc cho trẻ em. Bạn có thể xem các mẫu người lớn trong Menu tóc, hoặc mở mục Mây đồng hành để liên hệ với tụi mình.";
  }
  if (/mau toc|doi mau|mau sac|mau nao/.test(text)) {
    return "Mở một bộ tóc trong Menu tóc rồi bấm các nút ở mục Màu có sẵn. Ảnh chính và ảnh phụ sẽ đổi theo màu nếu bộ ảnh màu đó đã có.";
  }
  if (/giao hang|ship|van chuyen|nhan hang/.test(text)) {
    return "Tụi mình giao toàn quốc. Bộ có sẵn thường được gửi trong 2–4 ngày làm việc; bộ thiết kế riêng cần thêm thời gian chỉnh kiểu và màu, tụi mình sẽ báo khi xác nhận.";
  }
  if (/doi tra|hoan tien|doi hang/.test(text)) {
    return "Bộ có sẵn được đổi trong 3 ngày nếu chưa sử dụng và còn nguyên bao bì. Bộ thiết kế riêng không áp dụng đổi trả, nhưng tụi mình hỗ trợ nếu cần chỉnh độ vừa.";
  }
  if (/vong dau|kich thuoc|size|do dau|do vong/.test(text)) {
    return "Để chọn độ ôm vừa, bạn có thể gửi số đo vòng đầu khi đặt hoặc liên hệ với tụi mình để chỉnh độ ôm phù hợp.";
  }
  if (/gia|bao nhieu|chi phi|phi ship/.test(text)) {
    return "Giá tạm tính hiển thị trên từng bộ tóc trong Menu tóc. Phí giao hàng chưa gồm trong giá; tụi mình sẽ xác nhận chi phí trước khi gửi.";
  }
  if (/lien he|dien thoai|email|nguoi that|tu van vien/.test(text)) {
    return "Bạn có thể mở mục Mây đồng hành để xem số điện thoại, email và các kênh liên hệ của tụi mình.";
  }
  return "Mình có thể giúp bạn tìm hiểu kiểu tóc, màu tóc, giao hàng hoặc đổi trả. Chọn một gợi ý bên dưới, hoặc mở mục Mây đồng hành để liên hệ với tụi mình.";
}

function initChatWidget() {
  const widget = $("#chatWidget");
  const panel = $("#chatPanel");
  const toggle = $("#chatToggle");
  const close = $("#chatClose");
  const clearBtn = $("#chatClear");
  const statusEl = $("#chatStatusText");
  const messages = $("#chatMessages");
  const quickWrap = $("#chatQuickActions");
  const form = $("#chatForm");
  const input = $("#chatInput");
  const sendBtn = $("#chatSend") || form?.querySelector(".chat-panel__send");
  if (!widget || !panel || !toggle || !messages || !form || !input) return;

  const STORAGE_KEY = "tocmay.chat.history.v1";
  const WELCOME_TEXT = "Chào bạn, mình là trợ lý Tóc Mây. Bạn muốn hỏi về kiểu tóc, màu tóc hay giao hàng?";
  const MAX_HISTORY = 10;

  let history = [];
  let isBusy = false;
  let aiStatus = { checked: false, running: false, loaded: false };

  const formatChatPrice = (amount) => {
    const num = Number(amount || 0);
    return `${new Intl.NumberFormat("vi-VN").format(num)}đ`;
  };

  const scrollBottom = () => {
    messages.scrollTop = messages.scrollHeight;
  };

  const saveHistory = () => {
    try {
      const trimmed = history.slice(-MAX_HISTORY);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {}
  };

  const loadHistory = () => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-MAX_HISTORY);
    } catch {
      return [];
    }
  };

  const setBusy = (busy) => {
    isBusy = busy;
    input.disabled = busy;
    if (sendBtn) sendBtn.disabled = busy;
    quickWrap?.querySelectorAll(".chat-quick").forEach((btn) => {
      btn.disabled = busy;
    });
  };

  const appendEnrichments = (bubble, productIds, actions, note) => {
    if (Array.isArray(productIds) && productIds.length && typeof PRODUCTS !== "undefined") {
      const cardsWrap = document.createElement("div");
      cardsWrap.className = "chat-cards";
      let added = 0;
      productIds.forEach((pid) => {
        const prod = PRODUCTS.find((p) => p.id === pid);
        if (!prod) return;
        const card = document.createElement("div");
        card.className = "chat-card";

        const img = document.createElement("img");
        img.className = "chat-card__img";
        img.src = prod.image || "";
        img.alt = prod.name || "";
        img.loading = "lazy";

        const info = document.createElement("div");
        info.className = "chat-card__info";
        const nameEl = document.createElement("span");
        nameEl.className = "chat-card__name";
        nameEl.textContent = prod.name || "";
        const priceEl = document.createElement("span");
        priceEl.className = "chat-card__price";
        priceEl.textContent = formatChatPrice(prod.price);
        info.appendChild(nameEl);
        info.appendChild(priceEl);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chat-card__btn";
        btn.textContent = "Xem";
        btn.addEventListener("click", () => {
          if (typeof openProductDialog === "function") {
            openProductDialog(prod.id);
          }
        });

        card.appendChild(img);
        card.appendChild(info);
        card.appendChild(btn);
        cardsWrap.appendChild(card);
        added++;
      });
      if (added > 0) bubble.appendChild(cardsWrap);
    }

    if (Array.isArray(actions) && actions.length) {
      const actWrap = document.createElement("div");
      actWrap.className = "chat-actions";
      actions.forEach((act) => {
        if (!act || !act.label || !act.route) return;
        const link = document.createElement("a");
        link.className = "chat-action-btn";
        link.href = act.route;
        link.textContent = act.label;
        actWrap.appendChild(link);
      });
      if (actWrap.children.length) bubble.appendChild(actWrap);
    }

    if (note) {
      const noteEl = document.createElement("div");
      noteEl.className = "chat-message__note";
      noteEl.textContent = note;
      bubble.appendChild(noteEl);
    }
  };

  const addMessage = (text, role, opts = {}) => {
    const bubble = document.createElement("div");
    bubble.className = `chat-message${role === "user" ? " chat-message--user" : ""}`;
    const textEl = document.createElement("div");
    textEl.className = "chat-message__text";
    textEl.textContent = text;
    bubble.appendChild(textEl);
    if (role !== "user") {
      appendEnrichments(bubble, opts.productIds, opts.actions, opts.note);
    }
    messages.appendChild(bubble);
    scrollBottom();
    return { bubble, textEl };
  };

  const addTypingIndicator = (label) => {
    const bubble = document.createElement("div");
    bubble.className = "chat-message chat-message--typing";
    const dots = document.createElement("span");
    dots.className = "chat-typing-dots";
    dots.setAttribute("aria-hidden", "true");
    dots.appendChild(document.createElement("span"));
    dots.appendChild(document.createElement("span"));
    dots.appendChild(document.createElement("span"));
    const txt = document.createElement("span");
    txt.textContent = label || "Đang soạn câu trả lời…";
    bubble.appendChild(dots);
    bubble.appendChild(txt);
    messages.appendChild(bubble);
    scrollBottom();
    return { bubble, labelEl: txt };
  };

  const renderAllMessages = () => {
    messages.textContent = "";
    addMessage(WELCOME_TEXT, "bot");
    history.forEach((item) => {
      addMessage(item.content, item.role === "user" ? "user" : "bot", {
        productIds: item.productIds,
        actions: item.actions,
        note: item.note
      });
    });
  };

  const checkAiStatus = async () => {
    if (window.location.protocol === "file:") {
      aiStatus = { checked: true, running: false, loaded: false };
      if (statusEl) statusEl.textContent = "Chế độ trả lời nhanh (mở qua server để dùng AI)";
      return;
    }
    try {
      const resp = await fetch("/api/chat/status", { cache: "no-store" });
      if (!resp.ok) throw new Error("status");
      const data = await resp.json();
      aiStatus = {
        checked: true,
        running: Boolean(data.ollamaRunning && data.modelInstalled),
        loaded: Boolean(data.modelLoaded)
      };
      if (statusEl) {
        if (aiStatus.running) {
          statusEl.textContent = aiStatus.loaded
            ? "Trợ lý AI sẵn sàng · Hỏi về kiểu tóc, giá, giao hàng"
            : "Trợ lý AI sẵn sàng (câu đầu sẽ khởi động model vài giây)";
        } else {
          statusEl.textContent = "Chế độ trả lời nhanh (AI local chưa bật)";
        }
      }
    } catch {
      aiStatus = { checked: true, running: false, loaded: false };
      if (statusEl) statusEl.textContent = "Chế độ trả lời nhanh (AI local chưa bật)";
    }
  };

  const replyWithFallback = (userText, reasonNote) => {
    const reply = chatBotReply(userText);
    const note = reasonNote || "Đang dùng chế độ trả lời nhanh (AI local chưa bật).";
    addMessage(reply, "bot", { note });
    history.push({ role: "assistant", content: reply, note });
    saveHistory();
  };

  const sendMessage = async (value) => {
    const text = String(value || "").trim();
    if (!text || isBusy) return;

    addMessage(text, "user");
    input.value = "";
    history.push({ role: "user", content: text });
    if (history.length > MAX_HISTORY) history = history.slice(-MAX_HISTORY);
    saveHistory();

    if (window.location.protocol === "file:") {
      window.setTimeout(() => replyWithFallback(text), canAnimate() ? 220 : 0);
      return;
    }

    setBusy(true);
    const waitLabel = (aiStatus.running && !aiStatus.loaded)
      ? "Đang khởi động model AI, bạn đợi chút nhé…"
      : "Đang soạn câu trả lời…";
    const typing = addTypingIndicator(waitLabel);

    const payloadMessages = history.slice(-MAX_HISTORY).map((m) => ({
      role: m.role,
      content: m.content
    }));

    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: payloadMessages,
          page: window.location.hash || "#/ve-tui-minh",
          stream: true
        })
      });

      if (resp.status === 429) {
        let msg = "Bạn gửi tin nhắn hơi nhanh, vui lòng đợi một lát rồi thử lại nhé.";
        try {
          const errData = await resp.json();
          if (errData?.error) msg = errData.error;
        } catch {}
        typing.bubble.remove();
        addMessage(msg, "bot");
        history.push({ role: "assistant", content: msg });
        saveHistory();
        return;
      }

      if (!resp.ok) {
        typing.bubble.remove();
        aiStatus.running = false;
        aiStatus.loaded = false;
        if (statusEl) statusEl.textContent = "Chế độ trả lời nhanh (AI local chưa bật)";
        replyWithFallback(text);
        return;
      }

      const contentType = resp.headers.get("content-type") || "";
      if (contentType.includes("application/x-ndjson") && resp.body) {
        const reader = resp.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";
        let streamedText = "";
        let botMsg = null;
        let finalProductIds = [];
        let finalActions = [];

        while (true) {
          const { value: chunk, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(chunk, { stream: true });
          let nlIdx;
          while ((nlIdx = buffer.indexOf("\n")) >= 0) {
            const line = buffer.slice(0, nlIdx).trim();
            buffer = buffer.slice(nlIdx + 1);
            if (!line) continue;
            let ev = null;
            try { ev = JSON.parse(line); } catch { continue; }
            if (ev.type === "token" && typeof ev.text === "string") {
              if (!botMsg) {
                typing.bubble.remove();
                botMsg = addMessage("", "bot");
              }
              streamedText += ev.text;
              botMsg.textEl.textContent = streamedText;
              scrollBottom();
            } else if (ev.type === "done") {
              if (typeof ev.reply === "string" && ev.reply.trim()) {
                streamedText = ev.reply.trim();
              }
              finalProductIds = Array.isArray(ev.productIds) ? ev.productIds : [];
              finalActions = Array.isArray(ev.actions) ? ev.actions : [];
            }
          }
        }

        if (!botMsg) {
          typing.bubble.remove();
          if (streamedText.trim()) {
            botMsg = addMessage(streamedText.trim(), "bot");
          } else {
            replyWithFallback(text);
            return;
          }
        } else {
          botMsg.textEl.textContent = streamedText.trim();
        }

        appendEnrichments(botMsg.bubble, finalProductIds, finalActions, "");
        scrollBottom();
        aiStatus.running = true;
        aiStatus.loaded = true;
        if (statusEl) statusEl.textContent = "Trợ lý AI sẵn sàng · Hỏi về kiểu tóc, giá, giao hàng";
        history.push({
          role: "assistant",
          content: streamedText.trim(),
          productIds: finalProductIds,
          actions: finalActions
        });
        saveHistory();
      } else {
        const data = await resp.json();
        typing.bubble.remove();
        if (data?.ok && data.reply) {
          aiStatus.running = true;
          aiStatus.loaded = true;
          addMessage(data.reply, "bot", {
            productIds: data.productIds,
            actions: data.actions
          });
          history.push({
            role: "assistant",
            content: data.reply,
            productIds: data.productIds || [],
            actions: data.actions || []
          });
          saveHistory();
        } else {
          replyWithFallback(text);
        }
      }
    } catch {
      typing.bubble.remove();
      aiStatus.running = false;
      aiStatus.loaded = false;
      replyWithFallback(text);
    } finally {
      setBusy(false);
      if (!panel.hidden) {
        window.setTimeout(() => input.focus({ preventScroll: true }), 40);
      }
    }
  };

  history = loadHistory();
  renderAllMessages();

  /* Tùy chỉnh kích cỡ khung chat: kéo góc trên-trái hoặc bấm nút phóng to/thu nhỏ */
  const SIZE_KEY = "tocmay.chat.size.v1";
  const expandBtn = $("#chatExpand");
  const resizer = $("#chatResizer");
  const EXPAND_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  const SHRINK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/></svg>';

  const getBounds = () => ({
    minW: 300,
    maxW: Math.max(320, Math.min(760, window.innerWidth - 28)),
    minH: 360,
    maxH: Math.max(380, Math.min(820, window.innerHeight - 104))
  });

  const applyPanelSize = (w, h, persist = false) => {
    const b = getBounds();
    const cw = Math.round(Math.max(b.minW, Math.min(b.maxW, w)));
    const ch = Math.round(Math.max(b.minH, Math.min(b.maxH, h)));
    panel.style.width = `${cw}px`;
    panel.style.height = `${ch}px`;
    const isWide = cw >= 450;
    panel.classList.toggle("is-wide", isWide);
    if (expandBtn) {
      expandBtn.innerHTML = isWide ? SHRINK_SVG : EXPAND_SVG;
      const lbl = isWide ? "Thu nhỏ khung chat" : "Phóng to khung chat";
      expandBtn.title = lbl;
      expandBtn.setAttribute("aria-label", lbl);
    }
    if (persist) {
      try { localStorage.setItem(SIZE_KEY, JSON.stringify({ w: cw, h: ch })); } catch {}
    }
  };

  const restorePanelSize = () => {
    if (window.innerWidth <= 540) return;
    try {
      const saved = JSON.parse(localStorage.getItem(SIZE_KEY) || "null");
      if (saved && Number.isFinite(saved.w) && Number.isFinite(saved.h)) {
        applyPanelSize(saved.w, saved.h, false);
      }
    } catch {}
  };
  restorePanelSize();

  expandBtn?.addEventListener("click", () => {
    const isCurrentlyWide = panel.classList.contains("is-wide");
    if (isCurrentlyWide) {
      applyPanelSize(370, 540, true);
    } else {
      applyPanelSize(560, 680, true);
    }
    scrollBottom();
  });

  if (resizer) {
    let dragState = null;
    resizer.addEventListener("pointerdown", (event) => {
      if (window.innerWidth <= 540) return;
      event.preventDefault();
      const rect = panel.getBoundingClientRect();
      dragState = {
        id: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        startW: rect.width,
        startH: rect.height
      };
      panel.classList.add("is-resizing");
      resizer.setPointerCapture(event.pointerId);
    });
    resizer.addEventListener("pointermove", (event) => {
      if (!dragState || event.pointerId !== dragState.id) return;
      const nextW = dragState.startW + (dragState.startX - event.clientX);
      const nextH = dragState.startH + (dragState.startY - event.clientY);
      applyPanelSize(nextW, nextH, false);
    });
    const endDrag = (event) => {
      if (!dragState || event.pointerId !== dragState.id) return;
      const rect = panel.getBoundingClientRect();
      applyPanelSize(rect.width, rect.height, true);
      panel.classList.remove("is-resizing");
      try { resizer.releasePointerCapture(event.pointerId); } catch {}
      dragState = null;
    };
    resizer.addEventListener("pointerup", endDrag);
    resizer.addEventListener("pointercancel", endDrag);
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth <= 540) {
      panel.style.width = "";
      panel.style.height = "";
      panel.classList.remove("is-wide");
      return;
    }
    if (panel.style.width && panel.style.height) {
      applyPanelSize(parseFloat(panel.style.width), parseFloat(panel.style.height), false);
    }
  });

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Đóng khung chat" : "Mở khung chat tư vấn");
    if (open) {
      restorePanelSize();
      scrollBottom();
      if (!aiStatus.checked) checkAiStatus();
      window.setTimeout(() => input.focus({ preventScroll: true }), 80);
    }
  };

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  close?.addEventListener("click", () => setOpen(false));
  clearBtn?.addEventListener("click", () => {
    if (isBusy) return;
    history = [];
    try { sessionStorage.removeItem(STORAGE_KEY); } catch {}
    renderAllMessages();
    input.focus({ preventScroll: true });
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
  });
  quickWrap?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-chat-question]");
    if (button && !isBusy) sendMessage(button.dataset.chatQuestion);
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setOpen(false);
      toggle.focus({ preventScroll: true });
    }
  });
}

function initEvents() {
  /* Nút bắt đầu */
  $$(".js-start").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openDesigner();
    });
  });

  /* Chọn giới tính */
  $$(".gender-card[data-gender]").forEach((button) => {
    button.addEventListener("click", () => selectGender(button.dataset.gender));
  });

  /* Chọn chiều dài (render động nên dùng delegation) */
  $("#lengthOptions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-length]");
    if (button) selectLength(button.dataset.length);
  });

  /* Chọn kiểu tóc */
  $("#textureOptions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-texture]");
    if (button) selectTexture(button.dataset.texture);
  });

  /* Chọn màu */
  $("#colorOptions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-color]");
    if (button) selectColor(button.dataset.color);
  });

  /* Chọn / bỏ phụ kiện */
  $("#accessoryOptions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-accessory]");
    if (button) toggleAccessory(button.dataset.accessory);
  });

  $("#skipAccessories")?.addEventListener("click", skipAccessories);

  /* Chọn kích thước đầu */
  $("#sizeOptions")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-size]");
    if (button) selectSize(button.dataset.size);
  });

  $("#headCircumference")?.addEventListener("input", (event) => {
    setHeadCircumference(event.target.value);
  });

  /* Chuyển nhanh qua các bước đã đi */
  $("#progressDots")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-progress-step]");
    if (!button) return;
    const target = Number(button.dataset.progressStep);
    if (!Number.isFinite(target) || target > (state.maxStepReached || 1)) return;
    goToStep(target, target < state.step ? -1 : 1);
  });

  /* Bấm tag trong khung xem trước để sửa bước tương ứng */
  $("#previewTags")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-edit-step]");
    if (!button) return;
    const target = Number(button.dataset.editStep);
    goToStep(target, target < state.step ? -1 : 1);
  });

  /* Bắt đầu lại */
  $("#designerReset")?.addEventListener("click", () => {
    resetDesigner();
    navigateTo("design");
  });

  /* Tải ảnh / chép mô tả thiết kế */
  $("#downloadDesignBtn")?.addEventListener("click", downloadDesignImage);
  $("#copyDesignBtn")?.addEventListener("click", copyDesignSummary);

  /* Màn xác nhận */
  $("#copyOrderBtn")?.addEventListener("click", copyOrderCode);
  $("#printOrderBtn")?.addEventListener("click", printOrder);
  $("#confirmTryOn")?.addEventListener("click", (event) => {
    event.preventDefault();
    openTryOnWithDesign();
  });

  /* Đi tới / lùi */
  $("#stepViewport")?.addEventListener("click", (event) => {
    if (event.target.closest(".js-next")) {
      handleNext();
      return;
    }
    if (event.target.closest(".js-back")) {
      handleBack();
      return;
    }

    const editButton = event.target.closest("[data-edit-step]");
    if (editButton) {
      const target = Number(editButton.dataset.editStep);
      goToStep(target, target < state.step ? -1 : 1);
    }
  });

  /* Nút thiết kế lại */
  $("#restartBtn")?.addEventListener("click", resetDesigner);

  /* Chọn hình thức thanh toán */
  $$("input[name='paymentMode']").forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) updatePaymentMode(input.value);
    });
  });

  /* Đồng bộ thông tin liên hệ giữa hai form */
  $$("[data-contact]").forEach((field) => {
    field.addEventListener("input", () => {
      state.contact[field.dataset.contact] = field.value;
      syncContactFields(field);
      clearFieldError(field.dataset.contact);
    });
  });

  /* Enter trong form cũng kích hoạt đơn hàng thay vì reload */
  ["paymentForm"].forEach((id) => {
    const form = document.getElementById(id);
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      submitOrder();
    });
  });

  /* Menu tóc: bộ lọc + mở chi tiết sản phẩm */
  $$(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => setProductFilter(button.dataset.filter));
  });

  ["productGrid", "featuredProductGrid"].forEach((gridId) => {
    document.getElementById(gridId)?.addEventListener("click", (event) => {
      const swatch = event.target.closest("[data-product-swatch]");
      if (swatch) {
        event.preventDefault();
        event.stopPropagation();
        updateProductCardColor(swatch);
        return;
      }

      const card = event.target.closest("[data-product-id]");
      if (card) openProductDialog(card.dataset.productId, card.closest(".product-card"));
    });
  });

  /* Màu trong hộp thoại chi tiết */
  $("#dialogColors")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-detail-color]");
    if (!button) return;
    const selectedImage = galleryIndex;
    currentProductColor = button.dataset.detailColor;
    updateDialogSelection();
    if (currentProduct) renderProductGallery(currentProduct, selectedImage);
  });

  /* Bộ ảnh sản phẩm: chọn ảnh, nút trước/sau, phím mũi tên */
  $("#dialogThumbs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-gallery-index]");
    if (button) selectGalleryImage(Number(button.dataset.galleryIndex));
  });
  $("#galleryPrev")?.addEventListener("click", () => shiftGallery(-1));
  $("#galleryNext")?.addEventListener("click", () => shiftGallery(1));
  $("#productDialog")?.addEventListener("keydown", (event) => {
    if (event.target.matches("input, textarea, select")) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      shiftGallery(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      shiftGallery(1);
    }
  });

  $("#dialogClose")?.addEventListener("click", closeProductDialog);

  $("#productDialog")?.addEventListener("click", (event) => {
    if (event.target === $("#productDialog")) closeProductDialog();
  });

  /* Phím Esc: đóng có hiệu ứng thay vì tắt phụt */
  $("#productDialog")?.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeProductDialog();
  });

  $("#productDialog")?.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
  });

  /* Đặt mua: thêm vào giỏ hàng rồi mở cửa sổ giỏ hàng */
  $("#dialogBuy")?.addEventListener("click", () => {
    if (!currentProduct) return;
    addToCart(currentProduct, currentProductColor);
    openCart();
  });
  $("#dialogCustomize")?.addEventListener("click", () => {
    if (currentProduct) customizeProduct(currentProduct, currentProductColor);
  });

  /* Điều hướng hash: route #/... và anchor trong trang */
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link")) return;

    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    if (link.dataset.menuFilter) {
      event.preventDefault();
      /* Banner / nhu cầu nằm ngay trong Menu tóc: lọc rồi cuộn xuống danh mục */
      if (link.closest("#route-menu")) {
        setProductFilter(link.dataset.menuFilter);
        const products = $("#menuProducts");
        if (products) {
          /* Lưới đang co/giãn theo bộ lọc nên cuộn bằng bộ cuộn quán tính của trang
             (scrollIntoView "smooth" bị trình duyệt ngắt khi bố cục đổi giữa chừng). */
          const margin = parseFloat(getComputedStyle(products).scrollMarginTop) || 0;
          const top = Math.max(0, products.getBoundingClientRect().top + window.scrollY - margin);
          if (canAnimate()) {
            smoothCurrent = window.scrollY;
            smoothTarget = Math.min(top, smoothScrollMax());
            startSmoothScroll();
          } else {
            stopSmoothScroll();
            scrollInstant(top);
            syncSmoothScroll(top);
          }
        }
        return;
      }
      navigateTo("menu");
      setProductFilter(link.dataset.menuFilter);
      return;
    }

    if (href.startsWith(POLICY_PREFIX)) {
      event.preventDefault();
      try {
        history.pushState(null, "", href);
      } catch (error) {
        location.hash = href;
      }
      if (currentRoute !== "policy") applyRoute("policy");
      scrollToPolicySection(policySectionFromHash(href));
      return;
    }

    if (href.startsWith("#/")) {
      event.preventDefault();
      navigateTo(routeFromHash(href));
      return;
    }

    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (target) {
      event.preventDefault();
      stopSmoothScroll();
      target.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "start" });
      try {
        history.pushState(null, "", href);
      } catch (error) {
        /* file:// có thể chặn pushState — bỏ qua, không làm gián đoạn cuộn. */
      }
    }
  });

  const syncRouteFromHash = () => {
    const route = routeFromHashLoose();
    if (!route) return;
    if (route !== currentRoute || route !== "policy") applyRoute(route);
    if (route === "policy") scrollToPolicySection(policySectionFromHash());
  };
  window.addEventListener("popstate", syncRouteFromHash);
  window.addEventListener("hashchange", syncRouteFromHash);

  window.addEventListener("resize", () => updateNavIndicator(currentRoute));
  window.addEventListener("load", () => updateNavIndicator(currentRoute));

  /* Menu trên điện thoại cuộn ngang: làm mờ mép nào còn mục bị khuất, để người dùng biết còn mục để vuốt tới */
  const mainNavEl = document.getElementById("mainNav");
  if (mainNavEl) {
    const syncNavEdges = () => {
      const max = mainNavEl.scrollWidth - mainNavEl.clientWidth;
      mainNavEl.classList.toggle("has-more-left", max > 2 && mainNavEl.scrollLeft > 2);
      mainNavEl.classList.toggle("has-more-right", max > 2 && mainNavEl.scrollLeft < max - 2);
    };
    mainNavEl.addEventListener("scroll", syncNavEdges, { passive: true });
    /* Đang ở trang chủ mà bấm lại "Trang chủ" hoặc logo: đưa trang chủ về đầu, thay vì không có gì xảy ra */
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href="#/ve-tui-minh"]');
      if (!link || currentRoute !== "about") return;
      const frame = document.getElementById("homeFrame");
      try {
        frame?.contentWindow?.postMessage({ type: "tocmay:home-top" }, location.origin);
      } catch (error) {
        /* file:// không có origin chung — bỏ qua. */
      }
    });
    window.addEventListener("resize", syncNavEdges, { passive: true });
    window.addEventListener("load", syncNavEdges);
    syncNavEdges();
  }
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => updateNavIndicator(currentRoute)).catch(() => {});
  }

  /* Nếu người dùng thay đổi kích thước / reduced motion */
  motionQuery.addEventListener?.("change", () => {
    if (!canAnimate()) {
      const view = $(".step.is-active");
      if (view) {
        view.classList.remove("is-leaving-left", "is-leaving-right", "is-entering-right", "is-entering-left");
      }
    }
  });
}

/* ============================================================
   PHÒNG THỬ TÓC AI — HUGGING FACE SPACES (CÁCH A: TỰ ĐỘNG DỰ PHÒNG)
   ============================================================ */
const TRYON_PRODUCT_PROMPTS = {
  "wig-01": "long hair falling over both shoulders to mid-chest, soft natural mermaid S-waves from ear level down, airy see-through wispy bangs grazing the eyebrows, longer face-framing strands at the cheeks, natural hair only with no clips or accessories",
  "wig-02": "very long straight hair falling over both shoulders and down past the chest, soft face-framing layers from the cheekbones down with wispy tapered ends, airy see-through wispy bangs skimming the eyebrows",
  "wig-03": "extra-long hair falling over both shoulders past the chest toward the waist, loose big soft S-waves, center parting with no bangs, curtain-like waves framing the cheekbones and draping evenly over both shoulders",
  "wig-04": "collarbone-length layered bob, center parting with no bangs, curtain face-framing layers along the cheekbones and jawline, soft natural body, wispy ends curving gently around the neck with slightly flicked-out tips",
  "wig-05": "long straight hair falling past the shoulders to the chest, smooth straight texture with no waves or curls, thin airy see-through wispy bangs across the forehead, slim face-framing strands at the cheeks, the rest hanging naturally over the shoulders and down the back",
  "wig-07": "chin-to-neck-length bob ending at the jawline, ends flipping outward at the jaw and nape, soft natural body around the cheeks, airy see-through full bangs across the forehead, light side locks framing the cheeks",
  "wig-08": "short men's two-block layered haircut, soft textured layers on top brushed lightly forward from a slight off-center part, thin see-through fringe skimming the eyebrows, short neatly tapered sides above the ears",
  "wig-09": "short men's curly perm, defined medium-tight S-curls with natural body on top, soft curly fringe on the upper forehead above the eyebrows, short tapered sides and nape",
  "wig-10": "short men's 6:4 side-parted wavy haircut swept back and up off an open forehead with no bangs, soft S-waves flowing back over the temples, short neatly tapered sides around the ears and nape"
};

const TRYON_COLOR_PROMPTS = {
  black: "deep natural jet black",
  brownDark: "rich dark espresso chocolate brown",
  chestnut: "medium natural chestnut brown, not red or orange",
  honey: "bright warm golden honey-blonde light brown",
  silver: "cool smoky silver-ash grey",
  wine: "vivid deep burgundy wine-red",
  roseAsh: "soft muted dusty rose-ash pink",
  plumBrown: "distinct muted dusty plum-violet brown with cool mauve undertones"
};

const TRYON_VARIATION_HINTS = [
  "",
  "Style the parting and face-framing strands slightly differently for a fresh natural look.",
  "Let a few natural stray hairs fall around the hairline and outer silhouette.",
  "Let the hair fall naturally over the shoulders, lit exactly like the rest of the photo."
];

const tryonState = {
  gender: "female",
  productId: null,
  colorId: null,
  userImageDataUrl: null,
  userImageWidth: 768,
  userImageHeight: 768,
  userImageInfo: "",
  isGenerating: false,
  variation: 0,
  lastResult: null,
  lastRun: null,
  rawAiImageUrl: null,
  faceLockedImageUrl: null,
  faceLockEnabled: true,
  faceLockApplied: false,
  timerInterval: null,
  stepInterval: null
};

let tryonFaceLandmarkerPromise = null;

async function getTryOnFaceLandmarker() {
  if (!tryonFaceLandmarkerPromise) {
    tryonFaceLandmarkerPromise = (async () => {
      const visionMod = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10/vision_bundle.mjs");
      const fileset = await visionMod.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10/wasm"
      );
      const modelUrl = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
      try {
        return await visionMod.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "GPU" },
          runningMode: "IMAGE",
          numFaces: 1
        });
      } catch (gpuErr) {
        return await visionMod.FaceLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "CPU" },
          runningMode: "IMAGE",
          numFaces: 1
        });
      }
    })();
  }
  return tryonFaceLandmarkerPromise;
}

function loadHtmlImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không tải được ảnh để xử lý khóa khuôn mặt."));
    img.src = src;
  });
}

function solveSimilarityTransform(srcPts, dstPts) {
  const n = srcPts.length;
  let sx = 0, sy = 0, dx = 0, dy = 0;
  for (let i = 0; i < n; i++) {
    sx += srcPts[i].x; sy += srcPts[i].y;
    dx += dstPts[i].x; dy += dstPts[i].y;
  }
  sx /= n; sy /= n; dx /= n; dy /= n;

  let numA = 0, numB = 0, den = 0;
  for (let i = 0; i < n; i++) {
    const ux = srcPts[i].x - sx;
    const uy = srcPts[i].y - sy;
    const vx = dstPts[i].x - dx;
    const vy = dstPts[i].y - dy;
    numA += ux * vx + uy * vy;
    numB += ux * vy - uy * vx;
    den += ux * ux + uy * uy;
  }
  if (den < 1e-6) return { a: 1, b: 0, tx: dx - sx, ty: dy - sy };
  const a = numA / den;
  const b = numB / den;
  return {
    a,
    b,
    tx: dx - (a * sx - b * sy),
    ty: dy - (b * sx + a * sy)
  };
}

function cropLeftHalfIfSplit(aiImg, origImg, usedDiptych) {
  const aw = aiImg.naturalWidth || aiImg.width;
  const ah = aiImg.naturalHeight || aiImg.height;
  const ow = origImg.naturalWidth || origImg.width;
  const oh = origImg.naturalHeight || origImg.height;

  // Nếu gửi ảnh ghép đôi (2:1) và AI trả về ảnh ghép đôi (rộng hơn nhiều so với ảnh gốc), cắt sạch nửa bên trái
  if (usedDiptych && (aw / ah) > 1.38 && (ow / oh) < 1.35) {
    const cropW = Math.floor(aw * 0.495);
    const c = document.createElement("canvas");
    c.width = cropW;
    c.height = ah;
    c.getContext("2d").drawImage(aiImg, 0, 0, cropW, ah, 0, 0, cropW, ah);
    return c;
  }
  const c = document.createElement("canvas");
  c.width = aw;
  c.height = ah;
  c.getContext("2d").drawImage(aiImg, 0, 0, aw, ah);
  return c;
}

async function applyFaceLockComposite(origDataUrl, aiDataUrl, { usedDiptych = false } = {}) {
  const [landmarker, origImg, rawAiImg] = await Promise.all([
    getTryOnFaceLandmarker(),
    loadHtmlImage(origDataUrl),
    loadHtmlImage(aiDataUrl)
  ]);

  // Cắt nửa trái nếu AI giữ nguyên bố cục diptych 2 nửa
  const croppedAiCanvas = cropLeftHalfIfSplit(rawAiImg, origImg, usedDiptych);
  const croppedAiUrl = croppedAiCanvas.toDataURL("image/jpeg", 0.94);
  const aiImg = await loadHtmlImage(croppedAiUrl);

  const origRes = landmarker.detect(origImg);
  const aiRes = landmarker.detect(aiImg);
  const origLm = origRes?.faceLandmarks?.[0];
  const aiLm = aiRes?.faceLandmarks?.[0];
  if (!origLm || !aiLm) {
    return { applied: false, dataUrl: croppedAiUrl, rawCroppedUrl: croppedAiUrl, reason: "Không phát hiện đủ mốc khuôn mặt." };
  }

  const ow = origImg.naturalWidth || origImg.width;
  const oh = origImg.naturalHeight || origImg.height;
  const aw = aiImg.naturalWidth || aiImg.width;
  const ah = aiImg.naturalHeight || aiImg.height;

  const pt = (lm, idx, w, h) => ({ x: lm[idx].x * w, y: lm[idx].y * h });

  // Căn chỉnh ảnh AI khớp 100% khung hình & vị trí mặt của ảnh gốc (để thanh kéo Trước/Sau không bị giật lệch dù 1 pixel!)
  const anchorIds = [33, 133, 362, 263, 1, 61, 291, 152];
  const srcAiAnchors = anchorIds.map((id) => pt(aiLm, id, aw, ah));
  const dstOrigAnchors = anchorIds.map((id) => pt(origLm, id, ow, oh));
  const trAiToOrig = solveSimilarityTransform(srcAiAnchors, dstOrigAnchors);

  // Nền gốc + lớp tóc AI đã căn chỉnh về đúng tọa độ ảnh gốc
  const aiAlignedCanvas = document.createElement("canvas");
  aiAlignedCanvas.width = ow;
  aiAlignedCanvas.height = oh;
  const aiAlignedCtx = aiAlignedCanvas.getContext("2d");
  aiAlignedCtx.drawImage(origImg, 0, 0, ow, oh);
  aiAlignedCtx.setTransform(trAiToOrig.a, trAiToOrig.b, -trAiToOrig.b, trAiToOrig.a, trAiToOrig.tx, trAiToOrig.ty);
  aiAlignedCtx.drawImage(aiImg, 0, 0, aw, ah);
  aiAlignedCtx.setTransform(1, 0, 0, 1, 0, 0);

  const rawAlignedUrl = aiAlignedCanvas.toDataURL("image/jpeg", 0.94);

  // Vẽ ảnh gốc chuẩn bị hòa trộn mặt
  const origCanvas = document.createElement("canvas");
  origCanvas.width = ow;
  origCanvas.height = oh;
  const origCtx = origCanvas.getContext("2d");
  origCtx.drawImage(origImg, 0, 0, ow, oh);

  // Đa giác khuôn mặt bên trong theo tọa độ ảnh gốc (Bangs-Safe: viền trên dừng sát chân mày để KHÔNG che tóc mái thưa của AI)
  const center = pt(origLm, 1, ow, oh);
  const leftCheek = pt(origLm, 234, ow, oh);
  const rightCheek = pt(origLm, 454, ow, oh);
  const browMid = pt(origLm, 9, ow, oh);
  const chin = pt(origLm, 152, ow, oh);
  const faceWidth = Math.hypot(rightCheek.x - leftCheek.x, rightCheek.y - leftCheek.y);
  const faceHeight = Math.hypot(chin.x - browMid.x, chin.y - browMid.y);

  const browIds = [70, 63, 105, 66, 107, 9, 336, 296, 334, 293, 300];
  const rightIds = [389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152];
  const leftIds = [148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162];

  const poly = [];
  browIds.forEach((id) => {
    const p = pt(origLm, id, ow, oh);
    poly.push({
      x: p.x + (center.x - p.x) * 0.03,
      y: p.y + faceHeight * 0.008
    });
  });
  rightIds.forEach((id, idx) => {
    const p = pt(origLm, id, ow, oh);
    const t = idx / (rightIds.length - 1);
    const inset = 0.105 * (1 - t * 0.55);
    poly.push({
      x: p.x + (center.x - p.x) * inset,
      y: p.y + (center.y - p.y) * (inset * 0.42)
    });
  });
  leftIds.forEach((id, idx) => {
    const p = pt(origLm, id, ow, oh);
    const t = idx / (leftIds.length - 1);
    const inset = 0.045 + t * 0.06;
    poly.push({
      x: p.x + (center.x - p.x) * inset,
      y: p.y + (center.y - p.y) * (inset * 0.42)
    });
  });

  // Cân bằng sáng nhẹ (22%) vùng mặt gốc theo ánh sáng ảnh AI
  const sampleR = Math.max(12, Math.round(faceWidth * 0.24));
  const sx0 = Math.max(0, Math.round(center.x - sampleR));
  const sy0 = Math.max(0, Math.round(center.y - sampleR));
  const sw = Math.min(ow - sx0, sampleR * 2);
  const sh = Math.min(oh - sy0, sampleR * 2);

  if (sw > 4 && sh > 4) {
    const origPatch = origCtx.getImageData(sx0, sy0, sw, sh).data;
    const aiPatch = aiAlignedCtx.getImageData(sx0, sy0, sw, sh).data;
    let or = 0, og = 0, ob = 0, ar = 0, ag = 0, ab = 0;
    const pxCount = origPatch.length / 4;
    for (let i = 0; i < origPatch.length; i += 4) {
      or += origPatch[i]; og += origPatch[i + 1]; ob += origPatch[i + 2];
      ar += aiPatch[i]; ag += aiPatch[i + 1]; ab += aiPatch[i + 2];
    }
    const gR = 1 + 0.22 * (((ar / pxCount) / Math.max(1, or / pxCount)) - 1);
    const gG = 1 + 0.22 * (((ag / pxCount) / Math.max(1, og / pxCount)) - 1);
    const gB = 1 + 0.22 * (((ab / pxCount) / Math.max(1, ob / pxCount)) - 1);
    const fullImg = origCtx.getImageData(0, 0, ow, oh);
    const d = fullImg.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i] = Math.min(255, Math.max(0, d[i] * gR));
      d[i + 1] = Math.min(255, Math.max(0, d[i + 1] * gG));
      d[i + 2] = Math.min(255, Math.max(0, d[i + 2] * gB));
    }
    origCtx.putImageData(fullImg, 0, 0);
  }

  // Mặt nạ mềm (feathered mask) hòa trộn mượt
  const blurPx = Math.max(6, Math.min(20, Math.round(faceWidth * 0.044)));
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = ow;
  maskCanvas.height = oh;
  const maskCtx = maskCanvas.getContext("2d");
  maskCtx.filter = `blur(${blurPx}px)`;
  maskCtx.fillStyle = "#ffffff";
  maskCtx.beginPath();
  poly.forEach((p, idx) => {
    if (idx === 0) maskCtx.moveTo(p.x, p.y);
    else maskCtx.lineTo(p.x, p.y);
  });
  maskCtx.closePath();
  maskCtx.fill();

  const faceLayer = document.createElement("canvas");
  faceLayer.width = ow;
  faceLayer.height = oh;
  const faceCtx = faceLayer.getContext("2d");
  faceCtx.drawImage(origCanvas, 0, 0);
  faceCtx.globalCompositeOperation = "destination-in";
  faceCtx.drawImage(maskCanvas, 0, 0);

  aiAlignedCtx.drawImage(faceLayer, 0, 0);
  return {
    applied: true,
    dataUrl: aiAlignedCanvas.toDataURL("image/jpeg", 0.94),
    rawCroppedUrl: rawAlignedUrl
  };
}

function updateFaceLockDisplay() {
  const afterImg = $("#tryonAfterImg");
  const statusEl = $("#tryonFaceLockStatus");
  const toggle = $("#tryonFaceLockToggle");
  if (toggle) toggle.checked = tryonState.faceLockEnabled;

  if (tryonState.faceLockEnabled && tryonState.faceLockedImageUrl) {
    if (afterImg) afterImg.src = tryonState.faceLockedImageUrl;
    if (statusEl) statusEl.textContent = tryonState.faceLockApplied ? "Đã khóa 100% mặt gốc" : "Không nhận diện được mặt";
  } else if (tryonState.rawAiImageUrl) {
    if (afterImg) afterImg.src = tryonState.rawAiImageUrl;
    if (statusEl) statusEl.textContent = "Đang xem ảnh AI gốc";
  }
}

function getTryOnProductsByGender(gender) {
  return PRODUCTS.filter((product) => product.type !== "care" && product.gender === gender);
}

function getSelectedTryOnProduct() {
  return PRODUCTS.find((item) => item.id === tryonState.productId) || null;
}

function getSelectedTryOnColor() {
  return COLORS.find((item) => item.id === tryonState.colorId) || COLORS[0];
}

async function tryLoadProductReferenceImage(product, colorId) {
  const candidates = [];
  const colorPath = getProductColorImagePath(product, colorId, 0);
  const hasDedicatedColorVariant = Boolean(colorPath && colorPath !== product.image);

  const pushWithExtFallbacks = (src, isColorMatch) => {
    if (!src) return;
    const list = [src];
    if (/\.jpe?g$/i.test(src)) list.push(src.replace(/\.jpe?g$/i, ".png"));
    else if (/\.png$/i.test(src)) list.push(src.replace(/\.png$/i, ".jpg"));
    list.forEach((url) => {
      if (!candidates.some((c) => c.url === url)) {
        candidates.push({ url, isColorMatch });
      }
    });
  };

  if (hasDedicatedColorVariant) pushWithExtFallbacks(colorPath, true);
  const isDefaultColor = !colorId || colorId === product.colors?.[0];
  pushWithExtFallbacks(product.image, isDefaultColor);

  for (const item of candidates) {
    try {
      const img = await loadHtmlImage(item.url);
      if ((img.naturalWidth || img.width) > 0) {
        return { img, url: item.url, isColorMatch: item.isColorMatch };
      }
    } catch (e) {
      /* thử đường dẫn tiếp theo */
    }
  }
  return null;
}

async function buildTryOnDiptych(userImageDataUrl, refImg) {
  const userImg = await loadHtmlImage(userImageDataUrl);
  const panelSize = 512;
  const gap = 8;
  const canvas = document.createElement("canvas");
  canvas.width = panelSize * 2 + gap;
  canvas.height = panelSize;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const drawCover = (img, dx, dy, dw, dh, alignX = 0.5, alignY = 0.25) => {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(dw / iw, dh / ih);
    const sw = dw / scale;
    const sh = dh / scale;
    const sx = Math.max(0, Math.min(iw - sw, (iw - sw) * alignX));
    const sy = Math.max(0, Math.min(ih - sh, (ih - sh) * alignY));
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  };

  // Nửa trái: ảnh chân dung người dùng
  drawCover(userImg, 0, 0, panelSize, panelSize, 0.5, 0.25);
  // Nửa phải: ảnh mẫu tóc thật trong shop (ưu tiên vùng đầu/tóc bên trái-trên để né khung phụ góc phải dưới)
  drawCover(refImg, panelSize + gap, 0, panelSize, panelSize, 0.35, 0.14);

  return {
    dataUrl: canvas.toDataURL("image/jpeg", 0.92),
    width: canvas.width,
    height: canvas.height
  };
}

function buildTryOnPrompt(product, color, variation = 0, refMeta = null) {
  const styleDesc = TRYON_PRODUCT_PROMPTS[product.id]
    || `${product.gender === "male" ? "men's" : "women's"} ${product.length || ""} ${product.texture || ""} natural hairstyle`;
  const colorDesc = TRYON_COLOR_PROMPTS[color?.id] || "natural dark brown";
  const extra = TRYON_VARIATION_HINTS[variation % TRYON_VARIATION_HINTS.length];

  if (refMeta?.usedRef) {
    const colorDirective = refMeta.isColorMatch
      ? `Match BOTH the exact hairstyle shape AND the exact ${colorDesc} hair color from the right reference photo.`
      : `Copy ONLY the hairstyle cut, bangs, length, layers, and wave pattern from the right reference photo, and dye the entire hair to a vivid, clearly visible ${colorDesc} color (do not keep the hair color from the right photo).`;
    return [
      `This split image shows the target person on the LEFT and a reference hairstyle on the RIGHT.`,
      `Edit ONLY the LEFT panel of the split image so the person on the LEFT is wearing the EXACT hairstyle from the RIGHT panel: ${styleDesc}.`,
      colorDirective,
      `Keep the exact same face, eyes, eyebrows, nose, lips, skin tone, expression, pose, clothing, lighting, and background of the person on the LEFT completely unchanged.`,
      `Do NOT merge the two people; keep the exact portrait framing on the LEFT side.`,
      extra
    ].filter(Boolean).join(" ");
  }

  return [
    `Edit ONLY the hair of the person in the photo to a ${styleDesc}, dyed in a clearly visible ${colorDesc} hair color.`,
    `Do NOT alter, beautify, smooth, retouch, or change the person's face, eyes, eyelids, eyebrows, nose, lips, jawline, cheeks, skin texture, skin tone, facial expression, neck, clothing, lighting, camera angle, or background.`,
    `Preserve the exact original facial identity and facial pixels unchanged; only replace the hair region with realistic natural strands and matching ambient lighting.`,
    extra
  ].filter(Boolean).join(" ");
}

function compressPortraitFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không đọc được tệp ảnh."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Tệp không phải ảnh hợp lệ."));
      img.onload = () => {
        const maxSide = 1024;
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
        resolve({ dataUrl, width, height });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const IS_LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

async function checkTryOnBackendStatus() {
  const banner = $("#tryonStatusBanner");
  const text = $("#tryonStatusText");
  if (!banner || !text) return;

  if (location.protocol === "file:") {
    banner.hidden = false;
    text.textContent = "Bạn đang mở trực tiếp file HTML. Hãy chạy server.ps1 (hoặc chay-web.bat) rồi mở http://localhost:8080/#/thu-toc-ai để dùng tính năng AI.";
    return;
  }

  try {
    const res = await fetch("/api/try-on/status", { cache: "no-store" });
    if (!res.ok) throw new Error("status_unavailable");
    const data = await res.json();
    if (!data.hasToken) {
      banner.hidden = false;
      text.textContent = "Chưa phát hiện HF_TOKEN (file .env khi chạy local, hoặc Environment Variables trên Vercel) — bạn hãy dán Hugging Face Read Token vào file .env (lưu lại là dùng ngay, không cần khởi động lại server) để chạy ổn định nhất.";
    } else {
      banner.hidden = true;
    }
  } catch (error) {
    banner.hidden = false;
    text.textContent = "Không kết nối được backend AI cục bộ (/api/try-on). Hãy chạy file server.ps1 hoặc chay-web.bat để kích hoạt AI thử tóc.";
  }
}

function renderTryOnProducts() {
  const grid = $("#tryonProductGrid");
  if (!grid) return;

  const list = getTryOnProductsByGender(tryonState.gender);
  if (!list.some((item) => item.id === tryonState.productId)) {
    tryonState.productId = list[0]?.id || null;
    tryonState.colorId = list[0]?.colors?.[0] || "black";
  }

  grid.innerHTML = list.map((product) => {
    const selected = product.id === tryonState.productId;
    const activeColor = selected ? tryonState.colorId : (product.colors?.[0] || "");
    const imgSrc = getProductColorImagePath(product, activeColor, 0) || product.image || "";
    const metaLabel = [product.length, product.texture].filter(Boolean).join(" · ");
    return `
      <button class="tryon-wig-card${selected ? " is-selected" : ""}" type="button" role="radio" aria-checked="${selected}" data-tryon-product="${product.id}">
        <span class="tryon-wig-card__check" aria-hidden="true">✓</span>
        <figure class="media tryon-wig-card__media" data-file="${escapeHTML(imgSrc)}">
          <img src="${escapeHTML(imgSrc)}" alt="${escapeHTML(product.name)}" loading="lazy" data-img-fallback data-image-fallback-original="${escapeHTML(product.image || "")}">
          <div class="tryon-wig-card__placeholder" aria-hidden="true">
            <strong>${escapeHTML(product.name)}</strong>
            <span>${escapeHTML(metaLabel)}</span>
          </div>
        </figure>
        <p class="tryon-wig-card__name">${escapeHTML(product.name)}</p>
        <p class="tryon-wig-card__meta">${escapeHTML(metaLabel)}</p>
        <span class="tryon-wig-card__price">${formatMoney(product.price)}</span>
      </button>
    `;
  }).join("");

  $$("img[data-img-fallback]", grid).forEach((img) => {
    resetImageSourceFallback(img, img.getAttribute("src") || "");
  });

  renderTryOnColors();
  updateTryOnControls();
}

function renderTryOnColors() {
  const box = $("#tryonColorBox");
  const listEl = $("#tryonColorList");
  const nameEl = $("#tryonSelectedColorName");
  const product = getSelectedTryOnProduct();
  if (!box || !listEl || !product) return;

  const available = (product.colors || []).map((id) => COLORS.find((c) => c.id === id)).filter(Boolean);
  if (!available.length) {
    box.hidden = true;
    return;
  }
  box.hidden = false;

  if (!available.some((c) => c.id === tryonState.colorId)) {
    tryonState.colorId = available[0].id;
  }

  const activeColor = available.find((c) => c.id === tryonState.colorId) || available[0];
  if (nameEl) nameEl.textContent = activeColor.name;

  listEl.innerHTML = available.map((color) => {
    const selected = color.id === tryonState.colorId;
    return `
      <button class="tryon-color-btn${selected ? " is-selected" : ""}" type="button" role="radio" aria-checked="${selected}" data-tryon-color="${color.id}">
        <span class="tryon-color-btn__dot" style="--sw:${color.hex}" aria-hidden="true"></span>
        ${escapeHTML(color.name)}
      </button>
    `;
  }).join("");
}

function updateTryOnControls() {
  const btn = $("#tryonGenerateBtn");
  const summary = $("#tryonSummary");
  const product = getSelectedTryOnProduct();
  const color = getSelectedTryOnColor();
  const ready = Boolean(tryonState.userImageDataUrl && product && !tryonState.isGenerating);

  if (btn) btn.disabled = !ready;
  if (summary) {
    if (!tryonState.userImageDataUrl) {
      summary.innerHTML = "Hãy tải <strong>ảnh chân dung</strong> ở Bước 1 để bắt đầu thử tóc.";
    } else if (product) {
      summary.innerHTML = `Đã chọn: <strong>${escapeHTML(product.name)}</strong> (${escapeHTML(color?.name || "")}) · <strong>${formatMoney(product.price)}</strong>`;
    }
  }
}

function setTryOnCompareSplit(percent) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 50));
  const compare = $("#tryonCompare");
  const range = $("#tryonCompareRange");
  if (compare) compare.style.setProperty("--split", `${clamped}%`);
  if (range && Number(range.value) !== clamped) range.value = String(clamped);
}

function stopTryOnLoadingTimers() {
  if (tryonState.timerInterval) {
    window.clearInterval(tryonState.timerInterval);
    tryonState.timerInterval = null;
  }
  if (tryonState.stepInterval) {
    window.clearInterval(tryonState.stepInterval);
    tryonState.stepInterval = null;
  }
}

function showTryOnLoading(isRegenerate = false) {
  const stage = $("#tryonStage");
  const loading = $("#tryonLoading");
  const errBox = $("#tryonError");
  const resultGrid = $("#tryonResultGrid");
  const stepEl = $("#tryonLoadingStep");
  const timerEl = $("#tryonLoadingTimer");

  if (stage) stage.hidden = false;
  if (loading) loading.hidden = false;
  if (errBox) errBox.hidden = true;
  if (resultGrid) resultGrid.hidden = true;

  const steps = isRegenerate
    ? [
        "Đang tạo phiên bản kiểu tóc mới với seed ngẫu nhiên…",
        "Đang căn chỉnh đường chân tóc và giữ nguyên khuôn mặt…",
        "Đang hoàn thiện ánh sáng và chi tiết sợi tóc…"
      ]
    : [
        "Đang gửi ảnh lên máy chủ AI (ưu tiên Local GPU → dự phòng Cloud)…",
        "Đang phân tích khuôn mặt & ghép kiểu tóc bạn chọn…",
        "Đang hòa trộn ánh sáng & hoàn thiện ảnh kết quả…"
      ];

  let stepIndex = 0;
  let seconds = 0;
  if (stepEl) stepEl.textContent = steps[0];
  if (timerEl) timerEl.textContent = "Đã chờ 0 giây · Dự kiến 15–35 giây (tự động chuyển dự phòng nếu cần).";

  stopTryOnLoadingTimers();
  tryonState.stepInterval = window.setInterval(() => {
    stepIndex = Math.min(steps.length - 1, stepIndex + 1);
    if (stepEl) stepEl.textContent = steps[stepIndex];
  }, 6500);

  tryonState.timerInterval = window.setInterval(() => {
    seconds += 1;
    if (timerEl) {
      timerEl.textContent = `Đã chờ ${seconds} giây · Dự kiến 15–35 giây (tự động chuyển dự phòng nếu cần).`;
    }
  }, 1000);

  stage?.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "start" });
}

function extractRefProductId(url, fallbackId) {
  if (!url) return fallbackId || "";
  const clean = String(url).split(/[?#]/)[0];
  const file = clean.substring(clean.lastIndexOf("/") + 1);
  return file.replace(/\.[^.]+$/, "") || fallbackId || "";
}

function imageElementToDataUrl(img, maxSide = 1024) {
  let w = img.naturalWidth || img.width;
  let h = img.naturalHeight || img.height;
  if (w > maxSide || h > maxSide) {
    if (w >= h) {
      h = Math.round((h * maxSide) / w);
      w = maxSide;
    } else {
      w = Math.round((w * maxSide) / h);
      h = maxSide;
    }
  }
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", 0.92);
}

async function renderTryOnResult(resultData, product, color, { usedDiptych = false } = {}) {
  const stage = $("#tryonStage");
  const loading = $("#tryonLoading");
  const errBox = $("#tryonError");
  const resultGrid = $("#tryonResultGrid");

  const isLocalParsed = resultData.mode === "dual_image_parsed";
  tryonState.rawAiImageUrl = resultData.imageDataUrl;
  tryonState.faceLockedImageUrl = resultData.imageDataUrl;
  tryonState.faceLockApplied = Boolean(resultData.metrics?.faceLocked);

  // Chỉ chạy MediaPipe Face-Lock trên trình duyệt khi fallback sang HF ZeroGPU / legacy mode.
  // Khi chạy Local AI (dual_image_parsed), server đã chạy SegFormer Bangs-Safe Face Lock + paste_back chuẩn pixel.
  if (!isLocalParsed) {
    const stepEl = $("#tryonLoadingStep");
    if (stepEl) stepEl.textContent = "Đang căn chỉnh & khóa lại 100% khuôn mặt gốc của bạn…";

    try {
      const locked = await applyFaceLockComposite(tryonState.userImageDataUrl, resultData.imageDataUrl, { usedDiptych });
      tryonState.rawAiImageUrl = locked.rawCroppedUrl || resultData.imageDataUrl;
      tryonState.faceLockedImageUrl = locked.dataUrl;
      tryonState.faceLockApplied = locked.applied;
    } catch (lockErr) {
      console.warn("Face-Lock skipped:", lockErr);
    }
  }

  stopTryOnLoadingTimers();
  if (stage) stage.hidden = false;
  if (loading) loading.hidden = true;
  if (errBox) errBox.hidden = true;
  if (resultGrid) resultGrid.hidden = false;

  $("#tryonBeforeImg").src = tryonState.userImageDataUrl;
  updateFaceLockDisplay();
  if (isLocalParsed) {
    const statusEl = $("#tryonFaceLockStatus");
    const arc = resultData.metrics?.arcfaceSimilarity;
    if (statusEl) {
      statusEl.textContent = tryonState.faceLockApplied
        ? `Bangs-Safe Face Lock (Local${arc != null ? ` · ArcFace ${arc}` : ""})`
        : "Đã tắt Face Lock";
    }
  }
  setTryOnCompareSplit(50);

  $("#tryonResultName").textContent = product.name;
  $("#tryonResultDesc").textContent = product.description || "";
  $("#tryonResultColor").innerHTML = `<span class="tryon-color-btn__dot" style="--sw:${color.hex}" aria-hidden="true"></span>${escapeHTML(color.name)}`;
  $("#tryonResultMeta").textContent = [product.length, product.texture].filter(Boolean).join(" · ");
  $("#tryonResultMaterial").textContent = product.material || "Sợi tóc mềm tự nhiên";
  $("#tryonResultPrice").textContent = formatMoney(product.price);

  const sec = resultData.elapsedMs ? (resultData.elapsedMs / 1000).toFixed(1) : "—";
  const fallbackTag = resultData.usedFallback ? " · tự động chuyển dự phòng" : "";
  const refTag = usedDiptych ? " + Reference mẫu shop" : "";
  const arcTag = resultData.metrics?.arcfaceSimilarity != null ? ` · ArcFace ${resultData.metrics.arcfaceSimilarity}` : "";
  const faceLockTag = isLocalParsed
    ? (tryonState.faceLockApplied ? " + Bangs-Safe Lock" : "")
    : (tryonState.faceLockApplied ? " + Face-Lock" : "");
  const qualityNote = $("#tryonQualityNote");
  if (qualityNote) {
    let notice = "";
    if (resultData.lowConfidence) {
      notice = "Khuôn mặt trong ảnh này có thể chưa giống bạn 100%. Bạn thử bấm “Tạo lại”, hoặc dùng ảnh chụp thẳng mặt, tóc không che mắt để kết quả chính xác hơn nhé.";
    } else if (!isLocalParsed) {
      notice = "Ảnh này được tạo bằng máy chủ dự phòng nên chất lượng có thể thấp hơn (tóc cũ có thể còn sót, khuôn mặt có thể lệch). Bạn có thể bấm “Tạo lại” sau ít phút để dùng máy chủ chính.";
    }
    qualityNote.textContent = notice;
    qualityNote.hidden = !notice;
  }
  $("#tryonModelNote").textContent = `Tạo bởi ${resultData.modelUsed || "AI"}${fallbackTag}${refTag}${faceLockTag}${arcTag} (${sec}s)`;

  const shopLink = $("#tryonShopLink");
  if (shopLink) {
    shopLink.textContent = `Xem “${product.name}” trong shop →`;
    shopLink.dataset.productId = product.id;
    shopLink.dataset.colorId = color.id;
  }

  tryonState.lastResult = { productId: product.id, colorId: color.id };
  resultGrid?.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "nearest" });
}

function resetTryOnReportDialog() {
  const sel = $("#tryonReportCategory");
  if (sel) sel.value = "";
  const note = $("#tryonReportNote");
  if (note) note.value = "";
  const consent = $("#tryonReportConsent");
  if (consent) consent.checked = false;
  const msg = $("#tryonReportMsg");
  if (msg) { msg.textContent = ""; msg.className = "tryon-report-msg"; }
  const submit = $("#tryonReportSubmit");
  if (submit) submit.disabled = false;
}

async function submitTryOnReport() {
  const run = tryonState.lastRun;
  const msg = $("#tryonReportMsg");
  const submit = $("#tryonReportSubmit");
  const setMsg = (text, kind) => { msg.textContent = text; msg.className = `tryon-report-msg ${kind || ""}`; };

  const category = $("#tryonReportCategory").value;
  if (!run || !tryonState.faceLockedImageUrl) return setMsg("Chưa có ảnh kết quả để báo lỗi.", "is-error");
  if (!category) return setMsg("Vui lòng chọn loại lỗi.", "is-error");
  if (!$("#tryonReportConsent").checked) return setMsg("Bạn cần đồng ý gửi ảnh để chúng tôi xử lý lỗi.", "is-error");

  submit.disabled = true;
  setMsg("Đang gửi báo cáo…");
  try {
    const arc = run.metrics?.arcfaceSimilarity;
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category,
        consent: true,
        note: $("#tryonReportNote").value.trim(),
        runId: run.runId,
        // Trên Vercel không lưu ảnh (giới hạn body 4,5 MB, và ảnh chân dung là dữ liệu cá nhân)
        imageBase64: IS_LOCAL_HOST ? tryonState.userImageDataUrl : undefined,
        refProductId: run.refProductId,
        outputImageDataUrl: IS_LOCAL_HOST ? tryonState.faceLockedImageUrl : undefined,
        params: {
          source: "web-boiboi",
          seed: run.seed,
          mode: run.mode,
          modelUsed: run.modelUsed,
          usedFallback: run.usedFallback,
          lowConfidence: run.lowConfidence,
          elapsedMs: run.elapsedMs,
          productId: run.productId,
          productName: run.productName,
          colorId: run.colorId,
          colorName: run.colorName,
          colorInstruction: run.colorInstruction,
          variation: run.variation,
          enableFaceLock: tryonState.faceLockEnabled,
          faceLockApplied: tryonState.faceLockApplied,
          arcfaceSimilarity: arc ?? null,
          quality: run.metrics?.quality ?? null,
          warnings: run.warnings
        }
      })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || `Không gửi được báo cáo (HTTP ${res.status}).`);
    setMsg("Đã gửi báo cáo. Cảm ơn bạn!", "is-ok");
    setTimeout(() => $("#tryonReportDialog")?.close(), 1400);
  } catch (error) {
    setMsg(error?.message || "Không gửi được báo cáo. Bạn thử lại sau nhé.", "is-error");
    submit.disabled = false;
  }
}

function showTryOnError(message) {
  stopTryOnLoadingTimers();
  const stage = $("#tryonStage");
  const loading = $("#tryonLoading");
  const errBox = $("#tryonError");
  const resultGrid = $("#tryonResultGrid");
  if (stage) stage.hidden = false;
  if (loading) loading.hidden = true;
  if (resultGrid) resultGrid.hidden = true;
  if (errBox) errBox.hidden = false;
  $("#tryonErrorText").textContent = message;
}

async function runTryOn({ regenerate = false } = {}) {
  const product = getSelectedTryOnProduct();
  const color = getSelectedTryOnColor();
  if (!tryonState.userImageDataUrl || !product || tryonState.isGenerating) return;

  if (regenerate) {
    tryonState.variation += 1;
  } else {
    tryonState.variation = 0;
  }

  tryonState.isGenerating = true;
  updateTryOnControls();
  showTryOnLoading(regenerate);

  try {
    let payloadImage = tryonState.userImageDataUrl;
    let usedDiptych = false;
    let refMeta = { usedRef: false, isColorMatch: false };
    let refProductId = product.id;
    let refImageBase64 = null;

    const refLoaded = await tryLoadProductReferenceImage(product, color.id);
    if (refLoaded?.img) {
      // Giữ diptych trong imageBase64 để fallback HF ZeroGPU vẫn chạy bình thường
      const diptych = await buildTryOnDiptych(tryonState.userImageDataUrl, refLoaded.img);
      payloadImage = diptych.dataUrl;
      usedDiptych = true;
      refMeta = { usedRef: true, isColorMatch: refLoaded.isColorMatch };
      refProductId = extractRefProductId(refLoaded.url, product.id);
      refImageBase64 = imageElementToDataUrl(refLoaded.img);
    }

    const prompt = buildTryOnPrompt(product, color, tryonState.variation, refMeta);
    const colorInstruction = refMeta.isColorMatch ? "" : (TRYON_COLOR_PROMPTS[color?.id] || "");
    const localPrompt = [
      TRYON_PRODUCT_PROMPTS[product.id] || "",
      TRYON_VARIATION_HINTS[tryonState.variation % TRYON_VARIATION_HINTS.length] || ""
    ].filter(Boolean).join(" ");

    const res = await fetch("/api/try-on", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        imageBase64: payloadImage,
        // Vercel giới hạn body 4,5 MB: gửi thêm ảnh gốc/ảnh mẫu cho AI local nếu còn vừa dung lượng
        userImageBase64: (IS_LOCAL_HOST || (payloadImage.length + (tryonState.userImageDataUrl || "").length) < 3.2e6) ? tryonState.userImageDataUrl : undefined,
        refProductId,
        refImageBase64: (IS_LOCAL_HOST || (payloadImage.length + (tryonState.userImageDataUrl || "").length + (refImageBase64 || "").length) < 3.6e6) ? refImageBase64 : undefined,
        colorInstruction,
        localPrompt,
        enableFaceLock: tryonState.faceLockEnabled,
        prompt,
        productId: product.id,
        productName: product.name,
        colorId: color.id,
        colorName: color.name,
        variation: tryonState.variation
      })
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok || !data?.imageDataUrl) {
      throw new Error(data?.error || `Máy chủ AI trả về lỗi (HTTP ${res.status}).`);
    }

    tryonState.lastRun = {
      runId: data.runId || null,
      seed: data.seed ?? null,
      mode: data.mode || null,
      modelUsed: data.modelUsed || null,
      usedFallback: Boolean(data.usedFallback),
      lowConfidence: Boolean(data.lowConfidence),
      elapsedMs: data.elapsedMs ?? null,
      metrics: data.metrics || null,
      warnings: data.warnings || [],
      refProductId,
      productId: product.id,
      productName: product.name,
      colorId: color.id,
      colorName: color.name,
      variation: tryonState.variation,
      colorInstruction
    };
    await renderTryOnResult(data, product, color, { usedDiptych });
    resetTryOnReportDialog();
    checkTryOnBackendStatus();
  } catch (error) {
    showTryOnError(error?.message || "Không thể tạo ảnh thử tóc lúc này. Bạn hãy thử lại nhé.");
  } finally {
    tryonState.isGenerating = false;
    updateTryOnControls();
  }
}

async function handleTryOnFile(file) {
  if (!file) return;
  if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
    showTryOnError("Vui lòng chọn ảnh định dạng JPG, PNG hoặc WebP.");
    return;
  }
  try {
    const { dataUrl, width, height } = await compressPortraitFile(file);
    tryonState.userImageDataUrl = dataUrl;
    tryonState.userImageWidth = width;
    tryonState.userImageHeight = height;
    tryonState.userImageInfo = `${width} × ${height}px`;

    const dropzone = $("#tryonDropzone");
    const empty = $("#tryonDropEmpty");
    const wrap = $("#tryonPreviewWrap");
    const img = $("#tryonPreviewImg");
    const actions = $("#tryonPhotoActions");
    const meta = $("#tryonPhotoMeta");

    if (img) img.src = dataUrl;
    if (dropzone) dropzone.classList.add("has-photo");
    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = false;
    if (actions) actions.hidden = false;
    if (meta) meta.textContent = `Ảnh sẵn sàng (${tryonState.userImageInfo})`;
    if ($("#tryonError")) $("#tryonError").hidden = true;

    updateTryOnControls();
  } catch (error) {
    showTryOnError(error?.message || "Không thể đọc tệp ảnh bạn chọn.");
  }
}

function initTryOn() {
  const section = $("#route-tryon");
  if (!section) return;

  const fileInput = $("#tryonFileInput");
  const dropzone = $("#tryonDropzone");
  const changeBtn = $("#tryonChangePhotoBtn");
  const generateBtn = $("#tryonGenerateBtn");
  const regenerateBtn = $("#tryonRegenerateBtn");
  const pickOtherBtn = $("#tryonPickOtherBtn");
  const errorRetryBtn = $("#tryonErrorRetryBtn");
  const compareRange = $("#tryonCompareRange");
  const shopLink = $("#tryonShopLink");

  fileInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) handleTryOnFile(file);
    fileInput.value = "";
  });

  changeBtn?.addEventListener("click", () => fileInput?.click());

  if (dropzone) {
    ["dragenter", "dragover"].forEach((evt) => {
      dropzone.addEventListener(evt, (event) => {
        event.preventDefault();
        dropzone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dropzone.addEventListener(evt, (event) => {
        event.preventDefault();
        dropzone.classList.remove("is-dragover");
      });
    });
    dropzone.addEventListener("drop", (event) => {
      const file = event.dataTransfer?.files?.[0];
      if (file) handleTryOnFile(file);
    });
  }

  $$("[data-tryon-gender]", section).forEach((tab) => {
    tab.addEventListener("click", () => {
      const nextGender = tab.dataset.tryonGender;
      if (!nextGender || nextGender === tryonState.gender) return;
      tryonState.gender = nextGender;
      $$("[data-tryon-gender]", section).forEach((btn) => {
        const active = btn.dataset.tryonGender === nextGender;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderTryOnProducts();
    });
  });

  $("#tryonProductGrid")?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-tryon-product]");
    if (!card) return;
    const nextId = card.dataset.tryonProduct;
    if (!nextId) return;
    tryonState.productId = nextId;
    const product = getSelectedTryOnProduct();
    if (product && (!tryonState.colorId || !product.colors?.includes(tryonState.colorId))) {
      tryonState.colorId = product.colors?.[0] || "black";
    }
    renderTryOnProducts();
  });

  $("#tryonColorList")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-tryon-color]");
    if (!btn) return;
    tryonState.colorId = btn.dataset.tryonColor;
    renderTryOnProducts();
  });

  generateBtn?.addEventListener("click", () => runTryOn({ regenerate: false }));
  regenerateBtn?.addEventListener("click", () => runTryOn({ regenerate: true }));
  errorRetryBtn?.addEventListener("click", () => runTryOn({ regenerate: false }));

  $("#tryonReportBtn")?.addEventListener("click", () => {
    const dlg = $("#tryonReportDialog");
    if (dlg && typeof dlg.showModal === "function") dlg.showModal();
  });
  $("#tryonReportCancel")?.addEventListener("click", () => $("#tryonReportDialog")?.close());
  $("#tryonReportSubmit")?.addEventListener("click", submitTryOnReport);

  pickOtherBtn?.addEventListener("click", () => {
    $("#tryonCatalogPanel")?.scrollIntoView({ behavior: canAnimate() ? "smooth" : "auto", block: "start" });
  });

  compareRange?.addEventListener("input", (event) => {
    setTryOnCompareSplit(event.target.value);
  });

  $("#tryonFaceLockToggle")?.addEventListener("change", (event) => {
    tryonState.faceLockEnabled = Boolean(event.target.checked);
    updateFaceLockDisplay();
  });

  shopLink?.addEventListener("click", (event) => {
    const productId = shopLink.dataset.productId;
    const colorId = shopLink.dataset.colorId;
    if (!productId) return;
    event.preventDefault();
    event.stopPropagation();
    if (colorId) selectedProductColors.set(productId, colorId);
    setProductFilter("all");
    navigateTo("menu");
    window.setTimeout(() => openProductDialog(productId), 120);
  });

  renderTryOnProducts();
}

/* ============================================================
   HIỆU ỨNG ĐỘNG BỔ SUNG
   ============================================================ */

/* Thanh tiến độ cuộn ở đầu trang */
function initScrollProgress() {
  const bar = $("#scrollProgress");
  if (!bar) return;
  let frame = 0;

  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  window.addEventListener("hashchange", () => window.setTimeout(request, 80));
  update();
}

/* Nút: hút nhẹ về phía con trỏ (chuột) và gợn sóng khi bấm */
function initButtonEffects() {
  const MAGNET = ".btn--primary, .btn--xl, .nav-cta, .showcase-link";
  const RIPPLE = ".btn, .nav-cta, .newsletter__submit";
  const isDisabled = (el) => el.disabled || el.getAttribute("aria-disabled") === "true";

  /* Gợn sóng */
  document.addEventListener("pointerdown", (event) => {
    if (!canAnimate() || event.button > 0) return;
    const host = event.target.closest?.(RIPPLE);
    if (!host || isDisabled(host)) return;

    if (!host.dataset.fxRipple) {
      host.dataset.fxRipple = "1";
      if (getComputedStyle(host).position === "static") host.style.position = "relative";
      host.style.overflow = "hidden";
    }

    const rect = host.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const size = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y)) * 2;

    const ripple = document.createElement("span");
    ripple.className = "fx-ripple";
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    host.append(ripple);
  });

  /* Hút theo chuột: chỉ khi có chuột thật và người dùng không tắt chuyển động */
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const STRENGTH = 0.28;
  const MAX_SHIFT = 12;
  const items = new Map();
  let frame = 0;

  const tick = () => {
    frame = 0;
    let busy = false;
    items.forEach((s, el) => {
      s.x += (s.tx - s.x) * 0.2;
      s.y += (s.ty - s.y) * 0.2;
      const settled = Math.abs(s.tx - s.x) < 0.05 && Math.abs(s.ty - s.y) < 0.05;
      if (settled && s.tx === 0 && s.ty === 0) {
        el.style.translate = "";
        items.delete(el);
        return;
      }
      el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
      if (!settled) busy = true;
    });
    if (busy) frame = requestAnimationFrame(tick);
  };
  const start = () => { if (!frame) frame = requestAnimationFrame(tick); };
  const releaseAll = (except) => {
    items.forEach((s, el) => {
      if (el === except) return;
      s.tx = 0;
      s.ty = 0;
    });
  };

  document.addEventListener("pointermove", (event) => {
    if (!canAnimate() || event.pointerType !== "mouse") return;
    const el = event.target.closest?.(MAGNET);
    if (!el || isDisabled(el)) {
      if (items.size) { releaseAll(null); start(); }
      return;
    }
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const clamp = (v) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, v));
    let s = items.get(el);
    if (!s) {
      s = { x: 0, y: 0, tx: 0, ty: 0 };
      items.set(el, s);
    }
    /* rect đã gồm phần dịch hiện tại, nên bù lại để không bị dao động */
    s.tx = clamp((dx + s.x) * STRENGTH);
    s.ty = clamp((dy + s.y) * STRENGTH);
    releaseAll(el);
    start();
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => {
    releaseAll(null);
    start();
  });
}

/* Bốn bước: đường nối vẽ dần theo vị trí cuộn, số sáng lên lần lượt */
function initHowProgress() {
  const grid = $(".how-grid");
  if (!grid) return;
  const cards = $$(".how-card", grid);
  if (!cards.length) return;

  const setCard = (card, fill) => {
    if (card._fill === fill) return;
    card._fill = fill;
    card.style.setProperty("--fill", fill);
    card.classList.toggle("is-lit", fill > 0.02);
  };

  if (!canAnimate()) {
    cards.forEach((card) => setCard(card, 1));
    return;
  }

  let frame = 0;
  let columns = 4;
  const measure = () => {
    columns = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(" ").length);
  };

  const update = () => {
    frame = 0;
    if (!grid.getClientRects().length) return;
    const viewport = window.innerHeight;
    const gridTop = grid.getBoundingClientRect().top;
    cards.forEach((card, i) => {
      /* offsetTop không bị ảnh hưởng bởi hiệu ứng reveal đang trượt */
      const top = gridTop + card.offsetTop + 40;
      const raw = (viewport * 0.86 - top) / (viewport * 0.22) - (i % columns) * 0.3;
      setCard(card, Math.round(Math.min(1, Math.max(0, raw)) * 1000) / 1000);
    });
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };

  measure();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", () => { measure(); request(); });
  window.addEventListener("hashchange", () => window.setTimeout(request, 120));
  update();
}

/* Thẻ mẫu tóc nghiêng 3D nhẹ theo chuột, ánh sáng chạy theo con trỏ */
function initCardTilt() {
  const grid = $("#featuredProductGrid");
  if (!grid || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const MAX_TILT = 7;

  grid.addEventListener("pointermove", (event) => {
    if (!canAnimate() || event.pointerType !== "mouse") return;
    const card = event.target.closest?.(".product-card");
    if (!card || !grid.contains(card)) return;
    const rect = card.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    card.style.setProperty("--ry", `${((px - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
    card.style.setProperty("--rx", `${(-(py - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    card.classList.add("is-tilting");
  }, { passive: true });

  grid.addEventListener("pointerout", (event) => {
    const card = event.target.closest?.(".product-card");
    if (!card || card.contains(event.relatedTarget)) return;
    card.classList.remove("is-tilting");
  });
}

/* Bài thơ: từng từ đậm dần theo vị trí cuộn, dòng đang đọc ánh sắc hồng,
   sợi chỉ bên trái dài ra cùng một hạt sáng chạy theo dòng mới nhất */
function initPoemFocus() {
  const poem = $("#poem");
  if (!poem || !canAnimate()) return;
  const lines = $$(".poem__line", poem);
  if (!lines.length) return;

  /* Tách mỗi dòng thành các từ để mỗi từ tự tính độ đậm */
  lines.forEach((line) => {
    const words = line.textContent.trim().split(/\s+/);
    line.setAttribute("aria-label", words.join(" "));
    line.textContent = "";
    line.style.setProperty("--wn", String(words.length));
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "poem__word";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--wi", String(index));
      span.textContent = word;
      line.append(span);
      if (index < words.length - 1) line.append(document.createTextNode(" "));
    });
  });

  poem.classList.add("is-live");
  poem.closest(".poem-section")?.classList.add("is-live");

  const state = lines.map(() => -1);
  let lastBead = -1;
  let frame = 0;

  const update = () => {
    frame = 0;
    if (!poem.getClientRects().length) return;
    const viewport = window.innerHeight;
    const poemTop = poem.getBoundingClientRect().top;

    /* Đọc toàn bộ vị trí trước, rồi mới ghi để tránh giật layout */
    const rows = lines.map((line) => {
      const rect = line.getBoundingClientRect();
      return { line, mid: rect.top + rect.height / 2 };
    });

    const startAt = viewport * 0.86;
    const finishAt = viewport * 0.6;
    let lastStarted = -1;
    let beadY = 0;

    rows.forEach((row, index) => {
      const progress = Math.min(1, Math.max(0, (startAt - row.mid) / (startAt - finishAt)));
      const rounded = Math.round(progress * 500) / 500;
      if (state[index] !== rounded) {
        state[index] = rounded;
        row.line.style.setProperty("--p", String(rounded));
      }
      if (rounded > 0.02) {
        lastStarted = index;
        beadY = row.mid - poemTop;
      }
    });

    rows.forEach((row, index) => {
      row.line.classList.toggle("is-current", index === lastStarted && row.mid > viewport * 0.25);
    });

    const bead = Math.round(beadY);
    if (bead !== lastBead) {
      lastBead = bead;
      poem.style.setProperty("--bead", `${Math.max(0, bead)}px`);
    }
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  window.addEventListener("hashchange", () => window.setTimeout(request, 120));
  update();
}

/* Hoa rơi nhẹ ở phần "Bắt đầu" khi cuộn tới */
function createPetal(colors, index) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.setProperty("--s", `${7 + Math.random() * 8}px`);
  petal.style.setProperty("--c", colors[index % colors.length]);
  return petal;
}

function initFinalPetals() {
  const host = $("#finalPetals");
  if (!host || !canAnimate() || !("IntersectionObserver" in window)) return;
  const colors = ["var(--accent)", "var(--accent-soft)", "#F5D3BE"];
  const MAX_PETALS = 12;
  let timer = 0;
  let count = 0;

  const spawn = () => {
    if (document.hidden || host.childElementCount >= MAX_PETALS) return;
    const petal = createPetal(colors, count += 1);
    petal.style.setProperty("--x", `${3 + Math.random() * 94}%`);
    petal.style.setProperty("--dur", `${6.5 + Math.random() * 3.5}s`);
    petal.style.setProperty("--drift", `${-60 + Math.random() * 120}px`);
    petal.style.setProperty("--rot", `${140 + Math.random() * 320}deg`);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
    host.append(petal);
  };

  new IntersectionObserver(([entry]) => {
    window.clearInterval(timer);
    timer = 0;
    if (!entry.isIntersecting) return;
    spawn();
    timer = window.setInterval(spawn, 900);
  }, { threshold: 0.15 }).observe(host.closest(".final-cta") || host);
}

/* Ô đăng ký bản tin: kiểm tra email, lưu trên trình duyệt và rắc hoa khi thành công */
const NEWSLETTER_KEY = "tocmay.newsletter";

function burstPetals(container) {
  if (!container || !canAnimate()) return;
  const colors = ["var(--accent)", "var(--accent-soft)", "#F5D3BE"];
  for (let i = 0; i < 24; i += 1) {
    const petal = createPetal(colors, i);
    petal.classList.add("petal--burst");
    petal.style.setProperty("--x", `${35 + Math.random() * 30}%`);
    petal.style.setProperty("--bx", `${-170 + Math.random() * 340}px`);
    petal.style.setProperty("--by", `${-(70 + Math.random() * 170)}px`);
    petal.style.setProperty("--rot", `${-260 + Math.random() * 520}deg`);
    petal.style.setProperty("--dur", `${1.1 + Math.random() * 0.9}s`);
    petal.style.setProperty("--delay", `${Math.random() * 0.15}s`);
    petal.addEventListener("animationend", () => petal.remove(), { once: true });
    container.append(petal);
  }
}

function initNewsletter() {
  const form = $("#newsletterForm");
  const input = $("#newsletterEmail");
  const status = $("#newsletterStatus");
  if (!form || !input || !status) return;
  const burst = $(".newsletter__burst", form);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setState = (kind, message) => {
    form.classList.remove("is-error", "is-success");
    if (kind) {
      void form.offsetWidth; /* chạy lại hiệu ứng rung nếu lỗi lặp lại */
      form.classList.add(kind === "error" ? "is-error" : "is-success");
    }
    status.textContent = message;
    input.setAttribute("aria-invalid", String(kind === "error"));
  };

  input.addEventListener("input", () => {
    if (form.classList.contains("is-error")) setState("", "");
  });

  const submitBtn = $(".newsletter__submit", form);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = input.value.trim().toLowerCase();

    if (!email) {
      setState("error", "Bạn nhập email giúp tụi mình nhé.");
      input.focus();
      return;
    }
    if (!emailPattern.test(email)) {
      setState("error", "Email chưa đúng định dạng, ví dụ: ten@gmail.com.");
      input.focus();
      return;
    }

    let list = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || "[]");
      if (Array.isArray(parsed)) list = parsed;
    } catch (error) {
      list = [];
    }

    if (list.some((item) => item && item.email === email)) {
      setState("success", "Email này đã đăng ký rồi, cảm ơn bạn!");
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setState("error", data.error || "Chưa gửi được, bạn thử lại sau nhé.");
        return;
      }
    } catch (error) {
      setState("error", "Không kết nối được máy chủ, bạn thử lại sau nhé.");
      return;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }

    list.push({ email, at: new Date().toISOString() });
    try {
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(list));
    } catch (error) {
      /* Không lưu được: vẫn báo thành công để không làm khách bối rối. */
    }

    input.value = "";
    setState("success", "Cảm ơn bạn! Tụi mình đã ghi nhận email của bạn.");
    burstPetals(burst);
  });
}

/* Tiêu đề các mục trang chủ: tách thành từng chữ, hiện lần lượt từ mờ sang rõ khi cuộn tới.
   Phần <em> giữ nguyên một khối để không làm hỏng hiệu ứng ánh chữ. */
function initTitleWords() {
  if (!canAnimate() || !("IntersectionObserver" in window)) return;
  const titles = $$("#route-about .section-title:not(.reveal), #route-menu .section-title:not(.reveal)");
  if (!titles.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-words-in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  titles.forEach((title) => {
    let wordIndex = 0;
    Array.from(title.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            fragment.append(part);
            return;
          }
          const word = document.createElement("span");
          word.className = "title-word";
          word.style.setProperty("--wi", wordIndex++);
          word.textContent = part;
          fragment.append(word);
        });
        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== "BR") {
        node.classList.add("title-word", "title-word--em");
        node.style.setProperty("--wi", wordIndex++);
      }
    });
    title.classList.add("has-words");
    observer.observe(title);
  });
}

/* Chữ chạy ngẫu nhiên rồi dừng đúng nội dung (dùng cho nhãn "01 / CHĂM SÓC") */
function scrambleText(element, delay = 0) {
  const finalText = element.textContent;
  const pool = "ABCDEGHIKLMNOPQRSTUVXY0123456789";
  const STEPS = 16;
  element.setAttribute("aria-label", finalText);
  window.setTimeout(() => {
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      const settled = Math.floor((step / STEPS) * finalText.length);
      element.textContent = Array.from(finalText).map((char, i) => (
        i < settled || /[\s/]/.test(char) ? char : pool[Math.floor(Math.random() * pool.length)]
      )).join("");
      if (step >= STEPS) {
        window.clearInterval(timer);
        element.textContent = finalText;
        element.removeAttribute("aria-label");
      }
    }, 45);
  }, delay);
}

/* Thẻ mẹo nhỏ: trượt lên lần lượt, nhãn số chạy chữ khi cuộn tới */
function initJournalCards() {
  const grid = $(".journal-grid");
  if (!grid || !canAnimate() || !("IntersectionObserver" in window)) return;
  grid.classList.add("is-armed");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      grid.classList.add("is-in");
      $$(".journal-card__index", grid).forEach((label, i) => scrambleText(label, 180 + i * 140));
      observer.disconnect();
    });
  }, { threshold: 0.25 });
  observer.observe(grid);
}

/* Nút lên đầu trang: hiện sau khi cuộn quá một màn hình, viền tròn chạy theo tiến độ cuộn */
function initBackToTop() {
  const button = document.createElement("button");
  button.className = "to-top";
  button.type = "button";
  button.setAttribute("aria-label", "Lên đầu trang");
  button.innerHTML = `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle class="to-top__track" cx="24" cy="24" r="21"></circle>
      <circle class="to-top__bar" cx="24" cy="24" r="21" pathLength="100"></circle>
    </svg>
    <b aria-hidden="true">↑</b>`;
  document.body.append(button);

  let frame = 0;
  const update = () => {
    frame = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    button.style.setProperty("--to-top-off", (100 - progress * 100).toFixed(2));
    button.classList.toggle("is-shown", window.scrollY > window.innerHeight * 1.1);
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };

  button.addEventListener("click", () => {
    if (canAnimate()) {
      smoothCurrent = window.scrollY;
      smoothTarget = 0;
      startSmoothScroll();
    } else {
      scrollInstant(0);
    }
  });

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
}

/* Chân trang "kéo rèm": khối tối được ghim ở đáy màn hình (position: fixed) và
   chỉ lộ ra trong khung .footer-curtain (clip-path), nên nội dung trang trượt lên
   như kéo rèm. Chỉ bật khi nội dung khối tối vừa một màn hình. */
function initFooterReveal() {
  const footer = $("#siteFooter");
  const curtain = $("#footerCurtain");
  const panel = $("#footerPanel");
  if (!footer || !curtain || !panel) return;
  const stage = $(".footer-stage", panel);
  const body = panel.lastElementChild;

  /* Khối tối chỉ cao vừa nội dung, không phủ kín màn hình. */
  let frame = 0;
  const fit = () => {
    frame = 0;
    const natural = (parseFloat(getComputedStyle(stage).minHeight) || 0) + body.offsetHeight;
    const on = body.offsetHeight > 0 && natural <= window.innerHeight;
    footer.classList.toggle("is-curtain", on);
    curtain.style.height = on ? `${panel.offsetHeight}px` : "";
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(fit); };

  /* Dùng phím Tab vào link chân trang khi rèm còn đóng: cuộn xuống cuối để thấy được. */
  panel.addEventListener("focusin", () => {
    if (!footer.classList.contains("is-curtain")) return;
    if (curtain.getBoundingClientRect().top <= 1) return;
    scrollInstant(document.documentElement.scrollHeight);
  });

  if ("ResizeObserver" in window) new ResizeObserver(request).observe(body);
  window.addEventListener("resize", request);
  fit();
}

function init() {
  initConfiguredImages();
  initMediaDropPreview();
  initRouting();
  initIntroScene();
  initReveal();
  initScrollProgress();
  initButtonEffects();
  initHowProgress();
  initCardTilt();
  initPoemFocus();
  initFinalPetals();
  initNewsletter();
  initFooterReveal();
  initTitleWords();
  initJournalCards();
  initBackToTop();
  initShowcase();
  initNeedsRotation();
  initHomeFrame();
  initMenu3d();
  initTearEdge();
  initEvents();
  initChatWidget();
  initFaq();
  armFirstInteractionMusic();

  /* Dựng các lựa chọn */
  restoreDesignDraft();
  renderTextureOptions();
  renderColorOptions();
  renderSizeOptions();
  renderAccessoryOptions();
  renderLengthOptions();
  refreshChoiceUI();

  /* Dữ liệu trang */
  renderProducts();
  initMenuEffects();
  renderFeaturedProducts();
  populateContactInfo();
  initTryOn();
  initCart();

  /* Trạng thái ban đầu */
  updatePreview();
  updateReview();
  updateProgress();
  updateControls();
  updateChosenWig();
  setMusicUI(false);
  updateNavIndicator(currentRoute);

  requestScrollFrame();
}

/* ============================================================
   GIỎ HÀNG & THANH TOÁN
   Giỏ lưu ở localStorage; khi đặt hàng gửi lên /api/orders,
   máy chủ tính lại giá, lưu vào CSDL SQL và gửi email xác nhận.
   ============================================================ */
const CART_KEY = "tocmay.cart";
const CART_MAX_QTY = 10;
let cart = [];

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    cart = (Array.isArray(raw) ? raw : [])
      .filter((item) => item && PRODUCTS.some((p) => p.id === item.id))
      .map((item) => ({
        id: item.id,
        color: typeof item.color === "string" ? item.color : "",
        qty: Math.max(1, Math.min(CART_MAX_QTY, Number(item.qty) || 1))
      }));
  } catch (error) {
    cart = [];
  }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (error) { /* bỏ qua */ }
}

function cartLines() {
  return cart.map((item, index) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    const color = item.color ? COLORS.find((c) => c.id === item.color) : null;
    return {
      index,
      product,
      colorName: color ? color.name : "",
      qty: item.qty,
      lineTotal: product.price * item.qty
    };
  });
}

function cartTotals() {
  const subtotal = cartLines().reduce((sum, line) => sum + line.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

function addToCart(product, colorId) {
  if (!product) return;
  const color = product.type === "care" ? "" : (colorId || product.colors?.[0] || "");
  const existing = cart.find((item) => item.id === product.id && item.color === color);
  if (existing) existing.qty = Math.min(CART_MAX_QTY, existing.qty + 1);
  else cart.push({ id: product.id, color, qty: 1 });
  saveCart();
  renderCart();
  const btn = $("#cartOpenBtn");
  if (btn) {
    btn.classList.remove("is-bump");
    void btn.offsetWidth;
    btn.classList.add("is-bump");
  }
}

function syncDialogOpenClass() {
  const anyOpen = ["#productDialog", "#cartDrawer", "#checkoutDialog"].some((sel) => $(sel)?.open);
  document.body.classList.toggle("dialog-open", anyOpen);
}

function renderCart() {
  const lines = cartLines();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const totals = cartTotals();

  const badge = $("#cartCount");
  if (badge) {
    badge.textContent = count > 99 ? "99+" : String(count);
    badge.hidden = count === 0;
  }
  $("#cartOpenBtn")?.setAttribute("aria-label", count ? `Mở giỏ hàng (${count} sản phẩm)` : "Mở giỏ hàng");
  const title = $("#cartTitle");
  if (title) title.textContent = count ? `Giỏ hàng (${count})` : "Giỏ hàng";

  const list = $("#cartList");
  if (list) {
    list.innerHTML = lines.map((line) => `
      <li class="cart-item">
        <img class="cart-item__img" src="${escapeHTML(line.product.image)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
        <div>
          <p class="cart-item__name">${escapeHTML(line.product.name)}</p>
          <p class="cart-item__meta">${escapeHTML(line.colorName ? "Màu: " + line.colorName : (line.product.careSize || line.product.careType || ""))}</p>
          <p class="cart-item__meta">${formatMoney(line.product.price)}</p>
          <div class="qty" role="group" aria-label="Số lượng ${escapeHTML(line.product.name)}">
            <button type="button" data-cart-dec="${line.index}" aria-label="Giảm số lượng" ${line.qty <= 1 ? "disabled" : ""}>−</button>
            <output aria-live="polite">${line.qty}</output>
            <button type="button" data-cart-inc="${line.index}" aria-label="Tăng số lượng" ${line.qty >= CART_MAX_QTY ? "disabled" : ""}>+</button>
          </div>
        </div>
        <div>
          <p class="cart-item__price">${formatMoney(line.lineTotal)}</p>
          <button class="cart-item__remove" type="button" data-cart-remove="${line.index}">Xoá</button>
        </div>
      </li>
    `).join("");
  }

  const empty = !lines.length;
  $("#cartEmpty").hidden = !empty;
  $("#cartFoot").hidden = empty;
  $("#cartSubtotal").textContent = formatMoney(totals.subtotal);
  $("#cartShipping").textContent = totals.shipping === 0 ? "Miễn phí" : formatMoney(totals.shipping);
  $("#cartTotal").textContent = formatMoney(totals.total);
  const hint = $("#cartShipHint");
  if (hint) {
    hint.textContent = totals.subtotal >= FREE_SHIPPING_FROM
      ? "Đơn của bạn được miễn phí giao hàng."
      : `Mua thêm ${formatMoney(FREE_SHIPPING_FROM - totals.subtotal)} để được miễn phí giao hàng.`;
  }
}

function openCart() {
  closeProductDialog({ instant: true });
  renderCart();
  const drawer = $("#cartDrawer");
  if (drawer && !drawer.open) drawer.showModal();
  syncDialogOpenClass();
}

function closeCart() {
  const drawer = $("#cartDrawer");
  if (drawer?.open) drawer.close();
  syncDialogOpenClass();
}

function renderCheckoutSummary() {
  const totals = cartTotals();
  $("#checkoutItems").innerHTML = cartLines().map((line) => `
    <li>
      <img src="${escapeHTML(line.product.image)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <div>${escapeHTML(line.product.name)} × ${line.qty}${line.colorName ? `<small>${escapeHTML(line.colorName)}</small>` : ""}</div>
      <strong>${formatMoney(line.lineTotal)}</strong>
    </li>
  `).join("");
  $("#coSubtotal").textContent = formatMoney(totals.subtotal);
  $("#coShipping").textContent = totals.shipping === 0 ? "Miễn phí" : formatMoney(totals.shipping);
  $("#coTotal").textContent = formatMoney(totals.total);
}

function openCheckout() {
  if (!cart.length) return;
  closeCart();
  renderCheckoutSummary();
  $("#checkoutForm").hidden = false;
  $("#checkoutDone").hidden = true;
  $("#checkoutTitle").textContent = "Thanh toán";
  $("#checkoutError").textContent = "";
  const dialog = $("#checkoutDialog");
  if (dialog && !dialog.open) dialog.showModal();
  syncDialogOpenClass();
  window.setTimeout(() => $("#coName")?.focus(), 60);
}

function closeCheckout() {
  const dialog = $("#checkoutDialog");
  if (dialog?.open) dialog.close();
  syncDialogOpenClass();
}

const CHECKOUT_FIELDS = {
  name(value) {
    const text = value.trim();
    if (!text) return "Bạn nhập họ tên giúp tụi mình nhé.";
    if (text.length < 2) return "Tên hơi ngắn, bạn kiểm tra lại nhé.";
    return "";
  },
  phone(value) {
    const digits = normalizePhone(value);
    if (!digits) return "Bạn nhập số điện thoại để tụi mình liên hệ.";
    if (!/^(?:0\d{9,10}|\+84\d{9,10})$/.test(digits)) return "Số điện thoại chưa đúng. Ví dụ: 0912 345 678.";
    return "";
  },
  email(value) {
    const text = value.trim();
    if (!text) return "Bạn nhập email để nhận xác nhận đơn hàng.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return "Email chưa đúng. Ví dụ: ban@gmail.com.";
    return "";
  },
  address(value) {
    const text = value.trim();
    if (!text) return "Bạn nhập địa chỉ nhận hàng nhé.";
    if (text.length < 10) return "Địa chỉ cần chi tiết hơn (số nhà, đường, phường/xã…).";
    return "";
  }
};
const CHECKOUT_INPUTS = { name: "#coName", phone: "#coPhone", email: "#coEmail", address: "#coAddress" };

function setCheckoutFieldError(key, message) {
  const input = $(CHECKOUT_INPUTS[key]);
  const errorEl = $(`[data-co-error="${key}"]`);
  if (input) {
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }
  if (errorEl) errorEl.textContent = message || "";
}

function validateCheckout() {
  let firstInvalid = null;
  Object.entries(CHECKOUT_FIELDS).forEach(([key, validate]) => {
    const input = $(CHECKOUT_INPUTS[key]);
    const message = validate(input?.value || "");
    setCheckoutFieldError(key, message);
    if (message && !firstInvalid) firstInvalid = input;
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

let isPlacingOrder = false;
async function placeOrder(event) {
  event.preventDefault();
  if (isPlacingOrder || !cart.length) return;
  const errorBox = $("#checkoutError");
  errorBox.textContent = "";
  if (!validateCheckout()) return;

  const submit = $("#checkoutSubmit");
  isPlacingOrder = true;
  submit.classList.add("is-loading");
  submit.textContent = "Đang gửi đơn…";

  const payload = {
    customer: {
      name: $("#coName").value.trim(),
      phone: normalizePhone($("#coPhone").value),
      email: $("#coEmail").value.trim(),
      address: $("#coAddress").value.trim(),
      note: $("#coNote").value.trim()
    },
    items: cartLines().map((line) => ({ id: line.product.id, color: line.colorName, qty: line.qty })),
    paymentMethod: "COD"
  };

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    let data = null;
    try { data = await response.json(); } catch (error) { data = null; }
    if (!response.ok || !data?.ok) {
      if (data?.fields) Object.entries(data.fields).forEach(([key, msg]) => setCheckoutFieldError(key, msg));
      throw new Error(data?.error || "Không gửi được đơn hàng. Bạn thử lại sau ít phút nhé.");
    }

    cart = [];
    saveCart();
    renderCart();
    $("#checkoutForm").reset();
    $("#checkoutForm").hidden = true;
    $("#checkoutDone").hidden = false;
    $("#checkoutTitle").textContent = "Hoàn tất";
    $("#checkoutDoneCode").textContent = data.orderCode;
    $("#checkoutDoneTotal").textContent = formatMoney(data.total);
    const mail = $("#checkoutDoneMail");
    mail.classList.toggle("is-warn", !data.emailSent);
    mail.textContent = data.emailSent
      ? `Email xác nhận đã được gửi tới ${data.email}. Bạn kiểm tra cả hộp thư Spam/Quảng cáo nhé.`
      : "Đơn đã được lưu, nhưng hiện chưa gửi được email xác nhận. Tụi mình sẽ gọi điện xác nhận cho bạn.";
    $("#checkoutDoneTitle")?.focus();
  } catch (error) {
    const offline = error instanceof TypeError;
    errorBox.textContent = offline
      ? "Không kết nối được máy chủ. Bạn mở web bằng chay-web.bat rồi thử lại nhé."
      : error.message;
  } finally {
    isPlacingOrder = false;
    submit.classList.remove("is-loading");
    submit.textContent = "Xác nhận đặt hàng";
  }
}

function initCart() {
  loadCart();
  renderCart();

  $("#cartOpenBtn")?.addEventListener("click", openCart);
  $("#cartCheckoutBtn")?.addEventListener("click", openCheckout);
  $("#checkoutBackToCart")?.addEventListener("click", () => { closeCheckout(); openCart(); });
  $("#checkoutForm")?.addEventListener("submit", placeOrder);

  $("#cartDrawer")?.addEventListener("click", (event) => {
    const drawer = event.currentTarget;
    if (event.target === drawer) { closeCart(); return; }
    if (event.target.closest("[data-cart-close]")) { closeCart(); return; }
    const inc = event.target.closest("[data-cart-inc]");
    const dec = event.target.closest("[data-cart-dec]");
    const remove = event.target.closest("[data-cart-remove]");
    if (inc) cart[Number(inc.dataset.cartInc)].qty = Math.min(CART_MAX_QTY, cart[Number(inc.dataset.cartInc)].qty + 1);
    else if (dec) cart[Number(dec.dataset.cartDec)].qty = Math.max(1, cart[Number(dec.dataset.cartDec)].qty - 1);
    else if (remove) cart.splice(Number(remove.dataset.cartRemove), 1);
    else return;
    saveCart();
    renderCart();
  });

  $("#checkoutDialog")?.addEventListener("click", (event) => {
    if (event.target === event.currentTarget || event.target.closest("[data-checkout-close]")) closeCheckout();
  });

  ["#cartDrawer", "#checkoutDialog"].forEach((sel) => {
    $(sel)?.addEventListener("close", syncDialogOpenClass);
  });

  Object.entries(CHECKOUT_INPUTS).forEach(([key, sel]) => {
    $(sel)?.addEventListener("input", () => setCheckoutFieldError(key, ""));
  });

  /* Đồng bộ giỏ giữa nhiều tab đang mở */
  window.addEventListener("storage", (event) => {
    if (event.key === CART_KEY) { loadCart(); renderCart(); }
  });
}

/* Chỉnh sửa sản phẩm từ trang admin (giá, tên, mô tả, ẩn) lưu ở Redis, lấy qua /api/products.
   Áp ngay từ bản lưu cache để không chậm trang; tải bản mới ở nền rồi vẽ lại menu nếu có thay đổi. */
const PRODUCT_BASE = new Map(PRODUCTS.map((p) => [p.id, { ...p }]));
const PRODUCT_OVERRIDE_KEY = "tm_product_overrides";
function applyProductOverrides(overrides) {
  const list = [];
  PRODUCT_BASE.forEach((base, id) => {
    const o = overrides?.[id];
    if (o?.hidden) return;
    const live = PRODUCTS.find((p) => p.id === id) || { ...base };
    Object.assign(live, base);
    if (o) {
      if (Number.isFinite(o.price)) live.price = o.price;
      if (o.name) live.name = o.name;
      if (o.description) live.description = o.description;
    }
    list.push(live);
  });
  PRODUCTS.splice(0, PRODUCTS.length, ...list);
}
try {
  const cached = JSON.parse(localStorage.getItem(PRODUCT_OVERRIDE_KEY) || "null");
  if (cached) applyProductOverrides(cached);
} catch { /* bỏ qua cache hỏng */ }
async function refreshProductOverrides() {
  try {
    const res = await fetch("/api/products", { signal: AbortSignal.timeout(6000) });
    if (!res.ok) return;
    const { overrides } = await res.json();
    const next = JSON.stringify(overrides || {});
    if (next === (localStorage.getItem(PRODUCT_OVERRIDE_KEY) || "{}")) return;
    localStorage.setItem(PRODUCT_OVERRIDE_KEY, next);
    applyProductOverrides(overrides);
    if (typeof renderProducts === "function") renderProducts();
  } catch { /* chạy local hoặc mất mạng: dùng danh mục gốc */ }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => { init(); refreshProductOverrides(); });
} else {
  init();
  refreshProductOverrides();
}
