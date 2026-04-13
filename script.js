

// ── Show a small popup message at the bottom ──
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}



// PAGE LOAD EVENT
// Runs everything once the page is ready
// =============================================
document.addEventListener("DOMContentLoaded", () => {

  document.body.classList.add("loaded"); // starts hero animation

  setupSidebar();
  setupScrollReveal();
  setupParallax();
  setupVideoEvents();
  setupForm();
  setupHoverEffect();
  setupKeyboard();
  setupResizeEvent();
  setupParticles();

  showToast("⚡ Welcome to Tech Evolution Timeline!");
  console.log("[PAGE LOAD] Page is ready!");
});



// =============================================
// 1. BUTTON CLICK EVENT
// "Begin Journey" button scrolls to About section
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("heroCta");
  if (!btn) return;

  btn.addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({ behavior: "smooth" });
    showToast("🎯 Button clicked!");
    console.log("[CLICK EVENT] Hero button clicked");
  });
});


// =============================================
// 2. KEYBOARD EVENT
// ESC = close sidebar
// Ctrl+K = open/close sidebar
// Arrow Up/Down = scroll the page
// =============================================
function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    console.log("[KEYBOARD EVENT] Key pressed: " + e.key);

    if (e.key === "Escape") {
      closeSidebar();
      showToast("⌨️ ESC pressed - sidebar closed");
    }

    if (e.ctrlKey && e.key === "k") {
      e.preventDefault();
      toggleSidebar();
      showToast("⌨️ Ctrl+K - sidebar toggled");
    }

    // Only scroll with arrow keys when not typing in a field
    const typing = document.activeElement.tagName === "INPUT" ||
                   document.activeElement.tagName === "TEXTAREA";

    if (!typing) {
      if (e.key === "ArrowDown") window.scrollBy({ top: 120, behavior: "smooth" });
      if (e.key === "ArrowUp")   window.scrollBy({ top: -120, behavior: "smooth" });
    }
  });
}


// =============================================
// 3. FORM SUBMISSION EVENT
// Checks all fields, shows errors if empty/wrong
// =============================================
function setupForm() {
  const form    = document.getElementById("contactForm");
  const name    = document.getElementById("nameInput");
  const email   = document.getElementById("emailInput");
  const message = document.getElementById("messageInput");
  const counter = document.getElementById("charCount");
  const success = document.getElementById("formSuccess");

  if (!form) return;

  // INPUT EVENT - counts characters as you type
  message.addEventListener("input", () => {
    const len = message.value.length;
    counter.textContent = len + " / 300";
    counter.style.color = len > 250 ? "#ff6b35" : "";
    console.log("[INPUT EVENT] Characters typed: " + len);
  });

  // BLUR EVENT - validate when user leaves the field
  name.addEventListener("blur", () => checkName());
  email.addEventListener("blur", () => checkEmail());

  // FOCUS EVENT - clear error when user clicks on field
  name.addEventListener("focus", () => clearError("nameInput", "nameError"));
  email.addEventListener("focus", () => clearError("emailInput", "emailError"));

  // SUBMIT EVENT - validate everything before submitting
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop page from reloading
    console.log("[SUBMIT EVENT] Form submitted");

    const nameOk    = checkName();
    const emailOk   = checkEmail();
    const messageOk = checkMessage();

    if (nameOk && emailOk && messageOk) {
      form.reset();
      counter.textContent = "0 / 300";
      success.classList.add("show");
      showToast("✅ Submitted successfully!");
      setTimeout(() => success.classList.remove("show"), 4000);
    } else {
      showToast("❌ Please fix the errors first.");
    }
  });

  // -- Helper: check if name is valid --
  function checkName() {
    const val = name.value.trim();
    if (!val) return setError("nameInput", "nameError", "Name is required.");
    if (val.length < 2) return setError("nameInput", "nameError", "Name too short.");
    return setSuccess("nameInput", "nameError");
  }

  // -- Helper: check if email is valid --
  function checkEmail() {
    const val = email.value.trim();
    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return setError("emailInput", "emailError", "Email is required.");
    if (!emailFormat.test(val)) return setError("emailInput", "emailError", "Invalid email format.");
    return setSuccess("emailInput", "emailError");
  }

  // -- Helper: check if message is not empty --
  function checkMessage() {
    if (!message.value.trim()) {
      document.getElementById("messageError").textContent = "Message cannot be empty.";
      return false;
    }
    document.getElementById("messageError").textContent = "";
    return true;
  }

  // -- Show error on a field --
  function setError(inputId, errorId, msg) {
    document.getElementById(inputId).className = "error";
    document.getElementById(errorId).textContent = msg;
    return false;
  }

  // -- Mark a field as correct --
  function setSuccess(inputId, errorId) {
    document.getElementById(inputId).className = "success";
    document.getElementById(errorId).textContent = "";
    return true;
  }

  // -- Remove error styling --
  function clearError(inputId, errorId) {
    document.getElementById(inputId).classList.remove("error");
    document.getElementById(errorId).textContent = "";
  }
}


