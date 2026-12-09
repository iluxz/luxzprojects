// smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Konami Code Secret ──
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIndex = 0;
let secretUnlocked = false;

document.addEventListener('keydown', e => {
  if (e.key === konami[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konami.length) {
      konamiIndex = 0;
      unlockSecret();
    }
  } else {
    konamiIndex = 0;
  }
});

function unlockSecret() {
  if (secretUnlocked) return;
  secretUnlocked = true;
  const secret = document.getElementById('secret');
  if (secret) {
    secret.style.display = 'block';
    secret.scrollIntoView({ behavior: 'smooth' });
    document.body.style.background = '#0a000a';
    document.querySelector('.hero h1').textContent = 'you found it.';
    document.querySelector('.hero-sub').textContent = 'the void acknowledges you.';
  }
}

// ── "void" typing secret ──
let typedBuffer = '';
document.addEventListener('keydown', e => {
  if (e.key.length === 1) {
    typedBuffer += e.key.toLowerCase();
    if (typedBuffer.length > 10) typedBuffer = typedBuffer.slice(-10);
    if (typedBuffer.includes('void')) {
      typedBuffer = '';
      const msg = document.createElement('div');
      msg.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#a855f7;color:#fff;padding:12px 24px;border-radius:8px;font-size:14px;z-index:999;animation:fadeInUp 0.3s ease';
      msg.textContent = 'you typed "void". the void heard you.';
      document.body.appendChild(msg);
      setTimeout(() => msg.remove(), 3000);
    }
  }
});

// ── Hidden Click Secret (click logo 5 times) ──
let logoClicks = 0;
document.querySelector('.logo').addEventListener('click', () => {
  logoClicks++;
  if (logoClicks === 5) {
    logoClicks = 0;
    const msg = document.createElement('div');
    msg.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#a855f7;color:#fff;padding:12px 24px;border-radius:8px;font-size:14px;z-index:999;animation:fadeInUp 0.3s ease';
    msg.textContent = 'secret unlocked: you clicked the logo 5 times. congrats.';
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
  }
});

// ── Console secret ──
console.log('%c you found the console. nice. ', 'background: #a855f7; color: #fff; font-size: 14px; padding: 4px 8px; border-radius: 4px;');
console.log('%c type unlock() for something cool ', 'color: #a855f7; font-size: 12px;');

window.unlock = function() {
  document.body.style.filter = 'invert(1) hue-rotate(180deg)';
  setTimeout(() => { document.body.style.filter = ''; }, 3000);
  console.log('you really did it. impressive.');
  return 'void unlocked';
};

// ── Hidden easter egg: hover over "luxzprojects" title ──
const title = document.querySelector('.hero h1');
if (title) {
  title.addEventListener('mouseenter', () => {
    title.style.letterSpacing = '8px';
  });
  title.addEventListener('mouseleave', () => {
    title.style.letterSpacing = '-2px';
  });
}
