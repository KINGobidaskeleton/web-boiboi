/* ẢNH: giữ đúng cấu trúc thư mục để nhóm dễ thay.
   Ảnh thiếu sẽ tự hiện khung be kèm tên file, không làm vỡ giao diện. */
const IMAGE_CONFIG = {
  hero: {
    // Thả ảnh nền banner vào đúng đường dẫn này khi đã sẵn sàng.
    background: "images/hero/hero-background.jpg"
  },
  about: {
    story: "images/about/about-story.jpg",
    store: "images/about/about-store.jpg"
  },
  menu: {
    wig01: "images/menu/wig-01.jpg",
    wig02: "images/menu/wig-02.jpg",
    wig03: "images/menu/wig-03.jpg",
    wig04: "images/menu/wig-04.jpg",
    wig05: "images/menu/wig-05.jpg",
    wig06: "images/menu/wig-06.jpg",
    wig07: "images/menu/wig-07.jpg",
    wig08: "images/menu/wig-08.jpg",
    wig09: "images/menu/wig-09.jpg",
    wig10: "images/menu/wig-10.jpg"
  },
  /* Ảnh xem trước theo tổ hợp `${gender}-${length}-${texture}` — lớp dự phòng.
     Khung xem trước ưu tiên bộ ảnh AI dùng chung trong images/design/
     (xem DESIGN_IMAGE_SET); thiếu ảnh AI mới quay về ánh xạ này. */
  design: {
    "female-short-straight": "images/menu/wig-03.png",
    "female-short-wavy": "images/menu/wig-03.png",
    "female-short-curly": "images/menu/wig-03.png",
    "female-short-wave": "images/menu/wig-03.png",
    "female-medium-straight": "images/menu/wig-02.png",
    "female-medium-wavy": "images/menu/wig-02.png",
    "female-medium-curly": "images/menu/wig-02.png",
    "female-medium-wave": "images/menu/wig-02.png",
    "female-long-straight": "images/menu/wig-04.png",
    "female-long-wavy": "images/menu/wig-01.jpg",
    "female-long-curly": "images/menu/wig-01.jpg",
    "female-long-wave": "images/menu/wig-01.jpg",
    "female-thin-straight": "images/menu/wig-03.png",
    "female-thin-wavy": "images/menu/wig-03.png",
    "female-thin-curly": "images/menu/wig-03.png",
    "female-thin-wave": "images/menu/wig-03.png",
    "male-short-straight": "images/menu/wig-05.png",
    "male-short-wavy": "images/menu/wig-05.png",
    "male-short-curly": "images/menu/wig-05.png",
    "male-short-wave": "images/menu/wig-05.png",
    "male-medium-straight": "images/menu/wig-05.png",
    "male-medium-wavy": "images/menu/wig-05.png",
    "male-medium-curly": "images/menu/wig-05.png",
    "male-medium-wave": "images/menu/wig-05.png",
    "male-long-straight": "images/menu/wig-05.png",
    "male-long-wavy": "images/menu/wig-05.png",
    "male-long-curly": "images/menu/wig-05.png",
    "male-long-wave": "images/menu/wig-05.png",
    "male-thin-straight": "images/menu/wig-05.png",
    "male-thin-wavy": "images/menu/wig-05.png",
    "male-thin-curly": "images/menu/wig-05.png",
    "male-thin-wave": "images/menu/wig-05.png"
  }
};