// =============================================
// 4. SCROLL EVENT
// - Updates progress bar at the top
// - Hides the scroll hint arrow
// - Counts up the stats numbers
// - Pauses video when you scroll away
// =============================================
function setupScrollReveal() {
  const progressBar = document.getElementById("scrollProgress");
  const scrollHint  = document.getElementById("scrollHint");

  // Use IntersectionObserver to reveal elements as they enter the screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        console.log("[SCROLL EVENT] Element visible: " + entry.target.className);
      }
    });
  }, { threshold: 0.15 });

  // Watch all elements with class "scroll-reveal"
  document.querySelectorAll(".scroll-reveal").forEach(el => observer.observe(el));

  // Listen for actual scrolling
  window.addEventListener("scroll", () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent   = (scrolled / maxScroll) * 100;

    // Update the top progress bar
    progressBar.style.width = percent + "%";

    // Hide the "scroll down" hint after scrolling a bit
    if (scrolled > 100 && scrollHint) {
      scrollHint.style.opacity = "0";
    }

    // Start counting stats when About section is on screen
    const about = document.getElementById("about");
    if (about) {
      const visible = about.getBoundingClientRect().top < window.innerHeight * 0.7;
      if (visible && !about.dataset.counted) {
        about.dataset.counted = "true";
        countUpStats();
      }
    }

    // Pause video if it's playing and user scrolls
    const video = document.getElementById("mainVideo");
    if (video && !video.paused) {
      video.pause();
      showToast("⏸ Video paused - you scrolled away!");
      console.log("[SCROLL EVENT] Video paused on scroll");
    }

  }, { passive: true });
}

// Counts the stat numbers from 0 up to their target value
function countUpStats() {
  document.querySelectorAll(".stat-num[data-target]").forEach(el => {
    const target = parseInt(el.dataset.target);
    let current  = 0;
    const step   = target / 75; // 75 frames roughly = smooth animation

    function tick() {
      current += step;
      if (current >= target) {
        el.textContent = target;
        return;
      }
      el.textContent = Math.floor(current);
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    console.log("[COUNTER] Counting up to " + target);
  });
}


// =============================================
// 9. IMAGE PARALLAX EFFECT
// Elements move at different speeds when scrolling
// creating a 3D depth effect
// =============================================
function setupParallax() {
  const heroBg = document.getElementById("heroBg");
  const cards  = document.querySelectorAll(".parallax-item");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Hero background moves slower than the page = depth effect
    if (heroBg) {
      heroBg.style.transform = "translateY(" + (scrollY * 0.3) + "px)";
    }

    // Each gallery card moves at its own speed (set in data-speed)
    cards.forEach(card => {
      const speed  = parseFloat(card.dataset.speed) || 0.2;
      const center = card.getBoundingClientRect().top + card.offsetHeight / 2 - window.innerHeight / 2;
      card.style.transform = "translateY(" + (center * speed * -1) + "px)";
    });

  }, { passive: true });
}


// =============================================
// 10. DYNAMIC SIDEBAR NAVIGATION
// Opens and closes the side menu
// =============================================
let isOpen = false;

function setupSidebar() {
  document.getElementById("menuBtn").addEventListener("click", () => {
    toggleSidebar();
    showToast("🗂️ Sidebar toggled");
  });

  document.getElementById("sidebarClose").addEventListener("click", () => {
    closeSidebar();
    showToast("✕ Sidebar closed");
  });

  document.getElementById("sidebarOverlay").addEventListener("click", () => {
    closeSidebar();
  });

  // Each nav link closes the sidebar and scrolls to the section
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      closeSidebar();
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 300);
    });
  });
}

function toggleSidebar() {
  isOpen ? closeSidebar() : openSidebar();
}

function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("sidebar").setAttribute("aria-hidden", "false");
  document.getElementById("sidebarOverlay").classList.add("active");
  isOpen = true;
  console.log("[SIDEBAR] Opened");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebar").setAttribute("aria-hidden", "true");
  document.getElementById("sidebarOverlay").classList.remove("active");
  isOpen = false;
  console.log("[SIDEBAR] Closed");
}


