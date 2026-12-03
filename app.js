/**
 * Arjun & Sia — Royal Jaipur Wedding Invitation
 * Modular client-ready configuration & interactive behaviors.
 */

const WEDDING_CONFIG = {
  couple: {
    groomFirst: 'Arjun',
    groomFull: 'Arjun Singh',
    brideFirst: 'Sia',
    brideFull: 'Sia Sharma',
    monogram: 'AS',
  },
  date: {
    isoStart: '2027-02-20T17:30:00+05:30',
    displayRange: '18 – 20 Feb 2027',
    month: 'February',
    day: '20',
    year: '2027',
    rsvpDeadline: 'January 15, 2027',
  },
  venue: {
    name: 'Mandawa Haveli, Jaipur',
    shortCity: 'Jaipur, India',
    region: 'Jaipur, Rajasthan',
    address: 'Sansar Chandra Road, Mandawa Haveli, Jaipur, Rajasthan 302001',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mandawa+Haveli+Jaipur+Rajasthan',
    airportInfo: 'Chauffeur shuttles available from Jaipur International Airport (JAI) — 25 mins.',
    conciergePhone: '+91 98290 00108',
    whatsappNumber: '919829000108',
  },
  events: [
    {
      id: 'mehendi',
      dayGroup: 'day1',
      title: 'Mehendi & High Tea',
      dateLabel: 'Feb 18, 2027 • 4:00 PM',
      icsStart: '20270218T103000Z',
      icsEnd: '20270218T143000Z',
      venue: 'Vatika Lawns',
      dressCode: 'Pastels & Marigold',
      description: 'An intimate sunlit afternoon of henna artistry, folk melodies, and artisanal chai.',
      icon: 'sparkles',
    },
    {
      id: 'sangeet',
      dayGroup: 'day2',
      title: 'Sangeet & Cocktail Gala',
      dateLabel: 'Feb 19, 2027 • 7:30 PM',
      icsStart: '20270219T140000Z',
      icsEnd: '20270219T183000Z',
      venue: 'Darbar Ballroom',
      dressCode: 'Midnight Velvet & Gold',
      description: 'Choreographed performances, twilight cocktails, and dancing under chandeliers.',
      icon: 'music',
    },
    {
      id: 'haldi',
      dayGroup: 'day3',
      title: 'Haldi & Phoolon Ki Holi',
      dateLabel: 'Feb 20, 2027 • 9:30 AM',
      icsStart: '20270220T040000Z',
      icsEnd: '20270220T063000Z',
      venue: 'Champa Courtyard',
      dressCode: 'Sunshine Yellow & Ivory',
      description: 'Turmeric blessings, rose-petal showers, and joyful morning celebrations.',
      icon: 'sun',
    },
    {
      id: 'wedding',
      dayGroup: 'day3',
      title: 'Baraat & Royal Pheras',
      dateLabel: 'Feb 20, 2027 • 5:30 PM',
      icsStart: '20270220T120000Z',
      icsEnd: '20270220T150000Z',
      venue: 'Royal Palace Mandap',
      dressCode: 'Regal Heritage',
      description: 'Join us beneath carved sandstone arches as we exchange our sacred vows.',
      icon: 'heart',
    },
    {
      id: 'reception',
      dayGroup: 'day3',
      title: 'Grand Reception Dinner',
      dateLabel: 'Feb 20, 2027 • 8:30 PM',
      icsStart: '20270220T150000Z',
      icsEnd: '20270220T183000Z',
      venue: 'Sheesh Mahal Terrace',
      dressCode: 'Evening Couture',
      description: 'A candlelit royal feast, champagne toasts, and acoustic jazz beneath the stars.',
      icon: 'wine',
    },
  ],
  gallery: [
    {
      src: './assets/memory-mehendi.jpg',
      caption: 'Sunlit Laughter',
      sub: 'Garden Afternoon • Ahmedabad',
      rotate: -3,
    },
    {
      src: './assets/memory-udaipur.jpg',
      caption: 'Lake Pichola Dusk',
      sub: 'The Proposal Trip • Udaipur',
      rotate: 2.5,
    },
    {
      src: './assets/memory-sangeet.jpg',
      caption: 'Rhythm & Marigolds',
      sub: 'First Dance Rehearsal',
      rotate: -2.5,
    },
    {
      src: './assets/couple-hero-1.jpg',
      caption: 'Golden Hour Vows',
      sub: 'Heritage Courtyard • Jaipur',
      rotate: 3,
    },
    {
      src: './assets/couple-hero-2.jpg',
      caption: 'Forever Begins',
      sub: 'Under Sandstone Arches',
      rotate: -1.5,
    },
  ],
};