/* DANH MỤC TÓC CÓ SẴN — thêm/sửa sản phẩm trực tiếp trong mảng này. */
const PRODUCTS = [
  {
    id: "wig-01",
    name: "Mây Chiều",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "long"],
    description: "Tóc dài qua vai uốn sóng lớn mềm mại, mái thưa tự nhiên, hợp mặt tròn và vuông.",
    price: 2490000,
    length: "Dài",
    lengthId: "long",
    texture: "Uốn sóng",
    textureId: "wave",
    material: "Tóc thật, sợi mềm mượt; lớp lót cotton êm.",
    colors: ["chestnut", "honey", "plumBrown"],
    cardColors: ["chestnut", "honey", "plumBrown"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig01,
    imageCount: 4,
    imageAspect: "1 / 1",
    featured: true
  },
  {
    id: "wig-02",
    name: "Hạt Dẻ",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "long"],
    description: "Tóc dài thẳng mượt tỉa layer, đuôi cụp nhẹ, mái thưa tự nhiên.",
    price: 2190000,
    length: "Dài",
    lengthId: "long",
    texture: "Thẳng",
    textureId: "straight",
    material: "Sợi mềm, ít đường may, phù hợp da đầu nhạy cảm.",
    colors: ["brownDark", "chestnut", "black"],
    cardColors: ["brownDark", "chestnut", "black"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig02,
    imageCount: 4,
    imageAspect: "1 / 1",
    featured: true
  },
  {
    id: "wig-03",
    name: "Sương Mai",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "long"],
    description: "Tóc dài qua ngực uốn sóng lớn bồng bềnh, rẽ ngôi giữa, ôm nhẹ gương mặt.",
    price: 1690000,
    length: "Dài",
    lengthId: "long",
    texture: "Uốn sóng",
    textureId: "wave",
    material: "Sợi mềm mảnh, lớp lót cotton thoáng khí.",
    colors: ["black", "brownDark", "silver"],
    cardColors: ["black", "brownDark", "silver"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig03,
    imageCount: 3,
    imageAspect: "1 / 1"
  },
  {
    id: "wig-04",
    name: "Gió Nhẹ",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "short"],
    description: "Tóc bob ngắn tỉa layer, đuôi lật phồng nhẹ, rẽ ngôi giữa ôm gọn gương mặt.",
    price: 2690000,
    length: "Ngắn",
    lengthId: "short",
    texture: "Thẳng",
    textureId: "straight",
    material: "Sợi tơ phồng, sợi mảnh nhẹ, dễ sấy tạo phồng tự nhiên.",
    colors: ["black", "brownDark"],
    cardColors: ["black", "brownDark"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc", "Túi bảo quản", "Móc treo tóc"],
    image: IMAGE_CONFIG.menu.wig04,
    imageCount: 3,
    imageAspect: "1 / 1",
    featured: true
  },
  {
    id: "wig-05",
    name: "Mưa Nhỏ",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "long"],
    description: "Tóc dài thẳng mượt tự nhiên, mái thưa mỏng nhẹ, ôm gọn gương mặt.",
    price: 1890000,
    length: "Dài",
    lengthId: "long",
    texture: "Thẳng",
    textureId: "straight",
    material: "Sợi mềm, lớp lót thoáng, dây điều chỉnh êm.",
    colors: ["black", "brownDark"],
    cardColors: ["black", "brownDark"],
    accessories: ["Kẹp tóc ngọc trai", "Khăn turban mềm"],
    image: IMAGE_CONFIG.menu.wig05,
    imageCount: 4,
    imageAspect: "1 / 1"
  },
  {
    id: "wig-07",
    name: "Nắng Sớm",
    gender: "female",
    genderLabel: "Nữ",
    labels: ["Nữ"],
    tags: ["female", "short"],
    description: "Tóc bob ngắn uốn sóng nhẹ, mái thưa tự nhiên, trẻ trung và mềm mại.",
    price: 1790000,
    length: "Ngắn",
    lengthId: "short",
    texture: "Uốn sóng",
    textureId: "wave",
    material: "Sợi tóc tổng hợp, tạo nếp nhẹ.",
    colors: ["brownDark", "black", "silver"],
    cardColors: ["brownDark", "black", "silver"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc", "Túi bảo quản", "Móc treo tóc"],
    image: IMAGE_CONFIG.menu.wig07,
    imageCount: 3,
    imageAspect: "1 / 1"
  },
  {
    id: "wig-08",
    name: "Bình Yên",
    gender: "male",
    genderLabel: "Nam",
    labels: ["Nam"],
    tags: ["male", "short"],
    description: "Tóc nam ngắn layer tỉa lớp bằng tóc thật, mái thưa mỏng nhẹ, trẻ trung và gọn gàng.",
    price: 1490000,
    length: "Ngắn",
    lengthId: "short",
    texture: "Thẳng",
    textureId: "straight",
    material: "Tóc thật, sợi mềm mượt và tự nhiên.",
    colors: ["black", "brownDark", "silver"],
    cardColors: ["black", "brownDark", "silver"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig08,
    imageCount: 4,
    imageAspect: "1 / 1"
  },
  {
    id: "wig-09",
    name: "An Nhiên",
    gender: "male",
    genderLabel: "Nam",
    labels: ["Nam"],
    tags: ["male", "short"],
    description: "Tóc nam bán trọc xoăn lọn bồng bềnh, phủ tóc mỏng nhẹ tự nhiên, trẻ trung và thoải mái cả ngày.",
    price: 1390000,
    length: "Bán trọc",
    lengthId: "thin",
    texture: "Xoăn lọn",
    textureId: "curly",
    material: "Tóc thật, sợi mềm mượt và tự nhiên.",
    colors: ["black", "brownDark"],
    cardColors: ["black", "brownDark"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig09,
    imageCount: 4,
    imageAspect: "3 / 4"
  },
  {
    id: "wig-10",
    name: "Mây Hồng",
    gender: "male",
    genderLabel: "Nam",
    labels: ["Nam"],
    tags: ["male", "short"],
    description: "Tóc nam ngắn uốn sóng nhẹ, phồng tự nhiên trên đỉnh, vuốt lệch trẻ trung và lịch lãm.",
    price: 2290000,
    length: "Ngắn",
    lengthId: "short",
    texture: "Xoăn nhẹ",
    textureId: "wavy",
    material: "Tóc thật, sợi mềm mượt và tự nhiên.",
    colors: ["roseAsh", "plumBrown", "wine"],
    cardColors: ["roseAsh", "plumBrown", "wine"],
    accessories: ["Lược gỡ rối", "Lưới đội tóc"],
    image: IMAGE_CONFIG.menu.wig10,
    imageCount: 4,
    imageAspect: "3 / 4"
  },
  {
    id: "care-shampoo-01",
    type: "care",
    name: "Gội Dịu",
    genderLabel: "Chăm sóc tóc",
    labels: ["Chăm sóc tóc"],
    tags: ["care"],
    description: "Dầu gội dịu nhẹ · 250 ml. Làm sạch êm dịu da đầu, bọt mịn không khô rít, giữ ẩm mượt tự nhiên mỗi ngày.",
    price: 159000,
    careType: "Dầu gội",
    careSize: "250 ml",
    careUse: "Làm ướt tóc, tạo bọt nhẹ rồi xả sạch.",
    careSuitable: "Dùng hằng ngày để làm sạch êm dịu, giữ ẩm mượt tự nhiên.",
    colors: [],
    accessories: [],
    image: "images/care/gentle-shampoo.jpg",
    imageCount: 4,
    imageAspect: "1 / 1"
  },
  {
    id: "care-spray-01",
    type: "care",
    name: "Mây Mượt",
    genderLabel: "Chăm sóc tóc",
    labels: ["Chăm sóc tóc"],
    tags: ["care"],
    description: "Xịt dưỡng sợi tóc · 120 ml. Cấp ẩm tức thì, giảm xơ rối, sương mịn thấm nhanh không bết dính.",
    price: 129000,
    careType: "Xịt dưỡng tóc",
    careSize: "120 ml",
    careUse: "Xịt lượng vừa đủ lên thân tóc rồi chải nhẹ.",
    careSuitable: "Phù hợp khi tóc xơ rối, cần cấp ẩm tức thì và suôn mượt nhẹ tênh.",
    colors: [],
    accessories: [],
    image: "images/care/hair-mist.jpg",
    imageCount: 4,
    imageAspect: "1 / 1"
  },
  {
    id: "care-comb-01",
    type: "care",
    name: "Chải Êm",
    genderLabel: "Chăm sóc tóc",
    labels: ["Chăm sóc tóc"],
    tags: ["care"],
    description: "Lược răng thưa chải êm. Răng bo tròn êm da đầu, gỡ rối nhẹ nhàng cả tóc ướt và khô, hạn chế kéo căng gãy rụng.",
    price: 79000,
    careType: "Lược chải tóc",
    careSize: "1 chiếc",
    careUse: "Gỡ rối nhẹ từ ngọn tóc lên.",
    careSuitable: "Phù hợp gỡ rối nhẹ nhàng cho cả tóc ướt và tóc khô.",
    colors: [],
    accessories: [],
    image: "images/care/wide-tooth-comb.jpg",
    imageCount: 4,
    imageAspect: "1 / 1"
  }
];

/* Playlist: các file nhạc có sẵn trong thư mục audio/. */
const AUDIO_TRACKS = [
  "audio/leberch-soft-piano-soft-piano-music-603947.mp3"
];

/*
  CẢNH MỞ ĐẦU:
  - Mặc định dùng cảnh SVG động bên dưới.
  - Muốn thay bằng video: thêm images/intro/intro.mp4 + ảnh poster,
    sau đó đổi enabled thành true.
  - Video sẽ tự phát, tắt tiếng, lặp. Nếu file thiếu/hỏng, SVG vẫn chạy.
*/
const INTRO_MEDIA = {
  enabled: false,
  video: "images/intro/intro.mp4",
  poster: "images/intro/intro-poster.jpg"
};

/* LIÊN HỆ — nhóm thay thông tin thật vào đây. */
const CONTACT_INFO = {
  phone: "0900 000 000",
  email: "tocmayanhdao@gmail.com",
  address: "Chỉ bán online · Giao hàng toàn quốc",
  hours: "Thứ 2 – Thứ 7 · 9:00 – 18:00",
  social: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "TikTok", href: "#" }
  ]
};

