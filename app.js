(() => {
  "use strict";

  // Phrase collections
  const PHRASES = {
    battles: [
      "I will fight my own battles"
    ],
    signature: [
      "I love you",
      "Je t'aime",
      "Te amo",
      "मैं तुमसे प्यार करता हूँ",
      "사랑해"
    ],
    all: [
      "I Love You", "Te Amo", "Je t'aime", "मैं तुमसे प्यार करता हूँ", "Ich liebe dich",
      "Ti amo", "Eu te amo", "我爱你", "愛してる", "사랑해", "Я тебя люблю", "أحبك",
      "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను", "আমি তোমায় ভালোবাসি",
      "मी तुझ्यावर प्रेम करतो", "હું તને પ્રેમ કરું છું", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
      "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "مجھے تم سے پیار ہے",
      "Seni seviyorum", "Σ' αγαπώ", "Ik hou van jou", "Jag älskar dig", "Jeg elsker deg",
      "Jeg elsker dig", "Kocham Cię", "Miluji tě", "Szeretlek", "Te iubesc",
      "Anh yêu em", "ฉันรักคุณ", "Aku cinta kamu", "Mahal kita", "Nakupenda",
      "אני אוהב אותך", "دوستت دارم", "Я тебе кохаю", "Rakastan sinua", "我愛你",
      "Ma armastan sind", "Es mīlu tevi", "Aš tave myliu", "Te quiero", "Volim te",
      "Обичам те", "S'agapo", "Aloha au iā 'oe", "Mo nifẹ rẹ", "Ngiyakuthanda",
      "T'estimo", "Is breá liom tú", "Ek is lief vir jou"
    ],
    indian: [
      "I Love You", "मैं तुमसे प्यार करता हूँ", "मैं तुमसे प्यार करती हूँ",
      "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను", "আমি তোমায় ভালোবাসি",
      "मी तुझ्यावर प्रेम करतो", "હું તને પ્રેમ કરું છું", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
      "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "مجھے تم سے پیار ہے",
      "मुझको तुमसे प्यार है", "Main Tumse Pyaar Karta Hoon", "Tum Se Hi"
    ],
    global: [
      "I Love You", "Te Amo", "Je t'aime", "Ich liebe dich", "Ti amo", "Eu te amo",
      "Seni seviyorum", "Ik hou van jou", "Jag älskar dig", "Kocham Cię", "Te iubesc",
      "Anh yêu em", "Aku cinta kamu", "Mahal kita", "Nakupenda", "Te quiero",
      "Szeretlek", "Miluji tě", "Rakastan sinua", "Jeg elsker dig", "Volim te"
    ],
    asian: [
      "我爱你", "我愛你", "愛してる", "사랑해", "मैं तुमसे प्यार करता हूँ",
      "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను", "আমি তোমায় ভালোবাসি",
      "ฉันรักคุณ", "Anh yêu em", "Aku cinta kamu", "Mahal kita", "مجھے تم سے پیار ہے",
      "دوستت دارم", "أحبك"
    ],
    european: [
      "I Love You", "Je t'aime", "Te Amo", "Ich liebe dich", "Ti amo", "Eu te amo",
      "Я тебя люблю", "Я тебе кохаю", "Σ' αγαπώ", "Ik hou van jou", "Jag älskar dig",
      "Jeg elsker deg", "Jeg elsker dig", "Kocham Cię", "Miluji tě", "Szeretlek",
      "Te iubesc", "Rakastan sinua", "Volim te", "Обичам те", "T'estimo"
    ]
  };

  // DOM Elements
  const canvas = document.getElementById("portraitCanvas");
  const ctx = canvas.getContext("2d");
  const viewport = document.getElementById("viewport");
  const dropOverlay = document.getElementById("dropOverlay");
  const imageInput = document.getElementById("imageInput");
  const sampleBtn = document.getElementById("sampleBtn");
  const imageStatus = document.getElementById("imageStatus");
  const languageSet = document.getElementById("languageSet");
  const customTextInput = document.getElementById("customText");
  const renderModes = document.getElementById("renderModes");
  const colorModes = document.getElementById("colorModes");
  const bgModes = document.getElementById("bgModes");
  const autoRotateChk = document.getElementById("autoRotate");
  const hoverZoomChk = document.getElementById("hoverZoom");
  const holoModeChk = document.getElementById("holoMode");
  const invertDepthChk = document.getElementById("invertDepth");
  const showUnderlayChk = document.getElementById("showUnderlay");
  const assembleBtn = document.getElementById("assembleBtn");
  const resetViewBtn = document.getElementById("resetViewBtn");
  const exportBtn = document.getElementById("exportBtn");
  const ownerVerifyBtn = document.getElementById("ownerVerifyBtn");
  const ownerAuthBox = document.getElementById("ownerAuthBox");
  const ownerPassInput = document.getElementById("ownerPassInput");
  const ownerUnlockBtn = document.getElementById("ownerUnlockBtn");
  const ownerVerifierBox = document.getElementById("ownerVerifierBox");
  const verifyStegoInput = document.getElementById("verifyStegoInput");
  const stegoStatus = document.getElementById("stegoStatus");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const panelToggle = document.getElementById("panelToggle");
  const controlsPanel = document.getElementById("controlsPanel");

  const sliders = {
    density: document.getElementById("density"),
    fontSize: document.getElementById("fontSize"),
    depth: document.getElementById("depth"),
    contrast: document.getElementById("contrast"),
    brightness: document.getElementById("brightness"),
    glow: document.getElementById("glow")
  };

  const sliderVals = {
    density: document.getElementById("densityVal"),
    fontSize: document.getElementById("fontSizeVal"),
    depth: document.getElementById("depthVal"),
    contrast: document.getElementById("contrastVal"),
    brightness: document.getElementById("brightnessVal"),
    glow: document.getElementById("glowVal")
  };

  // State
  const state = {
    sourceImage: null,
    isUploadedImage: false,
    sourceAspect: 0.82,
    renderMode: "detail",
    colorMode: "original",
    bgColor: "#000000",
    language: "battles",
    customText: "",
    density: 118,
    fontScale: 0.96,
    depth: 135,
    contrast: 1.28,
    brightness: 1.06,
    glow: 6,
    autoRotate: true,
    hoverZoomEnabled: true,
    holoEnabled: true,
    invertDepth: false,
    showUnderlay: false,
    // Camera / 3D transform
    yaw: 0.14,
    pitch: -0.04,
    targetYaw: 0.14,
    targetPitch: -0.04,
    zoom: 1,
    targetZoom: 1,
    panX: 0,
    panY: 0,
    targetPanX: 0,
    targetPanY: 0,
    // Smooth cursor auto-zoom focus state (mouse only; mobile uses pinch/double-tap)
    isHovering: false,
    hoverX: 0.5,
    hoverY: 0.5,
    focusX: 0.5,
    focusY: 0.5,
    hoverScale: 1,
    targetHoverScale: 1,
    dragging: false,
    lastX: 0,
    lastY: 0,
    velYaw: 0,
    velPitch: 0,
    // Scatter/Assemble animation (0 = fully assembled, 1 = fully scattered)
    scatter: 0,
    targetScatter: 0,
    // Cached tokens representing pixels of the portrait
    tokens: [],
    projPool: [],
    sampleWidth: 0,
    sampleHeight: 0,
    worldWidth: 520,
    worldHeight: 620,
    dpr: 1,
    viewW: 800,
    viewH: 600,
    time: 0
  };

  // Single GPU-friendly sprite atlas for ultra-smooth 60-120fps rendering
  const FONT_FAMILY =
    '"Inter","Noto Sans Devanagari","Noto Sans Tamil","Noto Sans JP","Noto Sans KR","Noto Sans SC","Noto Sans Arabic",sans-serif';
  const atlasCanvas = document.createElement("canvas");
  const atlasCtx = atlasCanvas.getContext("2d");
  const ATLAS_WIDTH = 2048;
  const ATLAS_FONT_PX = 24;
  let atlasReady = false;

  // Offscreen sampling canvas
  const sampleCanvas = document.createElement("canvas");
  const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });

  // Offscreen canvases for pixel-exact Fine Detail Match mode (single seamless image)
  const detailCanvas = document.createElement("canvas");
  const detailCtx = detailCanvas.getContext("2d");
  const detailPhotoCanvas = document.createElement("canvas");
  const detailPhotoCtx = detailPhotoCanvas.getContext("2d", { willReadFrequently: true });
  // Tinted holographic echo layers for volumetric chromatic 3D parallax depth
  const holoCyanCanvas = document.createElement("canvas");
  const holoCyanCtx = holoCyanCanvas.getContext("2d");
  const holoRoseCanvas = document.createElement("canvas");
  const holoRoseCtx = holoRoseCanvas.getContext("2d");
  let detailReady = false;
  let detailTexW = 0;
  let detailTexH = 0;

  // Ambient floating holographic light motes (purely decorative, subtle)
  const holoMotes = Array.from({ length: 28 }, (_, i) => ({
    x: hash(i * 19 + 3),
    y: hash(i * 37 + 7),
    r: 0.9 + hash(i * 11) * 1.8,
    speed: 0.012 + hash(i * 23) * 0.022,
    drift: (hash(i * 41) - 0.5) * 0.015,
    cyan: i % 2 === 0,
    phase: hash(i * 53) * Math.PI * 2
  }));

  // Build a dramatic, recognizable artistic portrait on canvas for instant first-load showcase
  function createSamplePortrait() {
    const c = document.createElement("canvas");
    c.width = 640;
    c.height = 780;
    const g = c.getContext("2d");

    // Deep studio background
    const bg = g.createRadialGradient(320, 300, 40, 320, 380, 460);
    bg.addColorStop(0, "#2c1726");
    bg.addColorStop(0.55, "#110a14");
    bg.addColorStop(1, "#040308");
    g.fillStyle = bg;
    g.fillRect(0, 0, c.width, c.height);

    // Subtle rim backlight halo
    const halo = g.createRadialGradient(320, 295, 70, 320, 310, 290);
    halo.addColorStop(0, "rgba(255, 110, 150, 0.38)");
    halo.addColorStop(0.6, "rgba(200, 60, 110, 0.14)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = halo;
    g.fillRect(0, 0, c.width, c.height);

    // Hair back volume
    const hairBack = g.createRadialGradient(310, 285, 60, 320, 340, 230);
    hairBack.addColorStop(0, "#5e2a45");
    hairBack.addColorStop(0.5, "#2c1224");
    hairBack.addColorStop(1, "#0f0710");
    g.fillStyle = hairBack;
    g.beginPath();
    g.ellipse(320, 325, 178, 220, 0, 0, Math.PI * 2);
    g.fill();

    // Flowing hair strands side waves
    g.save();
    g.fillStyle = "#26101e";
    g.beginPath();
    g.moveTo(155, 290);
    g.bezierCurveTo(120, 410, 130, 560, 195, 670);
    g.lineTo(250, 640);
    g.bezierCurveTo(220, 520, 200, 410, 215, 310);
    g.closePath();
    g.fill();

    g.beginPath();
    g.moveTo(485, 290);
    g.bezierCurveTo(520, 410, 510, 560, 445, 670);
    g.lineTo(390, 640);
    g.bezierCurveTo(420, 520, 440, 410, 425, 310);
    g.closePath();
    g.fill();
    g.restore();

    // Shoulders / collarbone
    const shGrad = g.createLinearGradient(110, 560, 530, 760);
    shGrad.addColorStop(0, "#8f4e60");
    shGrad.addColorStop(0.35, "#f0b8ad");
    shGrad.addColorStop(0.65, "#cf8b86");
    shGrad.addColorStop(1, "#4d2333");
    g.fillStyle = shGrad;
    g.beginPath();
    g.moveTo(85, 780);
    g.bezierCurveTo(95, 650, 190, 595, 265, 575);
    g.lineTo(375, 575);
    g.bezierCurveTo(450, 595, 545, 650, 555, 780);
    g.closePath();
    g.fill();

    // Neck
    const neckGrad = g.createLinearGradient(265, 455, 385, 610);
    neckGrad.addColorStop(0, "#c7837f");
    neckGrad.addColorStop(0.45, "#f3bfb4");
    neckGrad.addColorStop(1, "#8c4d55");
    g.fillStyle = neckGrad;
    g.beginPath();
    g.moveTo(268, 460);
    g.lineTo(262, 590);
    g.quadraticCurveTo(320, 625, 378, 590);
    g.lineTo(372, 460);
    g.closePath();
    g.fill();

    // Soft chin shadow under jaw
    const jawShadow = g.createRadialGradient(320, 495, 18, 320, 515, 78);
    jawShadow.addColorStop(0, "rgba(70, 22, 35, 0.72)");
    jawShadow.addColorStop(1, "rgba(70, 22, 35, 0)");
    g.fillStyle = jawShadow;
    g.beginPath();
    g.ellipse(320, 505, 80, 48, 0, 0, Math.PI * 2);
    g.fill();

    // Face base
    const faceGrad = g.createRadialGradient(290, 295, 20, 320, 335, 175);
    faceGrad.addColorStop(0, "#ffe4da");
    faceGrad.addColorStop(0.42, "#f5c0b1");
    faceGrad.addColorStop(0.76, "#c9817c");
    faceGrad.addColorStop(1, "#6b3343");
    g.fillStyle = faceGrad;
    g.beginPath();
    g.moveTo(205, 285);
    g.bezierCurveTo(198, 170, 260, 130, 320, 130);
    g.bezierCurveTo(380, 130, 442, 170, 435, 285);
    g.bezierCurveTo(432, 375, 392, 470, 320, 490);
    g.bezierCurveTo(248, 470, 208, 375, 205, 285);
    g.closePath();
    g.fill();

    // Cheekbone highlights
    const drawHighlight = (x, y, rx, ry, alpha) => {
      const h = g.createRadialGradient(x, y, 4, x, y, Math.max(rx, ry));
      h.addColorStop(0, `rgba(255, 244, 238, ${alpha})`);
      h.addColorStop(1, "rgba(255, 220, 210, 0)");
      g.fillStyle = h;
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      g.fill();
    };
    drawHighlight(262, 345, 42, 28, 0.55);
    drawHighlight(372, 345, 38, 25, 0.4);
    drawHighlight(315, 235, 58, 36, 0.48);

    // Nose bridge highlight & shadow
    const noseShadow = g.createLinearGradient(315, 270, 352, 375);
    noseShadow.addColorStop(0, "rgba(120, 56, 68, 0.42)");
    noseShadow.addColorStop(1, "rgba(120, 56, 68, 0.1)");
    g.fillStyle = noseShadow;
    g.beginPath();
    g.moveTo(324, 278);
    g.quadraticCurveTo(344, 340, 348, 368);
    g.quadraticCurveTo(324, 385, 304, 370);
    g.closePath();
    g.fill();

    drawHighlight(317, 326, 12, 48, 0.72);
    drawHighlight(319, 365, 16, 10, 0.75);

    // Eyes & Eyebrows
    const drawEye = (cx, cy, flip = 1) => {
      // Eye socket soft shadow
      const sock = g.createRadialGradient(cx, cy, 4, cx, cy, 38);
      sock.addColorStop(0, "rgba(72, 28, 42, 0.52)");
      sock.addColorStop(1, "rgba(72, 28, 42, 0)");
      g.fillStyle = sock;
      g.beginPath();
      g.ellipse(cx, cy, 38, 24, 0, 0, Math.PI * 2);
      g.fill();

      // Eyebrow
      g.strokeStyle = "#331424";
      g.lineWidth = 7.5;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(cx - 32 * flip, cy - 26);
      g.quadraticCurveTo(cx + 4 * flip, cy - 42, cx + 34 * flip, cy - 22);
      g.stroke();

      // Sclera
      g.fillStyle = "#fff5f3";
      g.beginPath();
      g.moveTo(cx - 28, cy);
      g.quadraticCurveTo(cx, cy - 20, cx + 28, cy);
      g.quadraticCurveTo(cx, cy + 16, cx - 28, cy);
      g.closePath();
      g.fill();

      // Iris
      const iris = g.createRadialGradient(cx, cy, 2, cx, cy, 12);
      iris.addColorStop(0, "#120810");
      iris.addColorStop(0.55, "#421c33");
      iris.addColorStop(1, "#1e0c18");
      g.fillStyle = iris;
      g.beginPath();
      g.arc(cx, cy - 1, 11.5, 0, Math.PI * 2);
      g.fill();

      // Catchlight sparkle
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(cx - 4, cy - 5, 3.8, 0, Math.PI * 2);
      g.fill();

      // Upper lash line
      g.strokeStyle = "#180812";
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(cx - 30, cy + 1);
      g.quadraticCurveTo(cx, cy - 22, cx + 30, cy + 1);
      g.stroke();
    };

    drawEye(265, 292, -1);
    drawEye(375, 292, 1);

    // Lips
    const upperLip = g.createLinearGradient(280, 405, 360, 428);
    upperLip.addColorStop(0, "#9e2348");
    upperLip.addColorStop(0.5, "#f04c7c");
    upperLip.addColorStop(1, "#941e42");
    g.fillStyle = upperLip;
    g.beginPath();
    g.moveTo(278, 420);
    g.quadraticCurveTo(303, 398, 320, 411);
    g.quadraticCurveTo(337, 398, 362, 420);
    g.quadraticCurveTo(320, 429, 278, 420);
    g.closePath();
    g.fill();

    const lowerLip = g.createLinearGradient(320, 418, 320, 448);
    lowerLip.addColorStop(0, "#d43366");
    lowerLip.addColorStop(0.45, "#ff7fa5");
    lowerLip.addColorStop(1, "#8c1d41");
    g.fillStyle = lowerLip;
    g.beginPath();
    g.moveTo(282, 421);
    g.quadraticCurveTo(320, 452, 358, 421);
    g.quadraticCurveTo(320, 429, 282, 421);
    g.closePath();
    g.fill();

    // Subtle lip gloss highlight
    g.fillStyle = "rgba(255, 236, 242, 0.72)";
    g.beginPath();
    g.ellipse(316, 431, 14, 4, -0.05, 0, Math.PI * 2);
    g.fill();

    // Hair bangs framing forehead & side highlight sheen
    const bangGrad = g.createLinearGradient(170, 120, 470, 320);
    bangGrad.addColorStop(0, "#1c0b18");
    bangGrad.addColorStop(0.35, "#783152");
    bangGrad.addColorStop(0.55, "#2b1122");
    bangGrad.addColorStop(0.82, "#612543");
    bangGrad.addColorStop(1, "#140812");
    g.fillStyle = bangGrad;
    g.beginPath();
    g.moveTo(185, 275);
    g.bezierCurveTo(175, 130, 265, 92, 330, 96);
    g.bezierCurveTo(410, 100, 475, 155, 460, 285);
    g.bezierCurveTo(445, 225, 405, 180, 345, 178);
    g.bezierCurveTo(275, 176, 215, 215, 185, 275);
    g.closePath();
    g.fill();

    // Pink/rose rim glow along left cheek & shoulder
    const rim = g.createRadialGradient(175, 360, 10, 200, 360, 120);
    rim.addColorStop(0, "rgba(255, 105, 160, 0.52)");
    rim.addColorStop(1, "rgba(255, 105, 160, 0)");
    g.fillStyle = rim;
    g.fillRect(100, 200, 200, 320);

    // Subtle glowing sparkles near shoulder/hair
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      const rx = 210 + Math.sin(i * 3.7) * 55;
      const ry = 250 + Math.cos(i * 2.1) * 50;
      const sx = 320 + Math.cos(angle) * rx;
      const sy = 335 + Math.sin(angle) * ry;
      const sr = 1.5 + (i % 3) * 1.1;
      g.fillStyle = `rgba(255, 165, 205, ${0.25 + (i % 4) * 0.14})`;
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }

    return c;
  }

  function getActivePhraseList() {
    const customRaw = state.customText.trim();
    const customItems = customRaw
      ? customRaw.split(/[,|]+/).map((s) => s.trim()).filter(Boolean)
      : [];

    if (state.language === "custom") {
      return customItems.length ? customItems : ["I Love You"];
    }

    const base = PHRASES[state.language] || PHRASES.all;
    if (customItems.length) {
      // Interleave custom text frequently so the user's name/words stand out clearly
      const mixed = [];
      for (let i = 0; i < base.length; i++) {
        mixed.push(base[i]);
        if (i % 3 === 0) {
          mixed.push(customItems[i % customItems.length]);
        }
      }
      return mixed;
    }
    return base;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // Quantize color softly (step of 16) to maximize sprite atlas reuse with smooth tones
  function qByte(v) {
    return clamp(Math.round(v / 16) * 16, 0, 255);
  }

  // Smooth seamless Rose-Gold ↔ Cyan studio neon gradient (no noise, no banding)
  function sampleRoseGoldCyan(lum, nx) {
    // nx in [0, 1]: gentle spatial sweep mixes luminous rose-gold with cyan rim light
    const t = clamp(nx * 0.68 + (1 - lum) * 0.42, 0, 1);
    const tone = Math.pow(clamp(lum, 0, 1), 0.88);
    // Rose-Gold anchor (255, 168, 152) → Blush/Orchid bridge (255, 128, 185) → Cyan anchor (72, 232, 255)
    let rr, gg, bb;
    if (t < 0.52) {
      const k = t / 0.52;
      rr = 255;
      gg = 186 * (1 - k) + 128 * k;
      bb = 160 * (1 - k) + 196 * k;
    } else {
      const k = (t - 0.52) / 0.48;
      rr = 255 * (1 - k) + 64 * k;
      gg = 128 * (1 - k) + 236 * k;
      bb = 196 * (1 - k) + 255 * k;
    }
    // Lift bright facial highlights toward luminous pearl-white neon core
    const highlight = Math.pow(tone, 2.2) * 0.48;
    const gain = 0.22 + tone * 0.92;
    return [
      clamp(rr * gain + 255 * highlight, 0, 255),
      clamp(gg * gain + 245 * highlight, 0, 255),
      clamp(bb * gain + 255 * highlight, 0, 255)
    ];
  }

  function luminanceToColor(lum, r, g, b, nx = 0.35) {
    if (state.colorMode === "rosegold-cyan") {
      const [rr, gg, bb] = sampleRoseGoldCyan(lum, nx);
      return `rgb(${qByte(rr)},${qByte(gg)},${qByte(bb)})`;
    }

    if (state.colorMode === "original") {
      // Slightly boost saturation & brightness for crisp glowing text on dark backgrounds
      const boost = state.bgColor === "#f8f6f4" ? 0.92 : 1.12;
      const rr = qByte(r * boost);
      const gg = qByte(g * boost);
      const bb = qByte(b * boost);
      return `rgb(${rr},${gg},${bb})`;
    }

    if (state.colorMode === "rose") {
      const rr = qByte(90 + lum * 165);
      const gg = qByte(12 + Math.pow(lum, 1.8) * 190);
      const bb = qByte(45 + Math.pow(lum, 1.35) * 195);
      return `rgb(${rr},${gg},${bb})`;
    }

    if (state.colorMode === "gold") {
      const rr = qByte(80 + lum * 175);
      const gg = qByte(48 + Math.pow(lum, 1.2) * 182);
      const bb = qByte(8 + Math.pow(lum, 2.2) * 175);
      return `rgb(${rr},${gg},${bb})`;
    }

    if (state.colorMode === "cyber") {
      const rr = qByte(25 + Math.pow(lum, 1.9) * 210);
      const gg = qByte(70 + lum * 180);
      const bb = qByte(130 + lum * 125);
      return `rgb(${rr},${gg},${bb})`;
    }

    // Classic monochrome white/ink
    if (state.bgColor === "#f8f6f4") {
      const v = qByte(220 - lum * 210);
      return `rgb(${v},${v},${v})`;
    }
    const v = qByte(40 + lum * 215);
    return `rgb(${v},${v},${v})`;
  }

  // Pack all unique (text, color, weight, glow) word sprites into one offscreen atlas
  function buildAtlas() {
    const tokens = state.tokens;
    if (!tokens.length) {
      atlasReady = false;
      return;
    }

    const glowPad = state.glow > 0 ? Math.min(18, Math.ceil(state.glow * 1.1)) : 0;
    const basePad = 4;
    const measureCtx = sampleCtx;
    const uniqueMap = new Map();
    const entries = [];

    let cursorX = 2;
    let cursorY = 2;
    let rowH = 0;

    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      const hasGlow = glowPad > 0 && t.lum > 0.56 ? 1 : 0;
      const key = `${t.text}|${t.color}|${t.weight}|${hasGlow}`;
      let entry = uniqueMap.get(key);
      if (!entry) {
        measureCtx.font = `${t.weight} ${ATLAS_FONT_PX}px ${FONT_FAMILY}`;
        const metrics = measureCtx.measureText(t.text);
        const textW = Math.ceil(metrics.width);
        const pad = basePad + (hasGlow ? glowPad : 0);
        const w = Math.max(8, textW + pad * 2);
        const h = ATLAS_FONT_PX + pad * 2;

        if (cursorX + w + 2 > ATLAS_WIDTH) {
          cursorX = 2;
          cursorY += rowH + 2;
          rowH = 0;
        }
        entry = {
          text: t.text,
          color: t.color,
          weight: t.weight,
          hasGlow,
          ax: cursorX,
          ay: cursorY,
          aw: w,
          ah: h,
          pad,
          ratioW: w / ATLAS_FONT_PX,
          ratioH: h / ATLAS_FONT_PX
        };
        cursorX += w + 2;
        if (h > rowH) rowH = h;
        uniqueMap.set(key, entry);
        entries.push(entry);
      }
      t.sprite = entry;
    }

    const totalH = Math.max(64, cursorY + rowH + 4);
    atlasCanvas.width = ATLAS_WIDTH;
    atlasCanvas.height = totalH;
    atlasCtx.clearRect(0, 0, ATLAS_WIDTH, totalH);
    atlasCtx.textAlign = "center";
    atlasCtx.textBaseline = "middle";

    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      atlasCtx.font = `${e.weight} ${ATLAS_FONT_PX}px ${FONT_FAMILY}`;
      atlasCtx.fillStyle = e.color;
      if (e.hasGlow) {
        atlasCtx.shadowColor = e.color;
        atlasCtx.shadowBlur = Math.min(16, state.glow * 1.35);
      } else {
        atlasCtx.shadowBlur = 0;
      }
      atlasCtx.fillText(e.text, e.ax + e.aw * 0.5, e.ay + e.ah * 0.5);
    }

    atlasCtx.shadowBlur = 0;
    atlasReady = true;
  }

  // Build ultra-clean, razor-sharp typography portrait masked directly with the photo's
  // smoothed RGB/luminance & studio gradient. Supports high-res UHD export via targetMaxDim.
  function renderDetailCanvas(outCanvas, outCtx, targetMaxDim) {
    const aspect = clamp(state.sourceAspect || 0.82, 0.5, 1.8);
    let w, h;
    if (aspect >= 1) {
      w = targetMaxDim;
      h = Math.round(targetMaxDim / aspect);
    } else {
      h = targetMaxDim;
      w = Math.round(targetMaxDim * aspect);
    }

    // 1. Render de-noised, smoothly sculpted photo (zero grain/JPEG artifacts)
    detailPhotoCanvas.width = w;
    detailPhotoCanvas.height = h;
    detailPhotoCtx.clearRect(0, 0, w, h);
    detailPhotoCtx.save();
    detailPhotoCtx.imageSmoothingEnabled = true;
    detailPhotoCtx.imageSmoothingQuality = "high";
    if ("filter" in detailPhotoCtx) {
      // Gentle pre-smoothing eliminates camera grain while keeping facial geometry crisp
      detailPhotoCtx.filter = "blur(0.8px)";
    }
    detailPhotoCtx.drawImage(state.sourceImage, 0, 0, w, h);
    detailPhotoCtx.restore();

    const img = detailPhotoCtx.getImageData(0, 0, w, h);
    const d = img.data;
    const isLightBg = state.bgColor === "#f8f6f4";
    const contrast = state.contrast;
    const brightness = state.brightness;
    const mode = state.colorMode;

    for (let y = 0; y < h; y++) {
      const rowOffset = y * w * 4;
      for (let x = 0; x < w; x++) {
        const i = rowOffset + x * 4;
        let r = ((d[i] / 255 - 0.5) * contrast + 0.5) * brightness * 255;
        let g = ((d[i + 1] / 255 - 0.5) * contrast + 0.5) * brightness * 255;
        let b = ((d[i + 2] / 255 - 0.5) * contrast + 0.5) * brightness * 255;
        r = clamp(r, 0, 255);
        g = clamp(g, 0, 255);
        b = clamp(b, 0, 255);

        // Smooth S-curve luminance for silky studio highlights and deep clean blacks
        const rawLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const lum = clamp(rawLum * rawLum * (3 - 2 * rawLum), 0, 1);

        if (mode === "rosegold-cyan") {
          const [rr, gg, bb] = sampleRoseGoldCyan(lum, x / w);
          // Fade very dark background cleanly to zero so jet-black stays pure & grain-free
          const maskAlpha = clamp((rawLum - 0.04) / 0.22, 0, 1);
          d[i] = clamp(rr * maskAlpha, 0, 255);
          d[i + 1] = clamp(gg * maskAlpha, 0, 255);
          d[i + 2] = clamp(bb * maskAlpha, 0, 255);
        } else if (mode === "original") {
          const boost = isLightBg ? 0.94 : 1.15;
          d[i] = clamp(r * boost, 0, 255);
          d[i + 1] = clamp(g * boost, 0, 255);
          d[i + 2] = clamp(b * boost, 0, 255);
        } else if (mode === "rose") {
          d[i] = clamp(85 + lum * 170, 0, 255);
          d[i + 1] = clamp(10 + Math.pow(lum, 1.8) * 195, 0, 255);
          d[i + 2] = clamp(42 + Math.pow(lum, 1.35) * 200, 0, 255);
        } else if (mode === "gold") {
          d[i] = clamp(75 + lum * 180, 0, 255);
          d[i + 1] = clamp(45 + Math.pow(lum, 1.2) * 188, 0, 255);
          d[i + 2] = clamp(8 + Math.pow(lum, 2.2) * 180, 0, 255);
        } else if (mode === "cyber") {
          d[i] = clamp(22 + Math.pow(lum, 1.9) * 215, 0, 255);
          d[i + 1] = clamp(68 + lum * 182, 0, 255);
          d[i + 2] = clamp(128 + lum * 127, 0, 255);
        } else {
          const v = isLightBg ? clamp(225 - lum * 215, 8, 235) : clamp(30 + lum * 225, 22, 255);
          d[i] = v;
          d[i + 1] = v;
          d[i + 2] = v;
        }
      }
    }
    detailPhotoCtx.putImageData(img, 0, 0);

    // 2. Render crisp, legible, anti-aliased micro-calligraphy mask
    outCanvas.width = w;
    outCanvas.height = h;
    outCtx.clearRect(0, 0, w, h);

    const densityNorm = clamp((state.density - 45) / (170 - 45), 0, 1);
    const scaleFactor = targetMaxDim / 1120;
    const baseFontPx = (14.2 - densityNorm * 7.2) * state.fontScale * scaleFactor;
    const fontPx = clamp(baseFontPx, 5.8 * scaleFactor, 26 * scaleFactor);
    const lineH = fontPx * 0.96;
    const phrases = getActivePhraseList();

    outCtx.fillStyle = "#ffffff";
    outCtx.font = `700 ${fontPx.toFixed(2)}px ${FONT_FAMILY}`;
    outCtx.textAlign = "left";
    outCtx.textBaseline = "top";

    const sep = "  ";
    const minRowChars = Math.max(240, Math.ceil((w / fontPx) * 2.2));
    for (let y = -lineH * 0.1; y < h + lineH; y += lineH) {
      let rowText = "";
      const rowIndex = Math.round(y / lineH);
      let phraseIdx = (Math.abs(rowIndex) * 2) % phrases.length;
      while (rowText.length < minRowChars) {
        rowText += phrases[phraseIdx % phrases.length] + sep;
        phraseIdx++;
      }
      const xShift = -((Math.abs(rowIndex) * Math.round(52 * scaleFactor)) % Math.round(220 * scaleFactor));
      outCtx.fillText(rowText, xShift, y);
    }

    // 3. Mask the crisp typography strictly with the smoothed studio-lit photo!
    outCtx.globalCompositeOperation = "source-in";
    outCtx.drawImage(detailPhotoCanvas, 0, 0);
    outCtx.globalCompositeOperation = "source-over";

    // 4. Add soft luminous dual-layer neon glow *behind* the crisp unblurred text
    if (state.glow > 0 && !isLightBg) {
      const glowCopy = document.createElement("canvas");
      glowCopy.width = w;
      glowCopy.height = h;
      const gCtx = glowCopy.getContext("2d");
      gCtx.drawImage(outCanvas, 0, 0);

      outCtx.save();
      outCtx.globalCompositeOperation = "destination-over";
      if ("filter" in outCtx) {
        outCtx.globalAlpha = 0.52;
        outCtx.filter = `blur(${(state.glow * 1.15 * scaleFactor).toFixed(1)}px)`;
        outCtx.drawImage(glowCopy, 0, 0);
        outCtx.globalAlpha = 0.36;
        outCtx.filter = `blur(${(state.glow * 2.4 * scaleFactor).toFixed(1)}px)`;
        outCtx.drawImage(glowCopy, 0, 0);
      } else {
        outCtx.globalAlpha = 0.45;
        outCtx.shadowColor = mode === "rosegold-cyan" ? "#ff92b8" : "#ff66a0";
        outCtx.shadowBlur = state.glow * 2 * scaleFactor;
        outCtx.drawImage(glowCopy, 0, 0);
      }
      outCtx.restore();
    }

    return { w, h, aspect, isLightBg };
  }

  function buildDetailPortrait() {
    if (!state.sourceImage) {
      detailReady = false;
      return;
    }

    const { w, h, aspect } = renderDetailCanvas(detailCanvas, detailCtx, 1400);
    detailTexW = w;
    detailTexH = h;
    state.worldHeight = 620;
    state.worldWidth = state.worldHeight * aspect;

    // Pre-build lightweight tinted holographic depth echo layers (cyan & rose-magenta)
    const ew = Math.round(w * 0.5);
    const eh = Math.round(h * 0.5);
    const makeEcho = (c, g, tint) => {
      c.width = ew;
      c.height = eh;
      g.clearRect(0, 0, ew, eh);
      g.drawImage(detailCanvas, 0, 0, ew, eh);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = tint;
      g.fillRect(0, 0, ew, eh);
      g.globalCompositeOperation = "source-over";
    };
    makeEcho(holoCyanCanvas, holoCyanCtx, "#38f2ff");
    makeEcho(holoRoseCanvas, holoRoseCtx, "#ff4da6");

    detailReady = true;
  }

  // Deterministic pseudo-random helper for consistent scatter positions
  function hash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  // Sample the source image into a 3D cloud of multilingual "I Love You" tokens
  function buildTokens() {
    if (!state.sourceImage) return;

    if (state.renderMode === "detail") {
      buildDetailPortrait();
      return;
    }

    const aspect = state.sourceAspect || 0.82;
    const cols = state.density;
    // Rows scaled so each phrase token covers a balanced rectangular footprint
    const rows = Math.max(24, Math.round((cols / aspect) * 0.78));

    state.sampleWidth = cols;
    state.sampleHeight = rows;
    sampleCanvas.width = cols;
    sampleCanvas.height = rows;

    sampleCtx.clearRect(0, 0, cols, rows);
    sampleCtx.drawImage(state.sourceImage, 0, 0, cols, rows);
    const imgData = sampleCtx.getImageData(0, 0, cols, rows).data;

    const phrases = getActivePhraseList();
    // Build a continuous flowing character-stream per row so words read naturally across the face
    const worldH = 620;
    const worldW = worldH * aspect;
    state.worldWidth = worldW;
    state.worldHeight = worldH;

    const tokens = [];
    let phraseIdx = 0;

    // Choose step so words don't overlap excessively while staying dense enough to resolve eyes/lips
    for (let y = 0; y < rows; y++) {
      let x = 0;
      // Slight horizontal stagger on alternate rows for natural flowing typography
      if (y % 2 === 1) {
        x = Math.floor(hash(y * 13) * 2);
      }

      while (x < cols) {
        const phrase = phrases[phraseIdx % phrases.length];
        phraseIdx++;

        // Calculate how many grid columns this phrase spans (compact for crisp detail)
        const visualLen = Math.min(Math.max(phrase.length * 0.55, 2.2), 6.5);
        const span = Math.max(1, Math.round(visualLen * (cols / 105)));
        const sampleX = clamp(Math.floor(x + span * 0.45), 0, cols - 1);
        const idx = (y * cols + sampleX) * 4;

        let r = imgData[idx];
        let g = imgData[idx + 1];
        let b = imgData[idx + 2];
        const a = imgData[idx + 3] / 255;

        // Apply contrast & brightness
        r = clamp(((r / 255 - 0.5) * state.contrast + 0.5) * state.brightness * 255, 0, 255);
        g = clamp(((g / 255 - 0.5) * state.contrast + 0.5) * state.brightness * 255, 0, 255);
        b = clamp(((b / 255 - 0.5) * state.contrast + 0.5) * state.brightness * 255, 0, 255);

        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const isLightBg = state.bgColor === "#f8f6f4";

        // Skip nearly invisible background pixels to keep the portrait dramatic & fast
        const visibleMetric = isLightBg ? (1 - lum) * a : lum * a;
        if (visibleMetric < 0.065) {
          x += Math.max(1, Math.round(span * 0.75));
          continue;
        }

        const nx = (x + span * 0.5) / cols - 0.5;
        const ny = (y + 0.5) / rows - 0.5;

        const baseX = nx * worldW;
        const baseY = ny * worldH;
        const reliefFactor = state.invertDepth ? 1 - lum : lum;
        // Center relief around 0 so rotation pivots right through the person's face
        const normZ = reliefFactor - 0.42;

        // Shorten very long phrases slightly in high-density rows so faces remain ultra-crisp
        const displayText =
          phrase.length > 18 && cols > 115 ? phrase.slice(0, 14) : phrase;

        const seed = y * 997 + x * 31;
        tokens.push({
          text: displayText,
          x: baseX,
          y: baseY,
          normZ,
          lum,
          r,
          g,
          b,
          alpha: clamp(0.28 + Math.pow(visibleMetric, 0.72) * 0.82, 0.18, 1),
          weight: lum > 0.62 ? 700 : 500,
          sizeMul: 0.84 + lum * 0.34,
          color: luminanceToColor(lum, r, g, b),
          // 3D scatter offsets for assemble animation
          sx: (hash(seed) - 0.5) * 900,
          sy: (hash(seed + 1) - 0.5) * 850,
          sz: (hash(seed + 2) - 0.5) * 1100
        });

        x += Math.max(1, Math.round(span * 0.88));
      }
    }

    state.tokens = tokens;
    // Pre-allocate reusable projection pool to avoid GC stutter every frame
    state.projPool = new Array(tokens.length);
    for (let i = 0; i < tokens.length; i++) {
      state.projPool[i] = { t: tokens[i], sx: 0, sy: 0, z: 0, persp: 1 };
    }
    buildAtlas();
  }

  function resizeCanvas() {
    const rect = viewport.getBoundingClientRect();
    state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    state.viewW = Math.max(300, rect.width);
    state.viewH = Math.max(300, rect.height);
    canvas.width = Math.round(state.viewW * state.dpr);
    canvas.height = Math.round(state.viewH * state.dpr);
  }

  function renderFrame(targetCtx, width, height, dpr, isExport = false) {
    targetCtx.save();
    targetCtx.scale(dpr, dpr);

    // Fill background
    targetCtx.fillStyle = state.bgColor;
    targetCtx.fillRect(0, 0, width, height);

    // Subtle studio vignette behind portrait (skip for pure jet-black #000000 & warm white)
    if (state.bgColor !== "#f8f6f4" && state.bgColor !== "#000000") {
      const vig = targetCtx.createRadialGradient(
        width * 0.5,
        height * 0.46,
        Math.min(width, height) * 0.08,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      );
      vig.addColorStop(0, "rgba(255, 77, 141, 0.08)");
      vig.addColorStop(1, "rgba(0, 0, 0, 0.42)");
      targetCtx.fillStyle = vig;
      targetCtx.fillRect(0, 0, width, height);
    }

    // Optional faint photo underlay for extra facial clarity
    if (state.showUnderlay && state.sourceImage) {
      const fitScale = Math.min(
        (width * 0.78) / state.worldWidth,
        (height * 0.86) / state.worldHeight
      ) * state.zoom;
      const drawW = state.worldWidth * fitScale;
      const drawH = state.worldHeight * fitScale;
      targetCtx.save();
      targetCtx.globalAlpha = 0.22;
      targetCtx.drawImage(
        state.sourceImage,
        width * 0.5 - drawW * 0.5,
        height * 0.5 - drawH * 0.5,
        drawW,
        drawH
      );
      targetCtx.restore();
    }

    const fitScale =
      Math.min((width * 0.82) / state.worldWidth, (height * 0.88) / state.worldHeight) *
      state.zoom;
    const fov = 920;

    // Gentle auto-sway when enabled and not dragging
    const swayYaw =
      state.autoRotate && !state.dragging && !isExport
        ? Math.sin(state.time * 0.65) * 0.26
        : 0;
    const swayPitch =
      state.autoRotate && !state.dragging && !isExport
        ? Math.cos(state.time * 0.48) * 0.08
        : 0;

    const yaw = state.yaw + swayYaw;
    const pitch = state.pitch + swayPitch;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const cx = width * 0.5 + (isExport ? 0 : state.panX);
    const cy = height * 0.5 + (isExport ? 0 : state.panY);
    const baseFontPx =
      Math.max(5.2, (state.worldHeight / Math.max(24, state.sampleHeight)) * 0.96) *
      state.fontScale *
      fitScale;

    const scatterEase = state.scatter * state.scatter * (3 - 2 * state.scatter);

    // Smooth cursor-point auto-zoom (zooms right into wherever the pointer hovers)
    if (!isExport && state.hoverScale > 1.001) {
      const fx = state.focusX * width;
      const fy = state.focusY * height;
      targetCtx.translate(fx, fy);
      targetCtx.scale(state.hoverScale, state.hoverScale);
      targetCtx.translate(-fx, -fy);
    }

    // Fine Detail Match mode: ONE single seamless unbroken typography portrait (zero tiles/cuts!)
    // Uses hardware-accelerated GPU 3D perspective on the canvas itself for razor-sharp 120 FPS tilt.
    if (state.renderMode === "detail" && detailReady) {
      const drawW = state.worldWidth * fitScale;
      const drawH = state.worldHeight * fitScale;
      const dx = cx - drawW * 0.5;
      const dy = cy - drawH * 0.5;

      if (!isExport) {
        const degY = clamp((yaw * 180) / Math.PI * 0.72, -30, 30);
        const degX = clamp((-pitch * 180) / Math.PI * 0.72, -22, 22);
        const zoomScale = 1 - scatterEase * 0.18;
        canvas.style.transformOrigin = "center center";
        canvas.style.transform = `perspective(1100px) rotateY(${degY.toFixed(2)}deg) rotateX(${degX.toFixed(2)}deg) scale(${zoomScale.toFixed(3)})`;
      }

      const baseAlpha = clamp(1 - scatterEase * 0.72, 0.25, 1);
      targetCtx.imageSmoothingEnabled = true;
      targetCtx.imageSmoothingQuality = "high";

      // Volumetric Holographic Chromatic Parallax Echoes (cyan + rose-magenta split)
      if (!isExport && state.holoEnabled) {
        const depthMul = clamp(state.depth / 135, 0.2, 2.2);
        const shiftX = (Math.sin(yaw) * 18 + (state.focusX - 0.5) * 14) * depthMul;
        const shiftY = (Math.sin(pitch) * 14 + (state.focusY - 0.5) * 10) * depthMul;

        targetCtx.save();
        targetCtx.globalCompositeOperation = "lighter";
        // Deep cyan rear echo
        targetCtx.globalAlpha = 0.28 * baseAlpha;
        targetCtx.drawImage(holoCyanCanvas, dx - shiftX * 1.15, dy - shiftY * 1.15, drawW, drawH);
        // Secondary mid cyan echo
        targetCtx.globalAlpha = 0.14 * baseAlpha;
        targetCtx.drawImage(holoCyanCanvas, dx - shiftX * 0.5, dy - shiftY * 0.5, drawW, drawH);
        // Rose-magenta counter echo
        targetCtx.globalAlpha = 0.24 * baseAlpha;
        targetCtx.drawImage(holoRoseCanvas, dx + shiftX * 0.95, dy + shiftY * 0.95, drawW, drawH);
        targetCtx.restore();
      }

      // Main razor-sharp unbroken typography portrait
      targetCtx.globalAlpha = baseAlpha;
      targetCtx.drawImage(detailCanvas, dx, dy, drawW, drawH);

      // Cursor-reactive iridescent shimmer band & subtle sleek hologram scan sweep
      if (!isExport && state.holoEnabled) {
        const sweepPos = ((state.time * 0.22) % 1.6) - 0.3;
        const beamX = dx + drawW * (state.isHovering ? state.focusX : 0.5 + Math.sin(state.time * 0.7) * 0.32);
        const beamY = dy + drawH * (state.isHovering ? state.focusY : sweepPos);

        targetCtx.save();
        targetCtx.globalCompositeOperation = "lighter";

        // Soft glowing iridescent specular pool tracking the cursor
        const spec = targetCtx.createRadialGradient(
          beamX,
          beamY,
          drawW * 0.02,
          beamX,
          beamY,
          drawW * 0.42
        );
        spec.addColorStop(0, "rgba(120, 245, 255, 0.16)");
        spec.addColorStop(0.45, "rgba(255, 130, 195, 0.10)");
        spec.addColorStop(1, "rgba(0, 0, 0, 0)");
        targetCtx.fillStyle = spec;
        targetCtx.fillRect(dx, dy, drawW, drawH);

        // Ultra-sleek horizontal hologram shimmer scan line
        const scanY = dy + drawH * ((state.time * 0.18) % 1);
        const scanGrad = targetCtx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
        scanGrad.addColorStop(0, "rgba(80, 240, 255, 0)");
        scanGrad.addColorStop(0.5, "rgba(155, 245, 255, 0.14)");
        scanGrad.addColorStop(1, "rgba(80, 240, 255, 0)");
        targetCtx.fillStyle = scanGrad;
        targetCtx.fillRect(dx, scanY - 24, drawW, 48);

        // Barely-there crisp horizontal scanlines across portrait area
        targetCtx.fillStyle = "rgba(0, 0, 0, 0.11)";
        for (let sy = dy; sy < dy + drawH; sy += 4) {
          targetCtx.fillRect(dx, sy, drawW, 1);
        }

        // Subtle drifting cyan & rose-gold holographic light motes
        for (let i = 0; i < holoMotes.length; i++) {
          const m = holoMotes[i];
          const mx = dx + ((m.x + Math.sin(state.time * 0.6 + m.phase) * 0.04) * drawW);
          const my = dy + ((((m.y - state.time * m.speed) % 1) + 1) % 1) * drawH;
          const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(state.time * 2.2 + m.phase));
          targetCtx.globalAlpha = twinkle * 0.65;
          targetCtx.fillStyle = m.cyan ? "#5ef4ff" : "#ff8fc2";
          targetCtx.beginPath();
          targetCtx.arc(mx, my, m.r, 0, Math.PI * 2);
          targetCtx.fill();
        }
        targetCtx.restore();
      }

      targetCtx.globalAlpha = 1;
      targetCtx.restore();
      return;
    }

    // Reset CSS 3D transform when in 3D Words mode
    if (!isExport && canvas.style.transform) {
      canvas.style.transform = "";
    }

    const pool = state.projPool;
    const depthScale = state.depth;
    let count = 0;

    // Project all tokens in-place using pre-allocated pool (zero GC allocations)
    for (let i = 0; i < state.tokens.length; i++) {
      const t = state.tokens[i];
      const px = t.x + t.sx * scatterEase;
      const py = t.y + t.sy * scatterEase;
      const pz =
        t.normZ * depthScale * (1 - scatterEase) + t.sz * scatterEase;

      // Rotate Y (yaw)
      const x1 = px * cosY - pz * sinY;
      const z1 = px * sinY + pz * cosY;

      // Rotate X (pitch)
      const y2 = py * cosP - z1 * sinP;
      const z2 = py * sinP + z1 * cosP;

      const persp = fov / (fov + z2);
      if (persp <= 0.12) continue;

      const node = pool[count++];
      node.t = t;
      node.sx = cx + x1 * persp * fitScale;
      node.sy = cy + y2 * persp * fitScale;
      node.z = z2;
      node.persp = persp;
    }

    // Painter's algorithm: sort active slice back-to-front
    const active = pool.slice(0, count);
    active.sort((a, b) => b.z - a.z);

    if (!isExport && atlasReady) {
      // Ultra-fast GPU blit path: zero fillText, zero shadowBlur, zero font shaping
      for (let i = 0; i < active.length; i++) {
        const p = active[i];
        const t = p.t;
        const sp = t.sprite;
        if (!sp) continue;

        const size = baseFontPx * t.sizeMul * p.persp;
        const dw = sp.ratioW * size;
        const dh = sp.ratioH * size;

        targetCtx.globalAlpha = clamp(t.alpha * (0.65 + p.persp * 0.35), 0.1, 1);
        targetCtx.drawImage(
          atlasCanvas,
          sp.ax,
          sp.ay,
          sp.aw,
          sp.ah,
          p.sx - dw * 0.5,
          p.sy - dh * 0.5,
          dw,
          dh
        );
      }
      targetCtx.globalAlpha = 1;
      targetCtx.restore();
      return;
    }

    // High-res vector export path (razor-sharp PNGs)
    targetCtx.textAlign = "center";
    targetCtx.textBaseline = "middle";
    const useGlow = state.glow > 0;

    for (let i = 0; i < active.length; i++) {
      const p = active[i];
      const t = p.t;
      const size = Math.max(3.8, baseFontPx * t.sizeMul * p.persp);

      targetCtx.font = `${t.weight} ${size.toFixed(1)}px ${FONT_FAMILY}`;
      targetCtx.fillStyle = t.color;
      targetCtx.globalAlpha = clamp(t.alpha * (0.65 + p.persp * 0.35), 0.1, 1);

      if (useGlow && t.lum > 0.56) {
        targetCtx.shadowColor = t.color;
        targetCtx.shadowBlur = state.glow * p.persp * 1.5;
      } else {
        targetCtx.shadowBlur = 0;
      }

      targetCtx.fillText(t.text, p.sx, p.sy);
    }

    targetCtx.shadowBlur = 0;
    targetCtx.globalAlpha = 1;
    targetCtx.restore();
  }

  let lastFrameTime = performance.now();
  function animate(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    state.time += dt;

    // Apply smooth momentum inertia after releasing drag
    if (!state.dragging) {
      state.targetYaw = clamp(state.targetYaw + state.velYaw, -1.25, 1.25);
      state.targetPitch = clamp(state.targetPitch + state.velPitch, -0.75, 0.75);
      const friction = Math.exp(-5.5 * dt);
      state.velYaw *= friction;
      state.velPitch *= friction;
      if (Math.abs(state.velYaw) < 0.0001) state.velYaw = 0;
      if (Math.abs(state.velPitch) < 0.0001) state.velPitch = 0;
    }

    // Smooth camera, zoom, pan & scatter interpolation
    const damp = 1 - Math.exp(-10 * dt);
    state.yaw += (state.targetYaw - state.yaw) * damp;
    state.pitch += (state.targetPitch - state.pitch) * damp;
    state.zoom += (state.targetZoom - state.zoom) * damp;
    if (state.targetZoom <= 1.05) {
      state.targetPanX = 0;
      state.targetPanY = 0;
    }
    state.panX += (state.targetPanX - state.panX) * damp;
    state.panY += (state.targetPanY - state.panY) * damp;
    state.scatter += (state.targetScatter - state.scatter) * (1 - Math.exp(-3.2 * dt));
    if (Math.abs(state.scatter - state.targetScatter) < 0.002) {
      state.scatter = state.targetScatter;
    }

    // Smooth cursor-point auto-zoom interpolation
    const wantHoverZoom = state.hoverZoomEnabled && state.isHovering && !state.dragging;
    state.targetHoverScale = wantHoverZoom ? 2.45 : 1;
    const hoverDamp = 1 - Math.exp(-7 * dt);
    state.hoverScale += (state.targetHoverScale - state.hoverScale) * hoverDamp;
    if (Math.abs(state.hoverScale - state.targetHoverScale) < 0.001) {
      state.hoverScale = state.targetHoverScale;
    }
    const focusDamp = 1 - Math.exp(-9 * dt);
    const targetFx = wantHoverZoom ? state.hoverX : 0.5;
    const targetFy = wantHoverZoom ? state.hoverY : 0.5;
    state.focusX += (targetFx - state.focusX) * focusDamp;
    state.focusY += (targetFy - state.focusY) * focusDamp;

    renderFrame(ctx, state.viewW, state.viewH, state.dpr, false);
    requestAnimationFrame(animate);
  }

  // Client-side sliding-window rate limiter for CPU/memory-heavy actions
  // (Protects the browser tab from spam/abuse; use edge/server rate limiting in production)
  function createRateLimiter(maxCalls, windowMs) {
    const timestamps = [];
    return {
      tryAcquire() {
        const now = Date.now();
        while (timestamps.length && now - timestamps[0] >= windowMs) {
          timestamps.shift();
        }
        if (timestamps.length >= maxCalls) {
          const retrySec = Math.max(1, Math.ceil((windowMs - (now - timestamps[0])) / 1000));
          return { allowed: false, retrySec };
        }
        timestamps.push(now);
        return { allowed: true, retrySec: 0 };
      }
    };
  }

  const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
  const MAX_IMAGE_BYTES = 15 * 1024 * 1024; // 15 MB
  const uploadLimiter = createRateLimiter(5, 30000);   // 5 uploads / 30s
  const exportLimiter = createRateLimiter(4, 20000);   // 4 UHD exports / 20s
  const assembleLimiter = createRateLimiter(5, 10000); // 5 replays / 10s
  const verifyLimiter = createRateLimiter(6, 20000);   // 6 watermark checks / 20s
  const ownerAuthLimiter = createRateLimiter(5, 30000); // 5 password attempts / 30s
  // Client-side SHA-256 hash of owner passphrase (UI gate only — static sites cannot keep secrets from DevTools)
  const OWNER_PASS_SHA256 = "c496bd9ad7327b60b77630887b18af2608ff214a7397df6e19f1926ae4687942";
  let ownerUnlocked = false;

  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  // Lossless LSB Steganography (RGB least-significant bits; invisible to the eye)
  const STEGO_MAGIC = "3DTP1:";
  const STEGO_MAX_BYTES = 4096;
  const PROJECT_ATTRIBUTION = Object.freeze({
    app: "3D Text Portrait Studio",
    username: "AnandJadhav08",
    githubProfile: "https://github.com/AnandJadhav08",
    repoName: "3D-text-portrait",
    repoUrl: "https://github.com/AnandJadhav08/3D-text-portrait",
    deployUrl: "https://anandjadhav08.github.io/3D-text-portrait/"
  });

  function embedStegoMetadata(targetCtx, width, height) {
    const payload = {
      ...PROJECT_ATTRIBUTION,
      source: state.isUploadedImage ? "uploaded-image" : "default-sample",
      renderMode: state.renderMode,
      colorMode: state.colorMode,
      language: state.language,
      exportedAt: new Date().toISOString()
    };

    const encoder = new TextEncoder();
    const magicBytes = encoder.encode(STEGO_MAGIC);
    const jsonBytes = encoder.encode(JSON.stringify(payload));
    const len = jsonBytes.length;

    const frame = new Uint8Array(magicBytes.length + 4 + len);
    frame.set(magicBytes, 0);
    frame[magicBytes.length] = (len >>> 24) & 0xff;
    frame[magicBytes.length + 1] = (len >>> 16) & 0xff;
    frame[magicBytes.length + 2] = (len >>> 8) & 0xff;
    frame[magicBytes.length + 3] = len & 0xff;
    frame.set(jsonBytes, magicBytes.length + 4);

    const totalBits = frame.length * 8;
    const imgData = targetCtx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const capacityBits = Math.floor(data.length / 4) * 3; // RGB channels only (skip Alpha)
    if (totalBits > capacityBits) return false;

    let bitIdx = 0;
    for (let p = 0; p < data.length && bitIdx < totalBits; p += 4) {
      for (let c = 0; c < 3 && bitIdx < totalBits; c++) {
        const byteIdx = bitIdx >>> 3;
        const bitPos = 7 - (bitIdx & 7);
        const bit = (frame[byteIdx] >>> bitPos) & 1;
        data[p + c] = (data[p + c] & 0xfe) | bit;
        bitIdx++;
      }
    }

    targetCtx.putImageData(imgData, 0, 0);
    return true;
  }

  function extractStegoMetadata(img) {
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const data = g.getImageData(0, 0, c.width, c.height).data;
    const maxReadableBits = Math.floor(data.length / 4) * 3;

    const readBytes = (startByte, count) => {
      const out = new Uint8Array(count);
      const startBit = startByte * 8;
      const endBit = startBit + count * 8;
      if (endBit > maxReadableBits) return null;

      for (let bitIdx = startBit; bitIdx < endBit; bitIdx++) {
        const rgbIdx = bitIdx;
        const pixelIdx = Math.floor(rgbIdx / 3);
        const channel = rgbIdx % 3;
        const bit = data[pixelIdx * 4 + channel] & 1;
        const rel = bitIdx - startBit;
        const bytePos = rel >>> 3;
        const bitPos = 7 - (rel & 7);
        out[bytePos] |= bit << bitPos;
      }
      return out;
    };

    const decoder = new TextDecoder();
    const headerBytes = readBytes(0, STEGO_MAGIC.length + 4);
    if (!headerBytes) return null;

    const magic = decoder.decode(headerBytes.subarray(0, STEGO_MAGIC.length));
    if (magic !== STEGO_MAGIC) return null;

    const o = STEGO_MAGIC.length;
    const len =
      ((headerBytes[o] << 24) >>> 0) +
      (headerBytes[o + 1] << 16) +
      (headerBytes[o + 2] << 8) +
      headerBytes[o + 3];
    if (len <= 0 || len > STEGO_MAX_BYTES) return null;

    const bodyBytes = readBytes(STEGO_MAGIC.length + 4, len);
    if (!bodyBytes) return null;

    return JSON.parse(decoder.decode(bodyBytes));
  }

  function loadImageFile(file) {
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      imageStatus.textContent = "Unsupported file type. Use JPG, PNG, or WebP.";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      imageStatus.textContent = "File too large (max 15 MB).";
      return;
    }
    const gate = uploadLimiter.tryAcquire();
    if (!gate.allowed) {
      imageStatus.textContent = `Too many uploads — please wait ${gate.retrySec}s.`;
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      imageStatus.textContent = "Could not read image file.";
    };
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => {
        imageStatus.textContent = "Invalid or corrupted image file.";
      };
      img.onload = () => {
        state.sourceImage = img;
        state.isUploadedImage = true;
        state.sourceAspect = img.naturalWidth / img.naturalHeight;
        imageStatus.textContent = `Loaded: ${file.name} (${img.naturalWidth}×${img.naturalHeight})`;
        buildTokens();
        triggerAssemble();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function useSamplePortrait() {
    const img = new Image();
    img.onload = () => {
      state.sourceImage = img;
      state.isUploadedImage = false;
      state.sourceAspect = img.naturalWidth / img.naturalHeight;
      imageStatus.textContent = "Showing default portrait";
      buildTokens();
      triggerAssemble();
    };
    img.onerror = () => {
      const sample = createSamplePortrait();
      state.sourceImage = sample;
      state.isUploadedImage = false;
      state.sourceAspect = sample.width / sample.height;
      imageStatus.textContent = "Showing built-in sample portrait";
      buildTokens();
      triggerAssemble();
    };
    img.src = "sample.jpg?v=1";
  }

  function triggerAssemble() {
    state.scatter = 1;
    state.targetScatter = 0;
  }

  function updateSliderLabels() {
    sliderVals.density.textContent = sliders.density.value;
    sliderVals.fontSize.textContent = `${(sliders.fontSize.value / 100).toFixed(2)}×`;
    sliderVals.depth.textContent = sliders.depth.value;
    sliderVals.contrast.textContent = (sliders.contrast.value / 100).toFixed(2);
    sliderVals.brightness.textContent = (sliders.brightness.value / 100).toFixed(2);
    sliderVals.glow.textContent = sliders.glow.value;
  }

  // Event Listeners — Pointer Orbit, Pinch-to-Zoom, Pan & Double-Tap (Mobile + Desktop)
  const activePointers = new Map();
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  let isPinching = false;

  function getPinchDistance() {
    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return 0;
    const dx = pts[0].x - pts[1].x;
    const dy = pts[0].y - pts[1].y;
    return Math.hypot(dx, dy);
  }

  function getPinchCenter() {
    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return { x: 0, y: 0 };
    return {
      x: (pts[0].x + pts[1].x) * 0.5,
      y: (pts[0].y + pts[1].y) * 0.5
    };
  }

  function clampPan(px, py, zoomLevel) {
    const maxPanX = state.viewW * 0.45 * Math.max(0, zoomLevel - 0.85);
    const maxPanY = state.viewH * 0.45 * Math.max(0, zoomLevel - 0.85);
    return {
      x: clamp(px, -maxPanX, maxPanX),
      y: clamp(py, -maxPanY, maxPanY)
    };
  }

  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      viewport.setPointerCapture(e.pointerId);
    } catch {}

    if (activePointers.size === 2) {
      // Begin smooth 2-finger pinch zoom
      isPinching = true;
      state.dragging = false;
      state.velYaw = 0;
      state.velPitch = 0;
      pinchStartDist = Math.max(10, getPinchDistance());
      pinchStartZoom = state.targetZoom;
      return;
    }

    if (activePointers.size === 1) {
      // Double-tap on touch devices to quickly zoom in/out at tap spot
      if (e.pointerType === "touch") {
        const now = performance.now();
        const distTap = Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY);
        if (now - lastTapTime < 300 && distTap < 32) {
          if (state.targetZoom > 1.35) {
            state.targetZoom = 1;
            state.targetPanX = 0;
            state.targetPanY = 0;
          } else {
            const rect = viewport.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width * 0.5;
            const relY = e.clientY - rect.top - rect.height * 0.5;
            state.targetZoom = 2.8;
            const clamped = clampPan(-relX * 1.4, -relY * 1.4, state.targetZoom);
            state.targetPanX = clamped.x;
            state.targetPanY = clamped.y;
          }
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
      }

      state.dragging = true;
      state.velYaw = 0;
      state.velPitch = 0;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    }
  });

  viewport.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    const rect = viewport.getBoundingClientRect();
    state.isHovering = true;
    state.hoverX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    state.hoverY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
  });

  viewport.addEventListener("pointermove", (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (e.pointerType === "mouse") {
      const rect = viewport.getBoundingClientRect();
      state.isHovering = true;
      state.hoverX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      state.hoverY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    }

    // Smooth 2-finger pinch-to-zoom
    if (isPinching && activePointers.size >= 2) {
      const dist = getPinchDistance();
      if (pinchStartDist > 0) {
        const nextZoom = clamp(pinchStartZoom * (dist / pinchStartDist), 0.6, 4.5);
        state.targetZoom = nextZoom;
        const clamped = clampPan(state.targetPanX, state.targetPanY, nextZoom);
        state.targetPanX = clamped.x;
        state.targetPanY = clamped.y;
      }
      return;
    }

    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;

    // When zoomed in on touch (or dragging with shift), pan smoothly to inspect text!
    if (e.pointerType === "touch" && state.targetZoom > 1.18) {
      const clamped = clampPan(state.targetPanX + dx, state.targetPanY + dy, state.targetZoom);
      state.targetPanX = clamped.x;
      state.targetPanY = clamped.y;
      return;
    }

    const dYaw = dx * 0.0065;
    const dPitch = dy * 0.0055;
    state.velYaw = dYaw * 0.65;
    state.velPitch = dPitch * 0.65;
    state.targetYaw = clamp(state.targetYaw + dYaw, -1.25, 1.25);
    state.targetPitch = clamp(state.targetPitch + dPitch, -0.75, 0.75);
  });

  viewport.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") {
      state.isHovering = false;
    }
  });

  const endDrag = (e) => {
    if (e && activePointers.has(e.pointerId)) {
      activePointers.delete(e.pointerId);
    }
    if (activePointers.size < 2) {
      isPinching = false;
      pinchStartDist = 0;
    }
    if (activePointers.size === 1) {
      const remaining = Array.from(activePointers.values())[0];
      state.lastX = remaining.x;
      state.lastY = remaining.y;
      state.dragging = true;
    } else if (activePointers.size === 0) {
      state.dragging = false;
    }
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.14 : 0.14;
      state.targetZoom = clamp(state.targetZoom + delta, 0.6, 4.5);
      const clamped = clampPan(state.targetPanX, state.targetPanY, state.targetZoom);
      state.targetPanX = clamped.x;
      state.targetPanY = clamped.y;
    },
    { passive: false }
  );

  // Compact on-screen zoom buttons (great for one-handed mobile use)
  zoomInBtn.addEventListener("click", () => {
    state.targetZoom = clamp(state.targetZoom * 1.35, 0.6, 4.5);
  });
  zoomOutBtn.addEventListener("click", () => {
    state.targetZoom = clamp(state.targetZoom / 1.35, 0.6, 4.5);
    const clamped = clampPan(state.targetPanX, state.targetPanY, state.targetZoom);
    state.targetPanX = clamped.x;
    state.targetPanY = clamped.y;
  });

  // Drag & Drop photo upload
  ["dragenter", "dragover"].forEach((ev) => {
    viewport.addEventListener(ev, (e) => {
      e.preventDefault();
      dropOverlay.classList.add("active");
    });
  });

  ["dragleave", "drop"].forEach((ev) => {
    viewport.addEventListener(ev, (e) => {
      e.preventDefault();
      if (ev === "dragleave" && viewport.contains(e.relatedTarget)) return;
      dropOverlay.classList.remove("active");
    });
  });

  viewport.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) loadImageFile(file);
  });

  // UI Controls
  imageInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) loadImageFile(file);
  });

  sampleBtn.addEventListener("click", useSamplePortrait);

  languageSet.addEventListener("change", () => {
    state.language = languageSet.value;
    buildTokens();
  });

  let customTimer;
  customTextInput.addEventListener("input", () => {
    clearTimeout(customTimer);
    customTimer = setTimeout(() => {
      state.customText = customTextInput.value;
      buildTokens();
    }, 180);
  });

  renderModes.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    renderModes.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state.renderMode = btn.dataset.mode;
    buildTokens();
  });

  colorModes.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    colorModes.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state.colorMode = btn.dataset.color;
    if (state.renderMode === "detail") {
      buildDetailPortrait();
      return;
    }
    // Update existing token colors & refresh sprite atlas
    for (let i = 0; i < state.tokens.length; i++) {
      const t = state.tokens[i];
      t.color = luminanceToColor(t.lum, t.r, t.g, t.b);
    }
    buildAtlas();
  });

  bgModes.addEventListener("click", (e) => {
    const btn = e.target.closest(".bg-dot");
    if (!btn) return;
    bgModes.querySelectorAll(".bg-dot").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    state.bgColor = btn.dataset.bg;
    buildTokens();
  });

  // Sliders
  let rebuildTimer;
  Object.keys(sliders).forEach((key) => {
    sliders[key].addEventListener("input", () => {
      updateSliderLabels();
      state.density = Number(sliders.density.value);
      state.fontScale = Number(sliders.fontSize.value) / 100;
      state.depth = Number(sliders.depth.value);
      state.contrast = Number(sliders.contrast.value) / 100;
      state.brightness = Number(sliders.brightness.value) / 100;
      state.glow = Number(sliders.glow.value);

      if (
        key === "density" ||
        key === "contrast" ||
        key === "brightness" ||
        (key === "fontSize" && state.renderMode === "detail")
      ) {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(buildTokens, 80);
      } else if (key === "glow") {
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(() => {
          if (state.renderMode === "detail") {
            buildDetailPortrait();
          } else {
            buildAtlas();
          }
        }, 80);
      }
    });
  });

  autoRotateChk.addEventListener("change", () => {
    state.autoRotate = autoRotateChk.checked;
  });

  hoverZoomChk.addEventListener("change", () => {
    state.hoverZoomEnabled = hoverZoomChk.checked;
    if (!state.hoverZoomEnabled) {
      state.targetHoverScale = 1;
    }
  });

  holoModeChk.addEventListener("change", () => {
    state.holoEnabled = holoModeChk.checked;
  });

  invertDepthChk.addEventListener("change", () => {
    state.invertDepth = invertDepthChk.checked;
    buildTokens();
  });

  showUnderlayChk.addEventListener("change", () => {
    state.showUnderlay = showUnderlayChk.checked;
  });

  assembleBtn.addEventListener("click", () => {
    const gate = assembleLimiter.tryAcquire();
    if (!gate.allowed) {
      imageStatus.textContent = `Please wait ${gate.retrySec}s before replaying again.`;
      return;
    }
    triggerAssemble();
  });

  resetViewBtn.addEventListener("click", () => {
    state.targetYaw = 0;
    state.targetPitch = 0;
    state.targetZoom = 1;
    state.targetPanX = 0;
    state.targetPanY = 0;
  });

  // High-Res Studio UHD PNG Export (2400px crisp anti-aliased output)
  exportBtn.addEventListener("click", () => {
    const gate = exportLimiter.tryAcquire();
    if (!gate.allowed) {
      imageStatus.textContent = `Export rate limit — please wait ${gate.retrySec}s.`;
      return;
    }
    const aspect = clamp(state.sourceAspect || 0.82, 0.5, 1.8);
    if (state.renderMode === "detail" && state.sourceImage) {
      const uhdCanvas = document.createElement("canvas");
      const uhdCtx = uhdCanvas.getContext("2d");
      const { w, h } = renderDetailCanvas(uhdCanvas, uhdCtx, 2400);

      // Composite onto solid background (pure jet-black or selected color)
      const outCanvas = document.createElement("canvas");
      outCanvas.width = w;
      outCanvas.height = h;
      const outCtx = outCanvas.getContext("2d");
      outCtx.fillStyle = state.bgColor;
      outCtx.fillRect(0, 0, w, h);
      outCtx.imageSmoothingEnabled = true;
      outCtx.imageSmoothingQuality = "high";
      outCtx.drawImage(uhdCanvas, 0, 0);

      // Embed invisible LSB steganography with GitHub/repo/deploy attribution
      embedStegoMetadata(outCtx, w, h);
      stegoStatus.textContent = "High-res PNG downloaded.";

      // Restore live photo buffer so sliders stay consistent
      renderDetailCanvas(detailCanvas, detailCtx, 1400);

      const link = document.createElement("a");
      link.download = `3d-text-portrait-uhd-${Date.now()}.png`;
      link.href = outCanvas.toDataURL("image/png");
      link.click();
      return;
    }

    const outW = 2000;
    const outH = Math.round(outW / aspect);
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = outW;
    exportCanvas.height = outH;
    const exportCtx = exportCanvas.getContext("2d");

    const prevScatter = state.scatter;
    state.scatter = 0;
    renderFrame(exportCtx, outW, outH, 1, true);
    state.scatter = prevScatter;

    // Embed invisible LSB steganography with GitHub/repo/deploy attribution
    embedStegoMetadata(exportCtx, outW, outH);
    stegoStatus.textContent = "High-res PNG downloaded.";

    const link = document.createElement("a");
    link.download = `3d-text-portrait-${Date.now()}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  });

  // Owner Verification Gate (hides verifier UI until unlocked)
  ownerVerifyBtn.addEventListener("click", () => {
    if (ownerUnlocked) {
      ownerVerifierBox.hidden = !ownerVerifierBox.hidden;
      return;
    }
    ownerAuthBox.hidden = !ownerAuthBox.hidden;
    if (!ownerAuthBox.hidden) {
      ownerPassInput.focus();
    }
    stegoStatus.textContent = "";
  });

  async function tryUnlockOwner() {
    const gate = ownerAuthLimiter.tryAcquire();
    if (!gate.allowed) {
      stegoStatus.textContent = `Too many attempts — wait ${gate.retrySec}s.`;
      return;
    }
    const candidate = ownerPassInput.value;
    ownerPassInput.value = "";
    if (!candidate) {
      stegoStatus.textContent = "Enter owner password.";
      return;
    }
    try {
      const hashHex = await sha256Hex(candidate);
      if (hashHex === OWNER_PASS_SHA256) {
        ownerUnlocked = true;
        ownerAuthBox.hidden = true;
        ownerVerifierBox.hidden = false;
        ownerVerifyBtn.textContent = "Owner Mode Unlocked";
        stegoStatus.textContent = "Unlocked. Select any PNG to verify watermark.";
      } else {
        stegoStatus.textContent = "Access denied: incorrect password.";
      }
    } catch {
      stegoStatus.textContent = "Verification unavailable in this browser context.";
    }
  }

  ownerUnlockBtn.addEventListener("click", tryUnlockOwner);
  ownerPassInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      tryUnlockOwner();
    }
  });

  // Verify Hidden Watermark (reads LSB steganography back from any exported PNG)
  verifyStegoInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    verifyStegoInput.value = "";
    if (!ownerUnlocked) {
      stegoStatus.textContent = "Owner verification required.";
      return;
    }
    if (!file) return;
    if (file.type !== "image/png") {
      stegoStatus.textContent = "Select a PNG exported from this studio.";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      stegoStatus.textContent = "File too large (max 15 MB).";
      return;
    }
    const gate = verifyLimiter.tryAcquire();
    if (!gate.allowed) {
      stegoStatus.textContent = `Please wait ${gate.retrySec}s before checking again.`;
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      stegoStatus.textContent = "Could not read PNG file.";
    };
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => {
        stegoStatus.textContent = "Invalid or corrupted PNG file.";
      };
      img.onload = () => {
        try {
          const meta = extractStegoMetadata(img);
          if (!meta) {
            stegoStatus.textContent = "No hidden watermark found in this PNG.";
            return;
          }
          stegoStatus.textContent = `Verified: ${meta.username} | ${meta.repoName} | ${meta.deployUrl} | ${meta.repoUrl} | ${meta.source}`;
        } catch {
          stegoStatus.textContent = "Watermark data could not be decoded.";
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  // Mobile drawer toggle
  panelToggle.addEventListener("click", () => {
    controlsPanel.classList.toggle("open");
  });

  // Init
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  updateSliderLabels();
  useSamplePortrait();
  requestAnimationFrame(animate);
})();