const STORAGE_RSVP_KEY = 'arjun_sia_rsvp_v2';
const STORAGE_WISHES_KEY = 'arjun_sia_wishes_v2';

const DEFAULT_WISHES = [
  {
    name: 'Kabir & Ananya Mehta',
    relation: 'College Friends',
    message: 'Cannot wait to celebrate your love in Jaipur! Saving our best dance moves for the Sangeet.',
    time: '2 days ago',
  },
  {
    name: 'Rohan Malhotra',
    relation: 'IIM Batchmate',
    message: 'From late-night campus coffees to a royal palace wedding — wishing you both a lifetime of joy!',
    time: '5 days ago',
  },
  {
    name: 'Neha & Aarav Kapoor',
    relation: 'Family',
    message: 'Counting down the days to see you both take the pheras at Mandawa Haveli. Lots of love!',
    time: '1 week ago',
  },
];

/* ==========================================================================
   Ambient Wedding Serenade Synthesizer (Zero External MP3 Dependencies)
   ========================================================================== */
class RoyalAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timerId = null;
    this.step = 0;
    // Gentle Raag Yaman / Pentatonic warm harp arpeggio frequencies (Hz)
    this.notes = [293.66, 369.99, 440.0, 554.37, 587.33, 440.0, 369.99, 329.63];
    this.bassNotes = [146.83, 146.83, 164.81, 196.0];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  playPluck(freq, duration = 2.2, volume = 0.08) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(380, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  start() {
    if (this.isPlaying) return true;
    if (!this.initContext()) return false;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.6);

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const note = this.notes[this.step % this.notes.length];
      this.playPluck(note, 2.4, 0.09);
      if (this.step % 4 === 0) {
        const bass = this.bassNotes[Math.floor(this.step / 4) % this.bassNotes.length];
        this.playPluck(bass, 3.8, 0.06);
      }
      this.step += 1;
    };

    tick();
    this.timerId = window.setInterval(tick, 720);
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }
}

const audioEngine = new RoyalAudioEngine();

/* ==========================================================================
   Toast Helper
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 3000);
}

/* ==========================================================================
   ICS Calendar File Generator
   ========================================================================== */
