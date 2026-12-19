/* =========================================================
   ✏️  CUSTOMIZE EVERYTHING HERE
   ========================================================= */
const CONFIG = {
  welcome: {
    title: "Happy New Year, My Special Person ❤️",
    subtitle: "I made something special just for you...",
    button: "Open Your Surprise ✨"
  },

  letter: {
    heading: "My Dearest,",
    paragraphs: [
      "As this year comes to a close, I keep thinking about the quiet moments that made it so beautiful. Every laugh, every conversation, every small moment of being together has meant more to me than I know how to say.",
      "I wanted to write it down, so you would always have it: you make my days brighter, softer and more meaningful. Being close to you feels like coming home.",
      "Thank you for being exactly who you are. Whatever the new year brings, I hope we walk into it side by side."
    ],
    signature: "With all my love"
  },

  music: {
    title: "Rani Marida",
    artist: "Cheba Souad · DJ Jozeph 1M Remix",
    cover: "images/song-cover.jpg",           // square artwork shown beside the player
    audio: "assets/music/rani-marida.mp3",    // the song file inside the music folder
    missingAudioNote: "The song file is missing. Put it at assets/music/rani-marida.mp3 to hear it here."
  },

  gallery: {
    title: "Our Memories",
    subtitle: "Tap any photo to see it up close",
    slideshowSeconds: 4.8,   // how long each photo stays on screen during the slideshow
    autoplay: false          // true = the slideshow starts by itself when the gallery opens
  },

  /*
    PHOTOS: one block per photo, shown in the order listed.
    - src     : path to the photo inside the "images" folder, e.g. "images/photo-1.jpg"
    - caption : short title shown under the photo
    - message : the romantic message shown under the photo
    To add a photo: copy it into the images folder, then add a new block here.
    To remove one: delete its whole block.
  */
  photos: [
    {
      src: "images/photo-1.jpg",
      caption: "Our first adventure",
      message: "The day I knew I wanted more of these moments with you."
    },
    {
      src: "images/photo-2.jpg",
      caption: "Quiet evenings",
      message: "Some of my favorite times are the simple ones, just being together."
    },
    {
      src: "images/photo-3.jpg",
      caption: "Where we laughed",
      message: "Your smile is still the best thing I've ever seen."
    },
    {
      src: "images/photo-4.jpg",
      caption: "Always you",
      message: "Every memory with you is one I'll keep forever."
    }
  ],

  finalKicker: "One last thing... ❤️",
  finalText: [
    "I hope this new year brings you happiness, beautiful memories, and everything your heart wishes for.",
    "And I hope I can be part of some of those beautiful moments."
  ]
};

