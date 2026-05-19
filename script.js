// ============================================
//  FOR JESSA ❤️  —  script.js
//  Start Date: March 15, 2026 at 3:00 PM
// ============================================

const START_DATE = new Date(2026, 2, 15, 15, 0, 0); // March 15, 2026 @ 3:00 PM

// ─── COUNTER ──────────────────────────────────
function updateCounter() {
    const daysEl  = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl  = document.getElementById('mins');
    const secsEl  = document.getElementById('secs');
    if (!daysEl) return;

    const diff = new Date() - START_DATE;
    if (diff < 0) {
        daysEl.textContent = hoursEl.textContent = minsEl.textContent = secsEl.textContent = '00';
        return;
    }
    daysEl.textContent  = String(Math.floor(diff / 86400000)).padStart(2, '0');
    hoursEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    minsEl.textContent  = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    secsEl.textContent  = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
}

// ─── MUSIC ────────────────────────────────────
let isPlaying = false;

function setMusicUI(playing) {
    const heart = document.getElementById('music-heart');
    const text  = document.getElementById('music-text');
    if (!heart || !text) return;
    if (playing) {
        heart.classList.add('playing');
        text.textContent = '♪ Now Playing';
    } else {
        heart.classList.remove('playing');
        text.textContent = 'Play Music';
    }
}

function toggleMusic() {
    const audio = document.getElementById('romantic-audio');
    if (!audio) return;

    if (!isPlaying) {
        audio.play().catch(() => {});
        isPlaying = true;
        localStorage.setItem('musicPlaying', 'true');
    } else {
        audio.pause();
        isPlaying = false;
        localStorage.setItem('musicPlaying', 'false');
        localStorage.setItem('musicTime', '0');
    }
    setMusicUI(isPlaying);
}

function restoreMusic() {
    const audio = document.getElementById('romantic-audio');
    if (!audio) return;

    // Save time before leaving the page
    window.addEventListener('beforeunload', () => {
        if (isPlaying && audio) {
            localStorage.setItem('musicTime', String(audio.currentTime));
        }
    });

    // Continuously save playback time
    setInterval(() => {
        if (isPlaying && audio && !audio.paused) {
            localStorage.setItem('musicTime', String(audio.currentTime));
        }
    }, 500);

    // Restore if music was playing before navigation
    if (localStorage.getItem('musicPlaying') !== 'true') return;

    const savedTime = parseFloat(localStorage.getItem('musicTime') || '0');

    // Show playing UI immediately (optimistic)
    isPlaying = true;
    setMusicUI(true);

    // Attempt playback — try immediately, then on canplay as fallback
    const attemptPlay = () => {
        if (savedTime > 0) {
            try { audio.currentTime = savedTime; } catch (e) {}
        }
        audio.play().catch(() => {
            // Autoplay blocked — keep UI showing "playing" so the
            // next user interaction (first click anywhere) will resume it
            document.addEventListener('click', function resumeOnGesture(e) {
                // Don't resume if user just clicked the stop button
                if (e.target.closest('#music-btn')) {
                    document.removeEventListener('click', resumeOnGesture);
                    return;
                }
                if (isPlaying) {
                    audio.play().catch(() => {});
                }
                document.removeEventListener('click', resumeOnGesture);
            });
        });
    };

    if (audio.readyState >= 2) {
        attemptPlay();
    } else {
        // Try after a short delay AND on canplay — whichever comes first
        let played = false;
        const playOnce = () => { if (!played) { played = true; attemptPlay(); } };
        audio.addEventListener('canplay', playOnce, { once: true });
        setTimeout(playOnce, 800); // fallback if canplay is slow
    }
}

// ─── THEME ────────────────────────────────────
function toggleTheme() {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    updateThemeIcon();
}

function restoreTheme() {
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
    }
    updateThemeIcon();
}

function updateThemeIcon() {
    const isLight = document.body.classList.contains('light-mode');
    const moonEl = document.getElementById('toggle-moon');
    const sunEl  = document.getElementById('toggle-sun');
    if (moonEl) moonEl.style.opacity = isLight ? '0.35' : '1';
    if (sunEl)  sunEl.style.opacity  = isLight ? '1' : '0.35';
}

// ─── REVEAL NOTE ──────────────────────────────
function revealNote() {
    const note = document.getElementById('secret-note');
    const btn  = document.getElementById('open-letter-btn');
    if (!note) return;
    const isShowing = note.classList.toggle('show');
    if (btn) btn.textContent = isShowing ? '💌 Close Letter' : 'Open My Letter 💌';
}

// ─── PETALS ───────────────────────────────────
function createPetals() {
    const container = document.getElementById('petals-container');
    if (!container) return;
    for (let i = 0; i < 35; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        const size = Math.random() * 18 + 8;
        petal.style.cssText = `
            width:${size}px; height:${size}px;
            left:${Math.random() * 105 - 5}vw;
            animation-duration:${Math.random() * 6 + 7}s;
            animation-delay:${Math.random() * 12}s;
        `;
        container.appendChild(petal);
    }
}

// ─── FLOATING HEARTS ──────────────────────────
function createFloatingHearts() {
    const container = document.getElementById('hearts-bg');
    if (!container) return;
    const chars = ['❤️', '🌹', '💕', '💖', '✨', '🌸'];
    for (let i = 0; i < 20; i++) {
        const h = document.createElement('span');
        h.classList.add('floating-heart');
        h.textContent = chars[Math.floor(Math.random() * chars.length)];
        h.style.cssText = `
            left:${Math.random() * 100}vw;
            font-size:${Math.random() * 1.2 + 0.6}rem;
            animation-duration:${Math.random() * 8 + 10}s;
            animation-delay:${Math.random() * 15}s;
        `;
        container.appendChild(h);
    }
}

// ─── INIT ─────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
    restoreTheme(); // Apply theme before paint
    createPetals();
    createFloatingHearts();
    updateCounter();
    setInterval(updateCounter, 1000);
    restoreMusic();
});