function downloadCalendarEvent({ title, description, location, startUtc, endUtc, filename }) {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Arjun & Sia Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${filename}-${Date.now()}@arjunandsia.wedding`,
    `DTSTAMP:20261203T050000Z`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`Saved "${title}" to your calendar`);
}

/* ==========================================================================
   Initialize Everything on DOM Ready
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initGoldParticles();
  initScrollRevealAndProgress();
  initEntranceCurtain();
  initAudioSync();
  initWaxRevealCards();
  initHeroPhotoStack();
  initGalleryAndLights();
  initEventsItinerary();
  initCountdown();
  initVenueActions();
  initWishesWall();
  initRsvpSystem();
});

/* --------------------------------------------------------------------------
   1. Ambient Golden Particles
   -------------------------------------------------------------------------- */
function initGoldParticles() {
  const container = document.getElementById('gold-particles');
  if (!container) return;
  const count = 18;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'gold-particle';
    const size = 2 + Math.random() * 3.5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.setProperty('--dur', `${14 + Math.random() * 16}s`);
    dot.style.setProperty('--delay', `${-Math.random() * 18}s`);
    container.appendChild(dot);
  }
}

/* --------------------------------------------------------------------------
   2. Scroll Progress Bar, Floating Nav & Intersection Reveals
   -------------------------------------------------------------------------- */
function initScrollRevealAndProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('[data-nav-target]');
  const sections = ['intro', 'story', 'gallery', 'events', 'destination', 'rsvp']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    let currentId = 'intro';
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.42) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const active = link.dataset.navTarget === currentId;
      link.classList.toggle('bg-[#cba35c]', active);
      link.classList.toggle('text-[#090807]', active);
      link.classList.toggle('font-semibold', active);
      link.classList.toggle('text-[#f8f4ec]/70', !active);
    });
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
}

/* --------------------------------------------------------------------------
   3. Royal Entrance Curtain
   -------------------------------------------------------------------------- */
function initEntranceCurtain() {
  const curtain = document.getElementById('entrance-curtain');
  const openBtn = document.getElementById('curtain-open-btn');
  const quietBtn = document.getElementById('curtain-quiet-btn');
  if (!curtain) return;

  const openDoors = (withAudio) => {
    curtain.classList.add('is-open');
    document.body.classList.remove('overflow-hidden');
    if (withAudio) {
      audioEngine.start();
      syncAudioUi();
    }
  };

  if (openBtn) {
    openBtn.addEventListener('click', () => openDoors(true));
  }
  if (quietBtn) {
    quietBtn.addEventListener('click', () => openDoors(false));
  }
}

/* --------------------------------------------------------------------------
   4. Vinyl Player & Floating Audio Pill Sync
   -------------------------------------------------------------------------- */
function syncAudioUi() {
  const playing = audioEngine.isPlaying;
  const vinylPlayer = document.getElementById('vinyl-player');
  const vinylStatusText = document.getElementById('vinyl-status-text');
  const vinylLed = document.getElementById('vinyl-led');
  const floatingAudioBtn = document.getElementById('floating-audio-btn');
  const floatingAudioLabel = document.getElementById('floating-audio-label');

  if (vinylPlayer) vinylPlayer.classList.toggle('is-playing', playing);
  if (vinylStatusText) {
    vinylStatusText.textContent = playing ? 'Now Playing • Royal Serenade' : 'Tap Disc to Play';
  }
  if (vinylLed) {
    vinylLed.classList.toggle('bg-emerald-400', playing);
    vinylLed.classList.toggle('shadow-[0_0_12px_rgba(52,211,153,0.8)]', playing);
    vinylLed.classList.toggle('bg-rose-500', !playing);
  }
  if (floatingAudioBtn) {
    floatingAudioBtn.classList.toggle('is-playing-audio', playing);
    floatingAudioBtn.setAttribute('aria-pressed', String(playing));
  }
  if (floatingAudioLabel) {
    floatingAudioLabel.textContent = playing ? 'Serenade On' : 'Music Off';
  }
}

function initAudioSync() {
  const triggers = [
    document.getElementById('vinyl-disc-btn'),
    document.getElementById('vinyl-toggle-btn'),
    document.getElementById('floating-audio-btn'),
  ].filter(Boolean);

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      audioEngine.toggle();
      syncAudioUi();
    });
  });

  syncAudioUi();
}

/* --------------------------------------------------------------------------
   5. Inline Wax-Seal Reveal Cards (Hero & Save the Date)
   -------------------------------------------------------------------------- */
function initWaxRevealCards() {
  const cards = document.querySelectorAll('.wax-doors-card');
  cards.forEach((card) => {
    const reveal = () => {
      if (!card.classList.contains('is-revealed')) {
        card.classList.add('is-revealed');
        card.setAttribute('aria-expanded', 'true');
      }
    };
    card.addEventListener('click', reveal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        reveal();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   6. Interactive Draggable & Clickable Photo Card Stack
   -------------------------------------------------------------------------- */
function initHeroPhotoStack() {
  const stackContainer = document.getElementById('hero-photo-stack');
  const prevBtn = document.getElementById('stack-prev-btn');
  const nextBtn = document.getElementById('stack-next-btn');
  const dotsContainer = document.getElementById('stack-dots');
  const captionEl = document.getElementById('stack-caption');
  if (!stackContainer) return;

  const cardsData = [
    { src: './assets/couple-hero-1.jpg', label: 'Golden Hour • Jaipur Palace' },
    { src: './assets/couple-hero-2.jpg', label: 'Twilight Arches • Mandawa' },
    { src: './assets/couple-hero-3.jpg', label: 'Henna & Royal Velvet' },
  ];

  let activeIndex = 0;
  const cardEls = [];

  cardsData.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className =
      'photo-stack-card rounded-[24px] overflow-hidden border border-[#cba35c]/45 bg-[#161310] shadow-[0_28px_60px_-15px_rgba(0,0,0,0.92)] cursor-grab active:cursor-grabbing select-none';
    card.innerHTML = `
      <img src="${item.src}" alt="${item.label}" class="w-full h-full object-cover pointer-events-none" loading="${idx === 0 ? 'eager' : 'lazy'}">
      <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none"></div>
      <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#f8f4ec]/90 pointer-events-none">
        <span>${item.label}</span>
        <span class="text-[#cba35c]">0${idx + 1} / 0${cardsData.length}</span>
      </div>
    `;
    stackContainer.appendChild(card);
    cardEls.push(card);
  });

  if (dotsContainer) {
    cardsData.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show photo ${idx + 1}`);
      dot.className = 'h-1.5 rounded-full transition-all duration-300 bg-[#cba35c]/30 w-2';
      dot.addEventListener('click', () => {
        activeIndex = idx;
        renderStack();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function renderStack() {
    const total = cardEls.length;
    cardEls.forEach((card, idx) => {
      const offset = (idx - activeIndex + total) % total;
      if (offset === 0) {
        card.style.zIndex = 30;
        card.style.opacity = '1';
        card.style.transform = 'translateY(0px) scale(1) rotate(0deg)';
        card.style.filter = 'brightness(1)';
        card.style.pointerEvents = 'auto';
      } else if (offset === 1) {
        card.style.zIndex = 20;
        card.style.opacity = '0.92';
        card.style.transform = 'translateY(16px) translateX(10px) scale(0.93) rotate(4deg)';
        card.style.filter = 'brightness(0.75)';
        card.style.pointerEvents = 'none';
      } else {
        card.style.zIndex = 10;
        card.style.opacity = '0.82';
        card.style.transform = 'translateY(28px) translateX(-10px) scale(0.87) rotate(-4.5deg)';
        card.style.filter = 'brightness(0.55)';
        card.style.pointerEvents = 'none';
      }
    });

    if (dotsContainer) {
      [...dotsContainer.children].forEach((dot, idx) => {
        const isCurrent = idx === activeIndex;
        dot.classList.toggle('w-6', isCurrent);
        dot.classList.toggle('bg-[#cba35c]', isCurrent);
        dot.classList.toggle('w-2', !isCurrent);
        dot.classList.toggle('bg-[#cba35c]/30', !isCurrent);
      });
    }
    if (captionEl) {
      captionEl.textContent = cardsData[activeIndex].label;
    }
  }

  const goNext = () => {
    activeIndex = (activeIndex + 1) % cardEls.length;
    renderStack();
  };
  const goPrev = () => {
    activeIndex = (activeIndex - 1 + cardEls.length) % cardEls.length;
    renderStack();
  };

  if (nextBtn) nextBtn.addEventListener('click', goNext);
  if (prevBtn) prevBtn.addEventListener('click', goPrev);

  // Drag / Swipe pointer support on top card
  let startX = 0;
  let deltaX = 0;
  let dragging = false;

  stackContainer.addEventListener('pointerdown', (e) => {
    const topCard = cardEls[activeIndex];
    if (!topCard) return;
    dragging = true;
    startX = e.clientX;
    deltaX = 0;
    topCard.classList.add('is-dragging');
    stackContainer.setPointerCapture(e.pointerId);
  });

  stackContainer.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    deltaX = e.clientX - startX;
    const topCard = cardEls[activeIndex];
    if (topCard) {
      topCard.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.04}deg)`;
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const topCard = cardEls[activeIndex];
    if (topCard) topCard.classList.remove('is-dragging');
    if (deltaX < -55) {
      goNext();
    } else if (deltaX > 55) {
      goPrev();
    } else if (Math.abs(deltaX) < 8) {
      goNext();
    } else {
      renderStack();
    }
  };

  stackContainer.addEventListener('pointerup', endDrag);
  stackContainer.addEventListener('pointercancel', endDrag);

  renderStack();
}

/* --------------------------------------------------------------------------
   7. Gallery Fairy Lights, Pull Cord & Polaroid Lightbox
   -------------------------------------------------------------------------- */
function initGalleryAndLights() {
  const gallerySection = document.getElementById('gallery');
  const bulbsRow = document.getElementById('fairy-bulbs-row');
  const pullCordBtn = document.getElementById('pull-cord-btn');
  const pullCordHint = document.getElementById('pull-cord-hint');
  const polaroidRow = document.getElementById('polaroid-gallery-row');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxSub = document.getElementById('lightbox-sub');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (!gallerySection || !bulbsRow || !polaroidRow) return;

  const palette = [
    { dim: '#4a1a1a', lit: '#ff7b6b', glow: '0 0 18px 5px rgba(255,123,107,0.65)' },
    { dim: '#4a3b1a', lit: '#ffd875', glow: '0 0 20px 6px rgba(255,216,117,0.75)' },
    { dim: '#1f4429', lit: '#8be0a4', glow: '0 0 18px 5px rgba(139,224,164,0.6)' },
    { dim: '#1c3347', lit: '#8cc9ff', glow: '0 0 18px 5px rgba(140,201,255,0.6)' },
    { dim: '#3b1e48', lit: '#e4a3ff', glow: '0 0 18px 5px rgba(228,163,255,0.6)' },
  ];

  const bulbEls = [];
  const bulbCount = 18;
  for (let i = 0; i < bulbCount; i += 1) {
    const color = palette[i % palette.length];
    const wrap = document.createElement('div');
    wrap.className = 'flex flex-col items-center';
    wrap.style.marginTop = i % 2 === 0 ? '6px' : '18px';
    wrap.innerHTML = `
      <div class="w-2 h-2.5 bg-[#1e1b18] rounded-sm z-10"></div>
      <div class="fairy-bulb w-3.5 h-4.5 md:w-4 md:h-5 rounded-[50%_50%_40%_40%] -mt-0.5 relative" style="background-color:${color.dim};">
        <span class="absolute top-1 right-1 w-1 h-1 bg-white/40 rounded-full"></span>
      </div>
    `;
    bulbsRow.appendChild(wrap);
    bulbEls.push({ el: wrap.querySelector('.fairy-bulb'), color });
  }

  let lightsOn = false;
  const setLights = (on) => {
    lightsOn = on;
    gallerySection.classList.toggle('lights-on', on);
    bulbEls.forEach(({ el, color }) => {
      el.style.backgroundColor = on ? color.lit : color.dim;
      el.style.boxShadow = on ? color.glow : 'none';
    });
    if (pullCordHint) {
      pullCordHint.textContent = on ? 'Lights On • Pull to Dim' : 'Pull Cord to Light Up';
    }
    if (pullCordBtn) {
      pullCordBtn.setAttribute('aria-pressed', String(on));
    }
  };

  if (pullCordBtn) {
    pullCordBtn.addEventListener('click', () => {
      pullCordBtn.classList.add('is-pulled');
      window.setTimeout(() => pullCordBtn.classList.remove('is-pulled'), 260);
      setLights(!lightsOn);
    });
  }

  // Render 5 Polaroid Cards
  let currentModalIdx = 0;
  const openModal = (idx) => {
    currentModalIdx = idx;
    const item = WEDDING_CONFIG.gallery[idx];
    if (!lightbox || !item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxTitle.textContent = item.caption;
    lightboxSub.textContent = item.sub;
    lightbox.classList.add('is-open');
    document.body.classList.add('overflow-hidden');
  };

  const closeModal = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.classList.remove('overflow-hidden');
  };

  WEDDING_CONFIG.gallery.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className =
      'polaroid-card text-left bg-[#f7f3ea] p-3 pb-7 shadow-2xl border border-white/60 w-60 md:w-64 flex-shrink-0 relative z-10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#cba35c]';
    card.style.transform = `rotate(${item.rotate}deg)`;
    card.innerHTML = `
      <span class="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-white/35 rotate-1 backdrop-blur-sm border border-white/25 shadow-sm"></span>
      <div class="relative aspect-square overflow-hidden bg-stone-900 mb-3.5 shadow-inner">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700">
      </div>
      <p class="font-royal italic text-center text-2xl text-stone-800 leading-tight">${item.caption}</p>
      <p class="text-[10px] uppercase tracking-[0.2em] text-center text-stone-500 mt-1">${item.sub}</p>
    `;
    card.addEventListener('click', () => {
      if (!lightsOn) setLights(true);
      openModal(idx);
    });
    polaroidRow.appendChild(card);
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeModal);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeModal();
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      openModal((currentModalIdx - 1 + WEDDING_CONFIG.gallery.length) % WEDDING_CONFIG.gallery.length);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      openModal((currentModalIdx + 1) % WEDDING_CONFIG.gallery.length);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') lightboxPrev?.click();
    if (e.key === 'ArrowRight') lightboxNext?.click();
  });

  // Auto-turn on lights gently when user scrolls deep into gallery if they haven't toggled yet?
  // Keep pull-cord as the signature magic moment, starts dim and lights up on click!
  setLights(false);
}

/* --------------------------------------------------------------------------
   8. Multi-Day Wedding Itinerary + Add to Calendar
   -------------------------------------------------------------------------- */
function getEventIconSvg(type) {
  const icons = {
    sparkles:
      '<svg class="w-5 h-5 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>',
    music:
      '<svg class="w-5 h-5 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z"/></svg>',
    sun:
      '<svg class="w-5 h-5 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    heart:
      '<svg class="w-5 h-5 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"/></svg>',
    wine:
      '<svg class="w-5 h-5 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M8 22h8m-4-7v7m-5-17h10l-1 6a4 4 0 0 1-8 0L7 5Z"/></svg>',
  };
  return icons[type] || icons.sparkles;
}

function initEventsItinerary() {
  const grid = document.getElementById('events-grid');
  const tabs = document.querySelectorAll('[data-event-filter]');
  if (!grid) return;

  const renderEvents = (filter = 'all') => {
    const filtered =
      filter === 'all'
        ? WEDDING_CONFIG.events
        : WEDDING_CONFIG.events.filter((ev) => ev.dayGroup === filter);

    grid.innerHTML = '';
    filtered.forEach((ev) => {
      const card = document.createElement('article');
      card.className =
        'group rounded-3xl bg-white/[0.035] hover:bg-white/[0.06] border border-white/10 hover:border-[#cba35c]/45 backdrop-blur-xl p-7 md:p-8 flex flex-col justify-between transition-all duration-500 shadow-xl';
      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between gap-4 mb-6">
            <div class="w-12 h-12 rounded-full bg-[#cba35c]/10 border border-[#cba35c]/30 flex items-center justify-center">
              ${getEventIconSvg(ev.icon)}
            </div>
            <span class="text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-[#cba35c]/10 border border-[#cba35c]/25 text-[#e5c483]">
              ${ev.dressCode}
            </span>
          </div>
          <h3 class="font-royal text-3xl italic text-[#f8f4ec] mb-2">${ev.title}</h3>
          <p class="text-[#cba35c] text-xs tracking-[0.22em] uppercase font-medium mb-4">${ev.dateLabel}</p>
          <p class="text-[#f8f4ec]/65 leading-relaxed font-light text-sm md:text-base">${ev.description}</p>
        </div>
        <div class="flex items-center justify-between gap-3 pt-5 mt-6 border-t border-white/10">
          <div class="flex items-center gap-2 text-[#f8f4ec]/60 text-xs tracking-wide">
            <svg class="w-4 h-4 text-[#cba35c]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>
            <span>${ev.venue}</span>
          </div>
          <button type="button" data-ics-id="${ev.id}" class="text-[10px] uppercase tracking-[0.2em] text-[#cba35c] hover:text-[#f8f4ec] border border-[#cba35c]/30 hover:border-[#cba35c] rounded-full px-3.5 py-1.5 transition-colors cursor-pointer">
            + Calendar
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('[data-ics-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = WEDDING_CONFIG.events.find((item) => item.id === btn.dataset.icsId);
        if (!ev) return;
        downloadCalendarEvent({
          title: `Arjun & Sia — ${ev.title}`,
          description: `${ev.description} Dress Code: ${ev.dressCode}.`,
          location: `${ev.venue}, ${WEDDING_CONFIG.venue.address}`,
          startUtc: ev.icsStart,
          endUtc: ev.icsEnd,
          filename: `arjun-sia-${ev.id}`,
        });
      });
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      renderEvents(tab.dataset.eventFilter);
    });
  });

  renderEvents('all');
}

/* --------------------------------------------------------------------------
   9. Live Countdown Timer + Hero/Date Calendar Button
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  const saveMainCalBtns = document.querySelectorAll('[data-save-main-calendar]');

  const targetMs = new Date(WEDDING_CONFIG.date.isoStart).getTime();

  const update = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
  };

  update();
  window.setInterval(update, 1000);

  saveMainCalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      downloadCalendarEvent({
        title: 'Arjun & Sia — Royal Wedding Ceremony',
        description: 'Wedding celebration of Arjun Singh & Sia Sharma at Mandawa Haveli, Jaipur.',
        location: WEDDING_CONFIG.venue.address,
        startUtc: '20270220T120000Z',
        endUtc: '20270220T183000Z',
        filename: 'arjun-sia-wedding',
      });
    });
  });
}

/* --------------------------------------------------------------------------
   10. Venue Copy Address & Real Maps Link
   -------------------------------------------------------------------------- */
function initVenueActions() {
  const copyBtn = document.getElementById('copy-address-btn');
  const mapsLink = document.getElementById('venue-maps-link');
  if (mapsLink) {
    mapsLink.href = WEDDING_CONFIG.venue.mapsUrl;
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(WEDDING_CONFIG.venue.address);
        showToast('Venue address copied to clipboard');
      } catch {
        showToast(WEDDING_CONFIG.venue.address);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   11. Wishes & Blessings Wall
   -------------------------------------------------------------------------- */
function loadWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || '[]');
    if (Array.isArray(saved) && saved.length > 0) {
      return [...saved, ...DEFAULT_WISHES];
    }
  } catch {
    // Ignore storage issues
  }
  return DEFAULT_WISHES;
}

function saveCustomWish(wish) {
  try {
    const current = JSON.parse(localStorage.getItem(STORAGE_WISHES_KEY) || '[]');
    const next = [wish, ...(Array.isArray(current) ? current : [])].slice(0, 12);
    localStorage.setItem(STORAGE_WISHES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage issues
  }
}

function renderWishesWall() {
  const container = document.getElementById('wishes-wall-grid');
  if (!container) return;
  const wishes = loadWishes().slice(0, 6);
  container.innerHTML = '';

  wishes.forEach((w) => {
    const card = document.createElement('div');
    card.className =
      'rounded-2xl bg-white/[0.03] border border-white/10 p-6 text-left flex flex-col justify-between gap-4 hover:border-[#cba35c]/35 transition-colors';
    card.innerHTML = `
      <p class="font-royal italic text-xl text-[#f8f4ec]/90 leading-relaxed">“${escapeHtml(w.message)}”</p>
      <div class="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
        <span class="font-semibold text-[#cba35c] tracking-wide">${escapeHtml(w.name)}</span>
        <span class="text-[#f8f4ec]/40 uppercase tracking-widest text-[10px]">${escapeHtml(w.relation || w.time || 'Blessing')}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

function initWishesWall() {
  renderWishesWall();
  const quickForm = document.getElementById('quick-wish-form');
  if (!quickForm) return;

  quickForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('quick-wish-name');
    const msgInput = document.getElementById('quick-wish-message');
    const name = nameInput?.value.trim();
    const message = msgInput?.value.trim();
    if (!name || !message) return;

    saveCustomWish({ name, relation: 'Just now', message });
    renderWishesWall();
    quickForm.reset();
    showToast('Your blessing has been added to the wall');
  });
}