/* =========================================================
   APP LOGIC (no need to edit below unless you want to)
   ========================================================= */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.innerWidth < 600;

  const VIEW_FOR_GIFT = {
    letter: "view-letter",
    music: "view-music",
    photos: "view-photos"
  };

  const TILTS = ["-2deg", "1.5deg", "-1deg", "2deg"];
  const opened = new Set();
  let currentScreen = "welcome";
  let giftBusy = false;

  /* ---------- INIT ---------- */
  function init() {
    fillText();
    createParticles();
    setupScreens();
    setupGifts();
    setupLetter();
    setupMusic();
    setupGallery();
    setupFinal();
    setupCelebrationCanvas();
  }

  /* ---------- TEXT ---------- */
  function fillText() {
    $("welcomeTitle").textContent = CONFIG.welcome.title;
    $("welcomeSubtitle").textContent = CONFIG.welcome.subtitle;
    $("openSurpriseBtn").textContent = CONFIG.welcome.button;
  }

  /* ---------- FLOATING PARTICLES ---------- */
  function createParticles() {
    if (reduceMotion) return;
    const host = $("particles");
    const count = isSmall ? 20 : 38;

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "particle";
      const size = 2 + Math.random() * 5;
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${Math.random() * 100}%`;
      el.style.setProperty("--o", (0.35 + Math.random() * 0.5).toFixed(2));
      el.style.setProperty("--drift", `${Math.round(Math.random() * 60 - 30)}px`);
      el.style.animationDuration = `${9 + Math.random() * 12}s`;
      el.style.animationDelay = `${-Math.random() * 20}s`;
      host.appendChild(el);
    }
  }

  /* ---------- SCREEN MANAGEMENT ---------- */
  function setupScreens() {
    $("openSurpriseBtn").addEventListener("click", () => showScreen("gifts"));

    document.querySelectorAll("[data-back]").forEach((btn) => {
      btn.addEventListener("click", () => showScreen("gifts"));
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pauseMusic();
        stopSlideshow();
      }
    });
  }

  function showScreen(id) {
    if (id === currentScreen) return;

    if (currentScreen === "view-music") pauseMusic();
    if (currentScreen === "view-photos") {
      stopSlideshow();
      closeLightbox(false);
    }

    currentScreen = id;

    document.querySelectorAll(".screen").forEach((screen) => {
      const isActive = screen.id === id;
      screen.classList.toggle("active", isActive);
      if (isActive) screen.scrollTop = 0;
    });

    if (id === "view-photos" && CONFIG.gallery.autoplay) startSlideshow();
    if (id === "final") startCelebration();
    else stopCelebration();
  }

  /* ---------- GIFT SELECTION + OPENING LOGIC ---------- */
  function setupGifts() {
    document.querySelectorAll(".gift").forEach((card) => {
      const key = card.dataset.gift;

      card.addEventListener("touchstart", () => card.classList.add("touching"), { passive: true });

      const release = () => card.classList.remove("touching");
      card.addEventListener("touchend", release);
      card.addEventListener("touchcancel", release);

      card.addEventListener("click", () => openGift(card, key));
    });

    $("finalBtn").addEventListener("click", () => showScreen("final"));
  }

  function openGift(card, key) {
    if (giftBusy) return;
    giftBusy = true;

    card.classList.add("opening");

    setTimeout(() => {
      markOpened(card, key);
      card.classList.remove("opening");
      showScreen(VIEW_FOR_GIFT[key]);
      giftBusy = false;
    }, reduceMotion ? 150 : 950);
  }

  function markOpened(card, key) {
    opened.add(key);
    card.classList.add("is-opened");
    card.querySelector(".gift-status").textContent = "Opened ✓";

    $("giftsHint").textContent =
      opened.size === 3
        ? "Every gift has been opened ✨"
        : `${opened.size} of 3 opened`;

    if (opened.size === 3) {
      $("finalPrompt").classList.remove("hidden");
    }
  }

  /* ---------- GIFT 1: LETTER ---------- */
  function setupLetter() {
    $("letterHeading").textContent = CONFIG.letter.heading;
    $("letterSign").textContent = CONFIG.letter.signature;

    const body = $("letterBody");
    CONFIG.letter.paragraphs.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = `${0.5 + i * 0.4}s`;
      body.appendChild(p);
    });

    const envelope = $("envelope");
    envelope.addEventListener("click", () => openEnvelope(envelope));
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope(envelope);
      }
    });

    $("replayLetter").addEventListener("click", resetEnvelope);
  }

  function openEnvelope(envelope) {
    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");
    envelope.setAttribute("aria-expanded", "true");

    setTimeout(() => {
      envelope.classList.add("gone");
      $("letterCard").classList.add("show");
      $("replayLetter").classList.remove("hidden");
    }, reduceMotion ? 100 : 1300);
  }

  function resetEnvelope() {
    const envelope = $("envelope");
    envelope.classList.remove("open", "gone");
    envelope.setAttribute("aria-expanded", "false");
    $("letterCard").classList.remove("show");
    $("replayLetter").classList.add("hidden");
  }

  /* ---------- GIFT 2: MUSIC PLAYER ---------- */
  let audio = null;

  function setupMusic() {
    audio = $("audio");
    const cfg = CONFIG.music;

    $("songTitle").textContent = cfg.title;
    $("songArtist").textContent = cfg.artist;

    const cover = $("coverImg");
    cover.src = cfg.cover;
    cover.addEventListener("error", () => {
      cover.removeAttribute("src");
      cover.style.background = "radial-gradient(circle at 30% 30%, #f7d3de, #7a1f42)";
    });

    audio.src = cfg.audio;
    audio.addEventListener("error", () => showMusicNote(cfg.missingAudioNote));

    const viz = $("visualizer");
    for (let i = 0; i < 28; i++) {
      const bar = document.createElement("span");
      bar.style.setProperty("--d", `${(0.7 + Math.random() * 0.9).toFixed(2)}s`);
      bar.style.setProperty("--delay", `${(-Math.random() * 1.5).toFixed(2)}s`);
      viz.appendChild(bar);
    }

    $("playBtn").addEventListener("click", togglePlay);

    audio.addEventListener("play", () => setPlayingUI(true));
    audio.addEventListener("pause", () => setPlayingUI(false));
    audio.addEventListener("ended", () => {
      setPlayingUI(false);
      audio.currentTime = 0;
      updateProgress();
    });
    audio.addEventListener("loadedmetadata", updateProgress);
    audio.addEventListener("timeupdate", updateProgress);

    $("progress").addEventListener("input", (e) => {
      if (audio.duration && isFinite(audio.duration)) {
        audio.currentTime = (e.target.value / 100) * audio.duration;
      }
    });

    setPlayingUI(false);
  }

  function togglePlay() {
    if (audio.error) {
      showMusicNote(CONFIG.music.missingAudioNote);
      return;
    }

    if (audio.paused) {
      audio.play().catch(() => showMusicNote(CONFIG.music.missingAudioNote));
    } else {
      audio.pause();
    }
  }

  function pauseMusic() {
    if (audio && !audio.paused) audio.pause();
  }

  function setPlayingUI(isPlaying) {
    const btn = $("playBtn");
    btn.textContent = isPlaying ? "❚❚" : "▶";
    btn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
    $("visualizer").classList.toggle("playing", isPlaying);
    $("coverWrap").classList.toggle("playing", isPlaying);
  }

  function showMusicNote(text) {
    const note = $("musicNote");
    note.textContent = text;
    note.classList.remove("hidden");
  }

  function updateProgress() {
    const duration = isFinite(audio.duration) ? audio.duration : 0;
    const current = audio.currentTime || 0;
    $("progress").value = duration ? (current / duration) * 100 : 0;
    $("currentTime").textContent = formatTime(current);
    $("duration").textContent = formatTime(duration);
  }

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  /* ---------- GIFT 3: MEMORIES GALLERY ---------- */
  let galleryIndex = 0;
  let galleryBusy = false;
  let galleryMode = "stack";       // "stack" or "grid"
  let slideshowOn = false;
  let slideshowTimer = null;
  let lbOpen = false;
  let lbIndex = 0;
  let lbResume = false;

  function setupGallery() {
    const total = CONFIG.photos.length;
    const g = CONFIG.gallery;

    $("memoriesTitle").textContent = g.title;
    $("memoriesSub").textContent = g.subtitle;
    $("slideProgress").style.setProperty("--slide-ms", `${g.slideshowSeconds * 1000}ms`);

    if (total === 0) {
      $("polaroidStage").innerHTML =
        '<p class="photo-message">Add photos to the images folder and list them in CONFIG.photos.</p>';
      $("slideshowBtn").disabled = true;
      return;
    }

    const dots = $("dots");
    CONFIG.photos.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to photo ${i + 1}`);
      dot.addEventListener("click", () => userGoTo(i));
      dots.appendChild(dot);
    });

    $("prevPhoto").addEventListener("click", () => userStep(-1));
    $("nextPhoto").addEventListener("click", () => userStep(1));
    $("modeStack").addEventListener("click", () => setGalleryMode("stack"));
    $("modeGrid").addEventListener("click", () => setGalleryMode("grid"));
    $("slideshowBtn").addEventListener("click", () => {
      if (slideshowOn) stopSlideshow();
      else startSlideshow();
    });

    setupSwipe($("polaroidStage"), (dir) => userStep(dir));

    buildGrid();
    setupLightbox();

    $("polaroidStage").appendChild(buildSlide(0, "enter-right"));
    updateGalleryUI();
  }

  /* Swipe helper: calls onSwipe(1) for a left swipe, onSwipe(-1) for a right swipe */
  function setupSwipe(el, onSwipe) {
    let startX = null;
    let startY = null;

    el.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    el.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        onSwipe(dx < 0 ? 1 : -1);
      }
    });
  }

  /* Builds one Polaroid (photo + caption). Used by stack, grid and lightbox alike. */
  function createPolaroid(index, extraClass) {
    const photo = CONFIG.photos[index];

    const figure = document.createElement("figure");
    figure.className = `polaroid ${extraClass || ""}`.trim();
    figure.style.setProperty("--tilt", TILTS[index % TILTS.length]);

    const frame = document.createElement("div");
    frame.className = "photo-frame";
    frame.dataset.hint = `Add your photo at ${photo.src}`;

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => frame.classList.add("missing"));
    frame.appendChild(img);

    const caption = document.createElement("figcaption");
    caption.textContent = photo.caption;

    figure.append(frame, caption);
    return figure;
  }

  /* One slide of the stack view: Polaroid + romantic message */
  function buildSlide(index, animClass) {
    const slide = document.createElement("div");
    slide.className = `slide ${animClass || ""}`.trim();

    const figure = createPolaroid(index, "clickable");
    figure.addEventListener("click", () => openLightbox(index));

    const message = document.createElement("p");
    message.className = "photo-message";
    message.textContent = CONFIG.photos[index].message;

    slide.append(figure, message);
    return slide;
  }

  /* Grid view: every photo with its message, built once */
  function buildGrid() {
    const grid = $("gridView");

    CONFIG.photos.forEach((photo, i) => {
      const item = document.createElement("div");
      item.className = "grid-item";
      item.setAttribute("role", "button");
      item.tabIndex = 0;
      item.setAttribute("aria-label", `Open photo: ${photo.caption}`);
      item.style.setProperty("--d", `${i * 0.08}s`);

      const message = document.createElement("p");
      message.className = "grid-message";
      message.textContent = photo.message;

      item.append(createPolaroid(i, "grid-polaroid"), message);

      item.addEventListener("click", () => openLightbox(i));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(i);
        }
      });

      grid.appendChild(item);
    });
  }

  function setGalleryMode(mode) {
    if (mode === galleryMode) return;
    galleryMode = mode;

    const stack = mode === "stack";
    $("stackView").classList.toggle("hidden", !stack);
    $("gridView").classList.toggle("hidden", stack);

    $("modeStack").classList.toggle("active", stack);
    $("modeStack").setAttribute("aria-pressed", String(stack));
    $("modeGrid").classList.toggle("active", !stack);
    $("modeGrid").setAttribute("aria-pressed", String(!stack));

    $("slideshowBtn").disabled = !stack;
    if (!stack) stopSlideshow();
  }

  /* Manual navigation: moves the stack and restarts the slideshow timer if it is running */
  function userStep(direction) {
    step(direction);
    if (slideshowOn) restartSlideshowTimer();
  }

  function userGoTo(index) {
    goTo(index);
    if (slideshowOn) restartSlideshowTimer();
  }

  function step(direction) {
    const total = CONFIG.photos.length;
    goTo((galleryIndex + direction + total) % total, direction);
  }

  function goTo(index, direction) {
    if (galleryBusy || index === galleryIndex) return;

    const dir = direction || (index > galleryIndex ? 1 : -1);
    galleryBusy = true;

    const stage = $("polaroidStage");
    const old = stage.querySelector(".slide");
    if (old) old.classList.add(dir > 0 ? "leave-left" : "leave-right");

    galleryIndex = index;
    updateGalleryUI();

    setTimeout(() => {
      stage.innerHTML = "";
      stage.appendChild(buildSlide(index, dir > 0 ? "enter-right" : "enter-left"));
      galleryBusy = false;
    }, reduceMotion ? 0 : 380);
  }

  function updateGalleryUI() {
    const total = CONFIG.photos.length;
    $("photoCounter").textContent = `${galleryIndex + 1} / ${total}`;

    document.querySelectorAll("#dots button").forEach((dot, i) => {
      dot.classList.toggle("active", i === galleryIndex);
    });
  }

  /* ---------- SLIDESHOW ---------- */
  function startSlideshow() {
    if (slideshowOn || galleryMode !== "stack" || CONFIG.photos.length < 2) return;

    slideshowOn = true;
    $("stackView").classList.add("slideshow-on");

    const btn = $("slideshowBtn");
    btn.textContent = "❚❚ Pause";
    btn.classList.add("is-on");
    btn.setAttribute("aria-pressed", "true");

    restartSlideshowTimer();
  }

  function restartSlideshowTimer() {
    clearInterval(slideshowTimer);
    const ms = CONFIG.gallery.slideshowSeconds * 1000;

    slideshowTimer = setInterval(() => {
      step(1);
      runSlideProgress();
    }, ms);

    runSlideProgress();
  }

  function stopSlideshow() {
    if (!slideshowOn) return;
    slideshowOn = false;

    clearInterval(slideshowTimer);
    slideshowTimer = null;

    $("stackView").classList.remove("slideshow-on");
    $("slideProgress").classList.remove("run");

    const btn = $("slideshowBtn");
    btn.textContent = "▶ Slideshow";
    btn.classList.remove("is-on");
    btn.setAttribute("aria-pressed", "false");
  }

  /* Restarts the thin progress line so it fills during each slide */
  function runSlideProgress() {
    const bar = $("slideProgress");
    bar.classList.remove("run");
    void bar.offsetWidth;
    bar.classList.add("run");
  }

  /* ---------- FULLSCREEN LIGHTBOX ---------- */
  function setupLightbox() {
    const lb = $("lightbox");

    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lb-stage")) closeLightbox();
    });

    $("lbClose").addEventListener("click", () => closeLightbox());
    $("lbPrev").addEventListener("click", () => lbStep(-1));
    $("lbNext").addEventListener("click", () => lbStep(1));

    $("lbImg").addEventListener("error", () => $("lbFrame").classList.add("missing"));

    setupSwipe(lb, (dir) => lbStep(dir));

    document.addEventListener("keydown", (e) => {
      if (lbOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") lbStep(1);
        if (e.key === "ArrowLeft") lbStep(-1);
        return;
      }

      if (currentScreen !== "view-photos" || galleryMode !== "stack") return;
      if (e.key === "ArrowRight") userStep(1);
      if (e.key === "ArrowLeft") userStep(-1);
    });
  }

  function openLightbox(index) {
    if (lbOpen) return;

    lbOpen = true;
    lbIndex = index;
    lbResume = slideshowOn;
    stopSlideshow();

    if (index !== galleryIndex) goTo(index);

    renderLightbox(false);

    const lb = $("lightbox");
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    $("lbClose").focus({ preventScroll: true });
  }

  function closeLightbox(resume = true) {
    if (!lbOpen) return;

    lbOpen = false;

    const lb = $("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");

    if (resume && lbResume && currentScreen === "view-photos") startSlideshow();
    lbResume = false;
  }

  function lbStep(direction) {
    const total = CONFIG.photos.length;
    lbIndex = (lbIndex + direction + total) % total;
    renderLightbox(true);

    /* keep the gallery behind the lightbox on the same photo */
    if (galleryIndex !== lbIndex) goTo(lbIndex, direction);
  }

  function renderLightbox(animate) {
    const photo = CONFIG.photos[lbIndex];
    const frame = $("lbFrame");
    const img = $("lbImg");

    frame.classList.remove("missing");
    frame.dataset.hint = `Add this photo at ${photo.src}`;
    img.src = photo.src;
    img.alt = photo.caption;

    $("lbTitle").textContent = photo.caption;
    $("lbMessage").textContent = photo.message;
    $("lbCounter").textContent = `${lbIndex + 1} / ${CONFIG.photos.length}`;

    if (animate) {
      img.classList.remove("swap");
      void img.offsetWidth;
      img.classList.add("swap");
    }
  }

  /* ---------- FINAL SURPRISE ---------- */
  function setupFinal() {
    $("finalKicker").textContent = CONFIG.finalKicker;

    const wrap = $("finalText");
    CONFIG.finalText.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      wrap.appendChild(p);
    });
  }

  /* ---------- CELEBRATION CANVAS (glowing hearts + stars) ---------- */
  const canvas = $("celebration");
  const ctx = canvas.getContext("2d");
  const COLORS = ["#fbe3ea", "#f5cdd8", "#e8a0b4", "#fff4e6", "#e2bf86"];
  let fx = [];
  let rafId = null;

  function setupCelebrationCanvas() {
    window.addEventListener("resize", () => {
      if (currentScreen === "final") resizeCanvas();
    });
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnParticle(initial) {
    return {
      type: Math.random() < 0.6 ? "heart" : "star",
      x: Math.random() * window.innerWidth,
      y: initial ? Math.random() * window.innerHeight : window.innerHeight + 30,
      size: 7 + Math.random() * 13,
      speed: (reduceMotion ? 0.25 : 0.4) + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      swayAmp: 8 + Math.random() * 22,
      alpha: 0.35 + Math.random() * 0.6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    };
  }

  function drawHeart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s / 4);
    ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s / 4);
    ctx.bezierCurveTo(x - s / 2, y + s / 2, x, y + s * 0.75, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.75, x + s / 2, y + s / 2, x + s / 2, y + s / 4);
    ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s / 4);
    ctx.closePath();
    ctx.fill();
  }

  function drawSparkle(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (const p of fx) {
      p.y -= p.speed;
      p.sway += 0.012;

      if (p.y < -40) Object.assign(p, spawnParticle(false));

      const x = p.x + Math.sin(p.sway) * p.swayAmp;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 14;

      if (p.type === "heart") drawHeart(x, p.y, p.size);
      else drawSparkle(x, p.y, p.size);

      ctx.restore();
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startCelebration() {
    resizeCanvas();
    const count = isSmall ? 24 : 48;
    fx = Array.from({ length: count }, () => spawnParticle(true));
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  function stopCelebration() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  /* ---------- START ---------- */
  init();
})();