// =============================================
// 7. HOVER EVENT
// Timeline cards glow where your mouse is
// =============================================
function setupHoverEffect() {
  document.querySelectorAll(".timeline-card").forEach(card => {

    // When mouse enters the card
    card.addEventListener("mouseenter", () => {
      console.log("[HOVER EVENT] Mouse entered card: " + card.querySelector("h3")?.textContent);
    });

    // As mouse moves, create a spotlight following it
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(123,97,255,0.15), var(--surface) 65%)`;
    });

    // When mouse leaves, reset the background
    card.addEventListener("mouseleave", () => {
      card.style.background = "";
    });

  });
}


// =============================================
// 8. VIDEO EVENTS
// play, pause, timeupdate, ended
// =============================================
function setupVideoEvents() {
  const video       = document.getElementById("mainVideo");
  const overlay     = document.getElementById("videoOverlay");
  const playBtn     = document.getElementById("videoPlayBtn");
  const statusText  = document.getElementById("videoStatus");
  const timeText    = document.getElementById("videoTime");
  const progressBar = document.getElementById("videoProgressFill");
  const badge       = document.getElementById("videoEventBadge");

  if (!video) return;

  // Show a badge label on the video (e.g. "▶ play event")
  function showBadge(text) {
    badge.textContent = text;
    badge.classList.add("show");
    setTimeout(() => badge.classList.remove("show"), 2000);
  }

  // Convert seconds to "m:ss" format
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return m + ":" + s;
  }

  // Click the play button to toggle play/pause
  playBtn.addEventListener("click", () => {
    video.paused ? video.play() : video.pause();
  });

  // Also click directly on the video
  video.addEventListener("click", () => {
    video.paused ? video.play() : video.pause();
  });

  // VIDEO PLAY EVENT
  video.addEventListener("play", () => {
    overlay.classList.add("hidden");
    statusText.textContent = "▶ Playing";
    showBadge("▶ play event");
    showToast("🎬 Video is playing!");
    console.log("[VIDEO EVENT] play");
  });

  // VIDEO PAUSE EVENT
  video.addEventListener("pause", () => {
    overlay.classList.remove("hidden");
    playBtn.textContent = "▶";
    statusText.textContent = "⏸ Paused";
    showBadge("⏸ pause event");
    console.log("[VIDEO EVENT] pause");
  });

  // VIDEO TIMEUPDATE EVENT - updates the progress bar as video plays
  video.addEventListener("timeupdate", () => {
    if (!video.duration) return;
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = percent + "%";
    timeText.textContent = formatTime(video.currentTime) + " / " + formatTime(video.duration);
  });

  // VIDEO ENDED EVENT
  video.addEventListener("ended", () => {
    overlay.classList.remove("hidden");
    playBtn.textContent = "↺";
    statusText.textContent = "✅ Ended - click to replay";
    progressBar.style.width = "100%";
    showBadge("✅ ended event");
    showToast("✅ Video ended!", 3000);
    console.log("[VIDEO EVENT] ended");
  });

  // Click on the progress bar to seek to that position
  document.querySelector(".video-progress-bar").addEventListener("click", (e) => {
    if (!video.duration) return;
    const rect    = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    video.currentTime = percent * video.duration;
  });

  // VIDEO LOADEDMETADATA EVENT - fires when video info is ready
  video.addEventListener("loadedmetadata", () => {
    timeText.textContent   = "0:00 / " + formatTime(video.duration);
    statusText.textContent = "Ready to play";
    console.log("[VIDEO EVENT] loadedmetadata - duration: " + formatTime(video.duration));
  });
}


// =============================================
// 5. WINDOW RESIZE EVENT
// Shows the current window size when resized
// =============================================
function setupResizeEvent() {
  const indicator = document.getElementById("resizeIndicator");
  let timer;

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    let size = "Desktop";
    if (w < 480)       size = "Mobile S";
    else if (w < 768)  size = "Mobile";
    else if (w < 1024) size = "Tablet";

    indicator.textContent = "↔ " + w + "px × " + h + "px — " + size;
    indicator.classList.add("show");

    clearTimeout(timer);
    timer = setTimeout(() => indicator.classList.remove("show"), 2000);

    console.log("[RESIZE EVENT] " + w + " x " + h + " (" + size + ")");
  });
}


// =============================================
// 6. PAGE LOAD - FLOATING PARTICLES
// Creates small animated dots in the hero section
// =============================================
function setupParticles() {
  const container = document.getElementById("particles");
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const dot = document.createElement("div");
    dot.className = "particle";

    // Random size, position, speed, and drift direction
    dot.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: -10px;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      --dur: ${8 + Math.random() * 12}s;
      --delay: ${Math.random() * 10}s;
      --drift: ${(Math.random() - 0.5) * 200}px;
      opacity: 0;
    `;

    // Alternate between 3 accent colors
    if (i % 3 === 1) dot.style.background = "var(--accent3)";
    if (i % 3 === 2) dot.style.background = "var(--accent2)";

    container.appendChild(dot);
  }

  console.log("[PAGE LOAD] 30 particles created");
}