/* --------------------------------------------------------------------------
   12. Interactive RSVP & Digital VIP Guest Pass
   -------------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function initRsvpSystem() {
  const form = document.getElementById('rsvp-form');
  const passView = document.getElementById('rsvp-pass-view');
  const editBtn = document.getElementById('edit-rsvp-btn');
  const whatsappBtn = document.getElementById('whatsapp-rsvp-btn');
  if (!form || !passView) return;

  const showPass = (data) => {
    form.classList.add('hidden');
    passView.classList.remove('hidden');

    document.getElementById('pass-guest-name').textContent = data.name;
    document.getElementById('pass-code').textContent = data.passCode;
    document.getElementById('pass-guests-count').textContent =
      data.attending === 'yes' ? `${data.guests} Guest${Number(data.guests) > 1 ? 's' : ''}` : 'With Warm Wishes';
    document.getElementById('pass-status-badge').textContent =
      data.attending === 'yes' ? 'Confirmed • VIP Guest Pass' : 'Regrets Sent';
    document.getElementById('pass-events-list').textContent =
      data.attending === 'yes'
        ? data.events.length > 0
          ? data.events.join(' • ')
          : 'All Wedding Events'
        : 'Sending blessings from afar';
    document.getElementById('pass-dietary').textContent = data.dietary || 'Royal Vegetarian';

    if (whatsappBtn) {
      const text =
        data.attending === 'yes'
          ? `Namaste! This is ${data.name}. Confirming RSVP for ${data.guests} guest(s) for Arjun & Sia's wedding (${data.events.join(', ') || 'All Events'}). Dietary: ${data.dietary}. Pass ID: ${data.passCode}`
          : `Namaste! This is ${data.name}. Sadly I won't be able to attend Arjun & Sia's wedding in person, sending all my blessings!`;
      whatsappBtn.href = `https://wa.me/${WEDDING_CONFIG.venue.whatsappNumber}?text=${encodeURIComponent(text)}`;
    }
  };

  const showForm = () => {
    passView.classList.add('hidden');
    form.classList.remove('hidden');
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_RSVP_KEY) || 'null');
    if (saved && saved.name) {
      showPass(saved);
    }
  } catch {
    // Ignore storage issues
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rsvp-name')?.value.trim();
    if (!name) return;

    const guests = document.getElementById('rsvp-guests')?.value || '2';
    const attending = document.getElementById('rsvp-attending')?.value || 'yes';
    const dietary = document.getElementById('rsvp-dietary')?.value || 'Royal Vegetarian';
    const song = document.getElementById('rsvp-song')?.value.trim() || '';
    const note = document.getElementById('rsvp-note')?.value.trim() || '';

    const checkedEvents = [...form.querySelectorAll('input[name="rsvp-events"]:checked')].map(
      (el) => el.value
    );

    const codeNum = String(Math.floor(1000 + Math.random() * 9000));
    const payload = {
      name,
      guests,
      attending,
      dietary,
      song,
      note,
      events: checkedEvents,
      passCode: `AS-2027-${codeNum}`,
    };

    try {
      localStorage.setItem(STORAGE_RSVP_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage issues
    }

    if (note) {
      saveCustomWish({ name, relation: 'RSVP Blessing', message: note });
      renderWishesWall();
    }

    showPass(payload);
    showToast('RSVP recorded! Your digital guest pass is ready.');
  });

  if (editBtn) {
    editBtn.addEventListener('click', showForm);
  }
}
