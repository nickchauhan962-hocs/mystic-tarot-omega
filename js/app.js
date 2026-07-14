document.addEventListener('DOMContentLoaded', () => {
  // Initialize celestial starry background
  initStarField();

  // Navigation Smooth Scroll and Glow active link
  initNavigation();

  // Daily Card Widget
  initDailyCard();

  // 3-Card Spread Reading
  initThreeCardReading();

  // Zodiac/Birth Card Calculator
  initZodiacCalculator();

  // Reviews/Testimonials Carousel
  initReviewsCarousel();

  // Booking Form Submission
  initBookingForm();

  // FAQ Accordion
  initFaqAccordion();

  // Client Portal Modal
  initPortalModal();
});

/* ==========================================================================
   1. Starry Canvas Background
   ========================================================================== */
function initStarField() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let stars = [];
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  // Handle Resize
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createStars();
  });

  class Star {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 1.5;
      this.alpha = Math.random();
      this.speed = Math.random() * 0.02 + 0.005;
      this.glow = Math.random() > 0.8; // some stars glow brighter
    }

    draw() {
      ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`; // Pale gold stars
      ctx.shadowBlur = this.glow ? 6 : 0;
      ctx.shadowColor = '#d4af37';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    }

    update() {
      this.alpha += this.speed;
      if (this.alpha > 1 || this.alpha < 0) {
        this.speed = -this.speed;
      }
    }
  }

  function createStars() {
    stars = [];
    const starCount = Math.floor((width * height) / 8000);
    for (let i = 0; i < starCount; i++) {
      stars.push(new Star());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      star.update();
      star.draw();
    });
    requestAnimationFrame(animate);
  }

  // Mouse Parallax movement
  window.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - width / 2) * 0.05;
    const moveY = (e.clientY - height / 2) * 0.05;
    stars.forEach(star => {
      // Drift stars slightly relative to size (parallax depth)
      star.x += (moveX * star.size * 0.05 - (star.x - star.x)) * 0.1;
      star.y += (moveY * star.size * 0.05 - (star.y - star.y)) * 0.1;
    });
  });

  createStars();
  animate();
}

/* ==========================================================================
   2. Navigation
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy for active link
    let fromTop = window.scrollY + 100;
    navLinks.forEach(link => {
      const section = document.querySelector(link.hash);
      if (!section) return;
      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  });
}

/* ==========================================================================
   3. Daily Card Draw
   ========================================================================== */
function initDailyCard() {
  const pullBtn = document.getElementById('daily-pull-btn');
  const cardOuter = document.getElementById('daily-card-outer');
  const resultDiv = document.getElementById('daily-result');

  if (!pullBtn || !cardOuter) return;

  pullBtn.addEventListener('click', () => {
    // Disable button to prevent spamming
    pullBtn.disabled = true;
    pullBtn.textContent = "Consulting the stars...";

    // Reset card class if already flipped
    cardOuter.classList.remove('is-flipped');
    resultDiv.classList.remove('show');

    setTimeout(() => {
      // Pick random card
      const randomIndex = Math.floor(Math.random() * tarotDeck.length);
      const card = tarotDeck[randomIndex];

      // Decide orientation (80% upright, 20% reversed)
      const isReversed = Math.random() < 0.2;

      // Populate card face
      const cardFront = cardOuter.querySelector('.card-front');
      cardFront.innerHTML = `
        <div class="card-inner-frame">
          <div class="card-title">${card.name}</div>
          <div class="card-art-container ${isReversed ? 'reversed' : ''}">
            ${card.icon}
          </div>
          <div class="card-index">${romanize(card.id)}</div>
        </div>
      `;

      // Populate description text
      resultDiv.innerHTML = `
        <h3>Your Daily Guidance: ${card.name} ${isReversed ? '<span class="reversed-label">(Reversed)</span>' : '<span class="upright-label">(Upright)</span>'}</h3>
        <p class="card-desc"><em>"${card.description}"</em></p>
        <div class="card-interpretation">
          <strong>Key Themes:</strong> ${card.keywords.join(', ')}<br>
          <strong>Interpretation:</strong> ${isReversed ? card.reversed : card.upright}
        </div>
      `;

      // Flip card
      cardOuter.classList.add('is-flipped');

      setTimeout(() => {
        resultDiv.classList.add('show');
        pullBtn.disabled = false;
        pullBtn.textContent = "Draw Another Card";
      }, 600);

    }, 800);
  });
}

/* ==========================================================================
   4. Three-Card Reading (Past, Present, Future)
   ========================================================================== */
function initThreeCardReading() {
  const spreadDeck = document.getElementById('spread-deck');
  const selectSpreadBtn = document.getElementById('start-spread-btn');
  const spreadResultSection = document.getElementById('spread-results');
  const placeholders = document.querySelectorAll('.spread-placeholder');

  if (!selectSpreadBtn || !spreadDeck) return;

  let selectedCount = 0;
  let chosenCards = [];
  let isSelectionActive = false;

  selectSpreadBtn.addEventListener('click', () => {
    // Reset state
    selectedCount = 0;
    chosenCards = [];
    spreadDeck.innerHTML = '';
    spreadResultSection.classList.remove('show');
    
    // Clear placeholders
    placeholders.forEach(ph => {
      ph.innerHTML = `<span class="ph-label">${ph.dataset.position}</span>`;
      ph.classList.remove('filled');
    });

    isSelectionActive = true;
    selectSpreadBtn.disabled = true;
    selectSpreadBtn.textContent = "Focus on your question, then click 3 cards below";

    // Generate deck of cards fanned out
    const deckCount = 18;
    for (let i = 0; i < deckCount; i++) {
      const cardEl = document.createElement('div');
      cardEl.className = 'fanned-card';
      // Calculate rotation and spacing
      const angle = -35 + (70 / (deckCount - 1)) * i;
      const offset = -100 + (200 / (deckCount - 1)) * i;
      cardEl.style.transform = `translateX(${offset}px) rotate(${angle}deg)`;
      
      // Inside back design
      cardEl.innerHTML = `
        <div class="fanned-card-back">
          <div class="card-inner-frame">
            <svg viewBox="0 0 100 150">
              <rect x="2" y="2" width="96" height="146" fill="none" stroke="#d4af37" stroke-width="0.5" rx="3"/>
              <circle cx="50" cy="75" r="15" fill="none" stroke="#d4af37" stroke-width="0.75"/>
              <circle cx="50" cy="75" r="8" fill="none" stroke="#d4af37" stroke-dasharray="1 1"/>
              <path d="M 50 15 L 50 135 M 10 75 L 90 75 M 20 45 L 80 105 M 20 105 L 80 45" stroke="#d4af37" stroke-width="0.25" stroke-opacity="0.5"/>
            </svg>
          </div>
        </div>
      `;

      cardEl.addEventListener('click', () => {
        if (!isSelectionActive || cardEl.classList.contains('selected')) return;

        cardEl.classList.add('selected');
        cardEl.style.transform += ' translateY(-30px) scale(1.05)';
        
        // Select card data
        let drawnCard;
        do {
          const randIndex = Math.floor(Math.random() * tarotDeck.length);
          drawnCard = tarotDeck[randIndex];
        } while (chosenCards.some(c => c.card.id === drawnCard.id)); // Ensure no duplicate

        const isReversed = Math.random() < 0.2;
        chosenCards.push({ card: drawnCard, isReversed });

        // Update placeholder
        const currentPH = placeholders[selectedCount];
        currentPH.classList.add('filled');
        currentPH.innerHTML = `
          <div class="tarot-card-outer flip-card" id="ph-card-${selectedCount}">
            <div class="tarot-card-inner">
              <div class="card-back">
                <div class="card-inner-frame">
                  <svg viewBox="0 0 100 150">
                    <circle cx="50" cy="75" r="15" fill="none" stroke="#d4af37" stroke-width="0.75"/>
                    <circle cx="50" cy="75" r="8" fill="none" stroke="#d4af37" stroke-dasharray="1 1"/>
                    <path d="M 50 15 L 50 135 M 10 75 L 90 75 M 20 45 L 80 105 M 20 105 L 80 45" stroke="#d4af37" stroke-width="0.25" stroke-opacity="0.5"/>
                  </svg>
                </div>
              </div>
              <div class="card-front">
                <div class="card-inner-frame">
                  <div class="card-title">${drawnCard.name}</div>
                  <div class="card-art-container ${isReversed ? 'reversed' : ''}">
                    ${drawnCard.icon}
                  </div>
                  <div class="card-index">${romanize(drawnCard.id)}</div>
                </div>
              </div>
            </div>
          </div>
        `;

        selectedCount++;

        // Flip card in placeholder after a tiny delay
        const idx = selectedCount - 1;
        setTimeout(() => {
          document.getElementById(`ph-card-${idx}`).classList.add('is-flipped');
        }, 300);

        if (selectedCount === 3) {
          isSelectionActive = false;
          selectSpreadBtn.textContent = "Your Reading is Ready Below";
          setTimeout(displaySpreadResults, 1000);
        }
      });

      spreadDeck.appendChild(cardEl);
    }
  });

  function displaySpreadResults() {
    spreadResultSection.innerHTML = '';
    const positions = ["Past", "Present", "Future"];
    
    const container = document.createElement('div');
    container.className = 'spread-interpretations';

    chosenCards.forEach((item, index) => {
      const card = item.card;
      const isReversed = item.isReversed;
      const interpretationText = isReversed ? card.reversed : card.upright;

      const detailDiv = document.createElement('div');
      detailDiv.className = 'spread-card-detail';
      detailDiv.innerHTML = `
        <div class="detail-header">
          <span class="position-badge">${positions[index]}</span>
          <h4>${card.name} ${isReversed ? '(Reversed)' : '(Upright)'}</h4>
        </div>
        <p class="description"><em>"${card.description}"</em></p>
        <p class="meaning"><strong>Key Themes:</strong> ${card.keywords.join(', ')}</p>
        <p class="meaning"><strong>Interpretation:</strong> ${interpretationText}</p>
      `;
      container.appendChild(detailDiv);
    });

    spreadResultSection.appendChild(container);
    spreadResultSection.classList.add('show');
    
    // Smooth scroll down to results
    setTimeout(() => {
      spreadResultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);

    selectSpreadBtn.disabled = false;
    selectSpreadBtn.textContent = "Start New Reading";
  }
}

/* ==========================================================================
   5. Zodiac & Birth Card Calculator
   ========================================================================== */
function initZodiacCalculator() {
  const calcBtn = document.getElementById('calc-btn');
  const birthdateInput = document.getElementById('birthdate');
  const resultDiv = document.getElementById('zodiac-result');

  if (!calcBtn || !birthdateInput || !resultDiv) return;

  calcBtn.addEventListener('click', () => {
    const bdate = birthdateInput.value;
    if (!bdate) {
      resultDiv.innerHTML = `<p class="error-msg">Please select your birthdate.</p>`;
      resultDiv.classList.add('show');
      return;
    }

    resultDiv.classList.remove('show');

    // Parse date: YYYY-MM-DD
    const dateObj = new Date(bdate);
    const year = dateObj.getFullYear();
    const month = dateObj.getMonth() + 1; // 1-12
    const day = dateObj.getDate();

    // Tarot Birth Card calculation
    // Method: Sum MM + DD + YYYY. Sum digits of this total.
    // If sum is > 21, sum digits again.
    let sum = month + day + year;
    let cardNum = sumDigits(sum);

    while (cardNum > 21) {
      cardNum = sumDigits(cardNum);
    }

    // Match card (Tarot Deck indexes match 0-21)
    // The calculation usually outputs 1-9 (single digits), but we map it directly to the card index.
    // If sum reduces to 0 (unlikely with this math), map to The Fool (0), else index cardNum.
    const birthCard = tarotDeck[cardNum];

    setTimeout(() => {
      resultDiv.innerHTML = `
        <div class="birth-card-display">
          <div class="tarot-card-outer is-flipped">
            <div class="tarot-card-inner">
              <div class="card-front">
                <div class="card-inner-frame">
                  <div class="card-title">${birthCard.name}</div>
                  <div class="card-art-container">
                    ${birthCard.icon}
                  </div>
                  <div class="card-index">${romanize(birthCard.id)}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="birth-card-info">
            <h3>Your Tarot Birth Card: ${birthCard.name}</h3>
            <p class="zodiac-badge">Path Number ${cardNum}</p>
            <p>Your birth card represents your life purpose, core identity, and the spiritual resources available to you throughout your journey.</p>
            <p class="card-desc"><em>"${birthCard.description}"</em></p>
            <p><strong>Your Core Strengths:</strong> ${birthCard.keywords.join(', ')}</p>
            <p><strong>Guidance:</strong> ${birthCard.upright}</p>
          </div>
        </div>
      `;
      resultDiv.classList.add('show');
    }, 300);
  });
}

function sumDigits(num) {
  return num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
}

/* ==========================================================================
   6. Testimonials Carousel
   ========================================================================== */
function initReviewsCarousel() {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const nextButton = document.querySelector('.carousel-btn.next');
  const prevButton = document.querySelector('.carousel-btn.prev');
  const dotsNav = document.querySelector('.carousel-nav');

  if (!track || slides.length === 0) return;

  const dots = [];
  let currentIdx = 0;

  // Set slides position
  const slideWidth = slides[0].getBoundingClientRect().width || 400; // fallback
  slides.forEach((slide, index) => {
    slide.style.left = slideWidth * index + 'px';
  });

  // Create dot indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dotsNav.appendChild(dot);
    dots.push(dot);

    dot.addEventListener('click', () => {
      moveToSlide(i);
    });
  });

  function moveToSlide(targetIdx) {
    if (targetIdx < 0 || targetIdx >= slides.length) return;
    track.style.transform = `translateX(-${slides[targetIdx].offsetLeft}px)`;
    dots[currentIdx].classList.remove('active');
    dots[targetIdx].classList.add('active');
    currentIdx = targetIdx;
  }

  nextButton.addEventListener('click', () => {
    let nextIdx = currentIdx + 1;
    if (nextIdx >= slides.length) nextIdx = 0;
    moveToSlide(nextIdx);
  });

  prevButton.addEventListener('click', () => {
    let prevIdx = currentIdx - 1;
    if (prevIdx < 0) prevIdx = slides.length - 1;
    moveToSlide(prevIdx);
  });

  // Auto play
  setInterval(() => {
    let nextIdx = currentIdx + 1;
    if (nextIdx >= slides.length) nextIdx = 0;
    moveToSlide(nextIdx);
  }, 6000);
}

/* ==========================================================================
   7. Booking Form
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Grab inputs
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const question = document.getElementById('message').value;

    if (!name || !email || !service || !date) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    // Success response
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Aligning Energies...</span>`;

    setTimeout(() => {
      showToast(`Thank you, ${name}! Your alignment request for the ${service} has been sent. Madame Celeste will connect with you soon.`, "success");
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1800);
  });
}