/* Ảnh lỗi/thiếu: tự thử các đuôi phổ biến trước khi hiện khung be. */
function imageSourceCandidates(src) {
  const match = String(src || "").match(/^(.*)\.(jpg|jpeg|png|webp)([?#].*)?$/i);
  if (!match) return [src];

  const [, stem, extension, suffix = ""] = match;
  const ext = extension.toLowerCase();
  const alternatives = ext === "webp"
    ? ["jpg", "png", "jpeg"]
    : ext === "png"
      ? ["webp", "jpg", "jpeg"]
      : ["webp", "png", "jpeg"];
  return [src, ...alternatives.map((next) => `${stem}.${next}${suffix}`)];
}

function resetImageSourceFallback(img, src) {
  if (!img) return;
  img.dataset.imageFallbackBase = src || "";
  img.dataset.imageFallbackIndex = "0";
  delete img.dataset.imageFallbackOriginalTried;
}

function tryImageSourceFallback(img) {
  const currentSrc = img.getAttribute("src") || "";
  const base = img.dataset.imageFallbackBase || currentSrc;
  if (!img.dataset.imageFallbackBase) resetImageSourceFallback(img, base);

  const candidates = imageSourceCandidates(base);
  const index = Number(img.dataset.imageFallbackIndex || 0);
  if (index >= candidates.length - 1) return false;

  const nextIndex = index + 1;
  img.dataset.imageFallbackIndex = String(nextIndex);
  img.src = candidates[nextIndex];
  return true;
}

window.addEventListener("error", function (event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || !img.matches("img[data-img-fallback]")) return;
  if (tryImageSourceFallback(img)) return;
  const originalSrc = img.dataset.imageFallbackOriginal;
  if (originalSrc && img.dataset.imageFallbackOriginalTried !== "1") {
    img.dataset.imageFallbackOriginalTried = "1";
    const thumb = img.closest(".gallery-thumb");
    const media = img.closest(".product-dialog__media");
    if (thumb || media) {
      const note = document.querySelector("#galleryColorNote");
      if (note) note.hidden = false;
    }
    resetImageSourceFallback(img, originalSrc);
    img.src = originalSrc;
    return;
  }
  const box = img.closest(".media");
  if (box) box.classList.add("is-missing");
  const thumb = img.closest(".gallery-thumb");
  if (thumb) thumb.classList.add("is-missing");
}, true);
