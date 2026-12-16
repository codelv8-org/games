/*
 * CodeLV8 Games — รายการเกมใน Showcase
 * เพิ่มเกมใหม่: คัดลอกหนึ่งรายการ แก้ค่า แล้ววางภาพปกที่ assets/img/games/<id>.webp
 *
 * status: "live" = เปิดให้เล่นแล้ว · "dev" = กำลังพัฒนา · "prototype" = ต้นแบบ
 * playUrl: ลิงก์เล่นจริง (ใส่เฉพาะเมื่อเปิดให้เล่นแล้ว) · ว่างไว้ได้
 * cover: พาธภาพปก · ว่างไว้ได้ (จะแสดงภาพพื้นหลังสีแทน)
 */
window.CODELV8_GAMES = [
  {
    id: "hundredroyal",
    title: "HundredRoyal",
    subtitle: "3D Cinematic Turn-Based RPG",
    genre: ["RPG", "Turn-Based"],
    status: "dev",
    featured: true,
    cover: "assets/img/games/hundredroyal.webp",
    accent: "#C9A227",
    summary:
      "RPG ผลัดตาแบบ 3v3 ที่ทุกท่าไม้ตายนำเสนอเหมือนฉากภาพยนตร์สั้น จัดทีมผู้ขับวิญญาณ ผสานพลังธาตุ และพลิกเกมด้วยการตัดสินใจทุกตา",
    highlights: [
      "ต่อสู้ผลัดตา 3 ต่อ 3 พร้อมฉากท่าไม้ตายแบบ Cinematic",
      "ระบบธาตุเสริมกัน เน้นการจัดทีมมากกว่าค่าพลังดิบ",
      "งานภาพ 3D สไตล์ Semi-realistic PBR",
    ],
    tech: ["Unity 6", "URP", "WebGL"],
    platforms: ["Web"],
    playUrl: "",
  },
  {
    id: "lotus",
    title: "Lotus",
    subtitle: "ศูนย์รวมการ์ดเกมและบอร์ดเกม",
    genre: ["Card", "Board", "Multiplayer"],
    status: "live",
    featured: false,
    cover: "assets/img/games/lotus.webp",
    accent: "#3FA68A",
    summary:
      "ลอบบี้ 3D ศาลาบัวที่ผู้เล่นเดินพบปะกัน แล้วเข้าห้องเล่นการ์ดเกมและบอร์ดเกมกับเพื่อนได้ทันทีบนเบราว์เซอร์",
    highlights: [
      "ลอบบี้ 3D ให้เดินเล่นและพบผู้เล่นคนอื่น",
      "ระบบกิลด์ เทศกาล ฉายา และกรอบ Avatar",
      "เล่นได้ทันทีบนเว็บ ไม่ต้องติดตั้ง",
    ],
    tech: ["Three.js", "Vite"],
    platforms: ["Web", "Android (กำลังพัฒนา)"],
    playUrl: "https://lotus.codelv8.com/",
  },
  {
    id: "hearthwild",
    title: "Hearthwild",
    subtitle: "บ้านกลางพงไพร",
    genre: ["Survival", "Crafting"],
    status: "prototype",
    featured: false,
    cover: "assets/img/games/hearthwild.webp",
    accent: "#D4622A",
    summary:
      "ผจญภัยเอาตัวรอดกลางป่าแบบ Low-poly เก็บไม้ หิน และวัตถุดิบ คราฟต์ของ แล้วก่อสร้างบ้านหลังแรกของคุณ",
    highlights: [
      "สำรวจป่า เก็บวัตถุดิบ และต่อสู้กับสัตว์ป่า",
      "คราฟต์เครื่องมือและก่อสร้างบ้านบนแปลงที่ดิน",
      "ภาพ 3D Low-poly โทนอบอุ่น",
    ],
    tech: ["Three.js", "Vite"],
    platforms: ["Web"],
    playUrl: "",
  },
  {
    id: "wonderwood-park",
    title: "Wonderwood Park",
    subtitle: "เกมสร้างสวนสนุก 3D",
    genre: ["Simulation", "Management"],
    status: "prototype",
    featured: false,
    cover: "assets/img/games/wonderwood-park.webp",
    accent: "#7C5CFF",
    summary:
      "เกมบริหารสวนสนุก 3 มิติ สร้างเครื่องเล่น ตั้งราคา ดูแลแขก และขยายสวนสนุกในฝันของคุณ",
    highlights: [
      "สร้างและวางเครื่องเล่นในสวนสนุก 3D",
      "ตั้งราคาและดูแลความพอใจของแขก",
      "ขยายสวนให้ใหญ่ขึ้นตามรายได้",
    ],
    tech: ["React", "Three.js", "Vite"],
    platforms: ["Web"],
    playUrl: "",
  },
];
