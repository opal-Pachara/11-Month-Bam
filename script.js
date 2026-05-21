// ============================
// DOM Elements
// ============================
const sectionWelcome = document.getElementById('sectionWelcome');
const sectionMessage = document.getElementById('sectionMessage');
const sectionGift = document.getElementById('sectionGift');
const sectionFinal = document.getElementById('sectionFinal');

const btnStart = document.getElementById('btnStart');
const btnNext = document.getElementById('btnNext');
const btnFinal = document.getElementById('btnFinal');

const letterText = document.getElementById('letterText');
const cursor = document.getElementById('cursor');
const heartsBg = document.getElementById('heartsBg');
const confetti = document.getElementById('confetti');
const giftVideo = document.getElementById('giftVideo');

// ============================
// Letter Message
// ============================
const letterMessage = `ถึงจีราภา ภูสาลี(Bam)...

ครบรอบ 11 เดือนแล้ว ที่เราได้อยู่ด้วยกัน
ทุกวันที่มีเธออยู่ มันเป็นวันที่ดีที่สุดเลย

ขอบคุณที่เข้ามาในชีวิตเค้านะคะ
ขอบคุณที่อยู่ข้างกันในวันที่เค้าไม่มีใครช่วยเหลือ
ขอบคุณทุกรอยยิ้มและทุกความทรงจำที่ผ่านมาตลอด 11 เดือนนะคะคนเก่งของเค้า

รักเธอมาก ๆ นะคะแงวน้อยยย 💕`;

// ============================
// Section Navigation
// ============================
function showSection(hideEl, showEl) {
  hideEl.classList.remove('active');
  hideEl.style.display = 'none';

  showEl.style.display = 'flex';
  // Force reflow for animation
  void showEl.offsetWidth;
  showEl.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================
// Typewriter Effect
// ============================
function typeWriter(text, element, speed = 45) {
  return new Promise((resolve) => {
    let i = 0;
    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        resolve();
      }
    }
    type();
  });
}

// ============================
// Floating Hearts
// ============================
function createFloatingHearts() {
  const hearts = ['💕', '💗', '💖', '🩷', '🌸', '✨', '💐', '🌷'];

  function addHeart() {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (14 + Math.random() * 18) + 'px';
    heart.style.animationDuration = (8 + Math.random() * 12) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsBg.appendChild(heart);

    heart.addEventListener('animationend', () => {
      heart.remove();
    });
  }

  // Initial batch
  for (let i = 0; i < 8; i++) {
    setTimeout(addHeart, i * 600);
  }

  // Continuous
  setInterval(addHeart, 2500);
}

// ============================
// Confetti Effect
// ============================
function createConfetti() {
  const colors = ['#ff8ab8', '#ffb8d4', '#c9a9f5', '#ffe4ef', '#ffd4b8', '#ff5c9c', '#e0cffc'];

  for (let i = 0; i < 50; i++) {
    const piece = document.createElement('div');
    piece.classList.add('confetti-piece');
    piece.style.left = Math.random() * 100 + '%';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.animationDuration = (2 + Math.random() * 3) + 's';
    piece.style.animationDelay = Math.random() * 2 + 's';

    if (Math.random() > 0.5) {
      piece.style.borderRadius = '50%';
    }

    confetti.appendChild(piece);
  }
}

// ============================
// Event Listeners
// ============================

// Button: Start -> Message
btnStart.addEventListener('click', () => {
  showSection(sectionWelcome, sectionMessage);

  // Start typewriter
  typeWriter(letterMessage, letterText, 50).then(() => {
    cursor.style.display = 'none';
    btnNext.style.display = 'inline-flex';
    btnNext.style.animation = 'fadeInUp 0.6s ease-out';
  });
});

// Button: Message -> Gift
btnNext.addEventListener('click', () => {
  showSection(sectionMessage, sectionGift);
});

// Button: Gift -> Final
btnFinal.addEventListener('click', () => {
  // Pause video if playing
  if (giftVideo && !giftVideo.paused) {
    giftVideo.pause();
  }

  showSection(sectionGift, sectionFinal);
  createConfetti();
});

// ============================
// Initialize
// ============================
createFloatingHearts();
