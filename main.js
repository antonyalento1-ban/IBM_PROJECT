/* =============================================
   MAIN JAVASCRIPT - TravelWorld Website
   Author: TravelWorld Dev
   ============================================= */

// =============================================
// NAVBAR – Scroll Effect & Hamburger
// =============================================
const navbar    = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
const navItems  = document.querySelectorAll('.nav-links a');

// Scroll: add .scrolled class when page is scrolled down
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
}

// Close mobile menu when a nav link is clicked
navItems.forEach(link => {
  link.addEventListener('click', () => {
    hamburger && hamburger.classList.remove('open');
    navLinks && navLinks.classList.remove('open');
  });
});

// Mark active link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navItems.forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// =============================================
// HERO BACKGROUND – 3×3 Grid Tile Transition
// =============================================
const heroScenes = [
  // Each scene = array of 9 background CSS values (one per tile)
  // We use different offsets to create a "mosaic" feeling
  {
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // Switzerland
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    label: 'Switzerland'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80'),
    label: 'Maldives'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80'),
    label: 'Bali'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80'),
    label: 'India'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1548813395-e5ddada21b41?w=800&q=80'),
    label: 'Dubai'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80'),
    label: 'Paris'
  },
  {
    images: Array(9).fill('https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80'),
    label: 'Santorini'
  }
];

// Staggered tile transition order (serpentine pattern for visual interest)
const tileOrder = [0, 1, 2, 5, 4, 3, 6, 7, 8];
const TILE_STAGGER  = 120;  // ms between each tile
const SCENE_DURATION = 7000; // ms before switching scene

let currentScene = 0;
let heroInterval = null;

function initHeroGrid() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  const tiles = heroBg.querySelectorAll('.tile');
  if (!tiles.length) return;

  // Set initial background on each tile
  tiles.forEach((tile, i) => {
    const img = tile.querySelector('.tile-img');
    if (img) {
      img.style.backgroundImage = `url('${heroScenes[0].images[i]}')`;
      img.classList.add('current');
    }
  });

  // Update dots
  updateHeroDots(0);

  // Start auto-transition
  heroInterval = setInterval(() => {
    const nextScene = (currentScene + 1) % heroScenes.length;
    transitionScene(nextScene);
  }, SCENE_DURATION);
}

function transitionScene(nextIdx) {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  const tiles = heroBg.querySelectorAll('.tile');

  // For each tile (staggered), swap image
  tileOrder.forEach((tileIdx, order) => {
    const tile   = tiles[tileIdx];
    const curImg = tile.querySelector('.tile-img');

    setTimeout(() => {
      // Create a new layer on top with the next image
      const nextImg = document.createElement('div');
      nextImg.className = 'tile-img next';
      nextImg.style.backgroundImage = `url('${heroScenes[nextIdx].images[tileIdx]}')`;
      tile.appendChild(nextImg);

      // Force reflow then start transition
      void nextImg.offsetWidth;
      nextImg.classList.remove('next');
      nextImg.classList.add('entering');
      curImg.classList.add('leaving');

      // Cleanup after transition ends
      setTimeout(() => {
        curImg.remove();
        nextImg.classList.remove('entering');
        nextImg.classList.add('current');
      }, 1000);
    }, order * TILE_STAGGER);
  });

  currentScene = nextIdx;
  updateHeroDots(nextIdx);
}

function updateHeroDots(activeIdx) {
  const dots = document.querySelectorAll('.hero-dots .dot');
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === activeIdx);
  });
}

// Dot click navigation
document.querySelectorAll('.hero-dots .dot').forEach((dot, i) => {
  dot.addEventListener('click', () => {
    if (i === currentScene) return;
    clearInterval(heroInterval);
    transitionScene(i);
    heroInterval = setInterval(() => {
      transitionScene((currentScene + 1) % heroScenes.length);
    }, SCENE_DURATION);
  });
});

// Initialise on DOM ready
document.addEventListener('DOMContentLoaded', initHeroGrid);

// =============================================
// TESTIMONIAL SLIDER
// =============================================
function initTestimonialSlider() {
  const track     = document.querySelector('.testimonial-track');
  const prevBtn   = document.querySelector('.slider-btn.prev');
  const nextBtn   = document.querySelector('.slider-btn.next');
  const dots      = document.querySelectorAll('.slider-dots-t .dot');

  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  const total = cards.length;
  let autoSlide;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); resetAuto(); }));

  function startAuto() { autoSlide = setInterval(() => goTo(current + 1), 5000); }
  function resetAuto()  { clearInterval(autoSlide); startAuto(); }

  goTo(0);
  startAuto();
}

document.addEventListener('DOMContentLoaded', initTestimonialSlider);

// =============================================
// STATS COUNTER ANIMATION
// =============================================
function animateCounter(el, target, suffix = '') {
  let count = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    count += step;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = count.toLocaleString() + suffix;
  }, 25);
}

function initStats() {
  const statNumbers = document.querySelectorAll('.stat-item h3[data-target]');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initStats);

// =============================================
// SCROLL REVEAL ANIMATION
// =============================================
function initScrollReveal() {
  const revealEls = document.querySelectorAll(
    '.package-card, .feature-card, .dest-card, .dest-full-card, .team-card, .section-header'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease both';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', initScrollReveal);

// =============================================
// SEARCH FORM – min date validation
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  const checkinInput  = document.getElementById('checkin');
  const checkoutInput = document.getElementById('checkout');

  if (checkinInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    checkinInput.min  = today;
    checkoutInput.min = today;

    checkinInput.addEventListener('change', () => {
      checkoutInput.min = checkinInput.value;
      if (checkoutInput.value && checkoutInput.value < checkinInput.value) {
        checkoutInput.value = checkinInput.value;
      }
    });
  }
});

// =============================================
// WISHLIST HEART TOGGLE
// =============================================
document.addEventListener('click', e => {
  if (e.target.closest('.pkg-wishlist')) {
    const btn  = e.target.closest('.pkg-wishlist');
    const icon = btn.querySelector('i');
    const liked = icon.classList.contains('fas');
    icon.classList.toggle('fas',  !liked);
    icon.classList.toggle('far',   liked);
    btn.style.background = liked ? 'rgba(255,255,255,0.9)' : '#e74c3c';
    btn.style.color      = liked ? '#e74c3c' : '#fff';
  }
});

// =============================================
// TOAST NOTIFICATION
// =============================================
function showToast(msg, icon = 'fa-check-circle') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('i').className = `fas ${icon}`;
  toast.querySelector('span').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// Book Now button – show toast
document.addEventListener('click', e => {
  if (e.target.matches('.pkg-book') || e.target.closest('.pkg-book')) {
    showToast('Booking request sent! We will contact you soon.');
  }
});