// Global Toast utility
function showToast(message, type = "success") {
  const oldToast = document.querySelector('.toast-notification');
  if (oldToast) oldToast.remove();

  const toast = document.createElement('div');
  toast.className = `toast-notification ${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${type === 'success' ? '★' : '⚠'}</span>
      <span class="toast-message">${message}</span>
    </div>
  `;
  document.body.appendChild(toast);

  // Trigger Slide in
  setTimeout(() => toast.classList.add('show'), 50);

  // Remove after 5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}

/* ==========================================================================
   Helper Functions
   ========================================================================== */
function romanize(num) {
  if (isNaN(num)) return NaN;
  const digits = String(+num).split("");
  const key = ["","C","CC","CCC","CD","D","DC","DCC","DCCC","CM",
               "","X","XX","XXX","XL","L","LX","LXX","LXXX","XC",
               "","I","II","III","IV","V","VI","VII","VIII","IX"];
  let roman = "";
  let i = 3;
  while (i--)
    roman = (key[+digits.pop() + (i * 10)] || "") + roman;
  return Array(+digits.join("") + 1).join("M") + roman;
}

/* ==========================================================================
   8. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      
      // Close other accordion panels for a clean accordion effect
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== parent) {
          item.classList.remove('active');
          item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current panel
      parent.classList.toggle('active');
      trigger.setAttribute('aria-expanded', !isExpanded);
    });
  });
}

/* ==========================================================================
   9. Client Portal Login Modal
   ========================================================================== */
function initPortalModal() {
  const portalLink = document.getElementById('nav-link-portal');
  const modalOverlay = document.getElementById('portal-modal');
  const closeBtn = document.getElementById('modal-close');
  const tabBtns = document.querySelectorAll('.modal-tabs .tab-btn');
  const tabContents = document.querySelectorAll('.modal-card .tab-content');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (!modalOverlay || !portalLink) return;

  // Open Modal
  portalLink.addEventListener('click', (e) => {
    e.preventDefault();
    modalOverlay.classList.add('show');
    document.body.style.overflow = 'hidden'; // Lock scrolling
  });

  // Close Modal
  function closeModal() {
    modalOverlay.classList.remove('show');
    document.body.style.overflow = 'auto'; // Unlock scrolling
  }

  closeBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Esc Key to Close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('show')) {
      closeModal();
    }
  });

  // Tab switching
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // Handle simulated login submit
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('portal-email').value;
    const submitBtn = loginForm.querySelector('.form-submit-btn');
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Opening Astral Gateway...</span>`;

    setTimeout(() => {
      showToast(`Welcome back! Successfully logged into portal as ${email}. Loading your custom dashboard...`, "success");
      closeModal();
      loginForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Enter Portal</span>`;
    }, 1800);
  });

  // Handle simulated registration submit
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const submitBtn = registerForm.querySelector('.form-submit-btn');

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Requesting Alignment...</span>`;

    setTimeout(() => {
      showToast(`Thank you, ${name}! Access request submitted. We will verify your invoice code and email credentials shortly.`, "success");
      closeModal();
      registerForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Request Portal Access</span>`;
    }, 1800);
  });
}

