// ================================
//  MOTHER'S DAY WEBSITE — JS
// ================================

let currentPage = 0;
const totalPages = 6;

/* ---------- PAGE NAVIGATION ---------- */
function goToPage(index) {
  if (index < 0 || index >= totalPages) return;

  const oldPage = document.getElementById('page-' + currentPage);
  const newPage = document.getElementById('page-' + index);

  oldPage.classList.add('exit');
  oldPage.classList.remove('active');

  setTimeout(() => {
    oldPage.classList.remove('exit');
  }, 500);

  newPage.classList.add('active');

  // update nav
  document.querySelectorAll('.nav-item').forEach((el, i) => {
    el.classList.toggle('active', i === index);
  });

  currentPage = index;

  // Special page inits
  if (index === 5) spawnHearts();
}

/* ---------- NAV CLICK ---------- */
document.querySelectorAll('.nav-item').forEach(el => {
  el.addEventListener('click', () => {
    goToPage(parseInt(el.dataset.page));
  });
});

/* ---------- ENVELOPE CLICK ---------- */
const waxSeal = document.getElementById('waxSeal');
const envelope = document.getElementById('envelope');

if (waxSeal) {
  waxSeal.addEventListener('click', openEnvelope);
  envelope.addEventListener('click', openEnvelope);
}

function openEnvelope() {
  envelope.style.animation = 'none';
  envelope.style.transform = 'scale(1.05) rotate(-2deg)';
  envelope.style.transition = 'all 0.3s';

  setTimeout(() => {
    envelope.style.transform = 'scale(0) rotate(10deg)';
    envelope.style.opacity = '0';
  }, 200);

  setTimeout(() => {
    goToPage(1);
    envelope.style.transform = '';
    envelope.style.opacity = '';
    envelope.style.transition = '';
    envelope.style.animation = '';
  }, 700);
}

/* ---------- GIFT DATA ----------
   To add your own photos:
   - Put image files in the same folder as index.html
   - Replace the "image" value below with your filename
   e.g.  image: "photos/mama1.jpg"
   Leave image as "" to show the placeholder emoji instead.
-----------------------------------*/
const gifts = [
  {
    title: "Gift 1 — A Memory 💖",
    emoji: "📸",
    image: "",          // ← replace with e.g. "mama1.jpg"
    letter: `Dear Mama,\n\naapko yaad hai bachpan mai aapne kitna pyaar kiya but bohot pitai bhi kiya.\n\n best memory jab aapne wo laltain faik ke mara tha 😂\n\n I love you endlessly. 💕`
  },
  {
    title: "Gift 2 — My Love 🌸",
    emoji: "🌷",
    image: "",          // ← replace with e.g. "mama2.jpg"
    letter: `Dear Mama,\n\nMaa,
Aap sirf meri mother nahi, meri best friend, meri biggest supporter aur meri safe place ho. ❤️
Life me jitna bhi grow kar jaun, aapke bina sab incomplete lagega.\n\nAur haan… aapki daant aur wo lamp wali legendary pitai 😂 bhi ab funny memory lagti hai.
Thank you for loving me even when I was impossible to handle 😭💖\n\nLove you forever, Maa.  🌸`
  },
  {
    title: "Gift 3 — A Promise 🌹",
    emoji: "🤝",
    image: "",          // ← replace with e.g. "mama3.jpg"
    letter: `Dear Mama,\n\nMaa,
Main promise karta hoon ki chahe life me kitna bhi busy ho jaun, aapko kabhi akela feel nahi hone dunga. ❤️
Main hamesha aapka respect karunga, aapka khayal rakhunga, aur aapko proud feel karwane ki puri koshish karunga.
Aapne meri har problem me mera saath diya hai, ab meri baari hai ki main hamesha aapke saath khada rahun. 🤍
 😂✨

Love you forever, Maa. ❤️`
  }
];

/* ---------- OPEN GIFT POPUP ---------- */
function openGiftPopup(index) {
  const gift   = gifts[index];
  const overlay = document.getElementById('giftOverlay');
  const img     = document.getElementById('popupImg');
  const placeholder = document.getElementById('popupPlaceholder');
  const emoji   = document.getElementById('popupEmoji');

  document.getElementById('popupTitle').textContent = gift.title;
  document.getElementById('popupText').textContent  = gift.letter;

  if (gift.image) {
    img.src = gift.image;
    img.style.display = 'block';
    placeholder.style.display = 'none';
  } else {
    img.style.display = 'none';
    placeholder.style.display = 'flex';
    emoji.textContent = gift.emoji;
  }

  overlay.classList.add('open');
}

/* ---------- CLOSE POPUP ---------- */
function closeGiftPopup(e) {
  if (!e || e.target === document.getElementById('giftOverlay') || e.currentTarget?.classList.contains('popup-close')) {
    document.getElementById('giftOverlay').classList.remove('open');
  }
}

// old openGift kept for safety (no-op)
function openGift() {}

/* ---------- HEART RAIN ---------- */
function spawnHearts() {
  const container = document.getElementById('heartsRain');
  if (!container) return;
  container.innerHTML = '';

  const emojis = ['❤️', '🩷', '💕', '💖', '💗', '🌸', '✨'];

  for (let i = 0; i < 18; i++) {
    const h = document.createElement('span');
    h.classList.add('falling-heart');
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const left = Math.random() * 100;
    const delay = Math.random() * 4;
    const dur   = 4 + Math.random() * 4;
    const size  = 14 + Math.random() * 18;

    h.style.left     = left + 'vw';
    h.style.fontSize = size + 'px';
    h.style.animationDuration = dur + 's';
    h.style.animationDelay   = delay + 's';

    container.appendChild(h);
  }
}

/* ---------- KEYBOARD NAVIGATION ---------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (currentPage < totalPages - 1) goToPage(currentPage + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (currentPage > 0) goToPage(currentPage - 1);
  }
});

/* ---------- TOUCH/SWIPE SUPPORT ---------- */
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (dx < 0 && currentPage < totalPages - 1) goToPage(currentPage + 1);
    if (dx > 0 && currentPage > 0) goToPage(currentPage - 1);
  }
}, { passive: true });

/* ---------- INIT ---------- */
document.getElementById('page-0').classList.add('active');