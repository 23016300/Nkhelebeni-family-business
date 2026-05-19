// Update year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// ✅ EMAILJS CONFIGURATION
const EMAILJS_PUBLIC_KEY = 'CAGiNiKDSNP3w8Kit';
const EMAILJS_SERVICE_ID = 'service_vbhbmsd';
const EMAILJS_TEMPLATE_ID = 'template_9z0y93l';

// Load EmailJS library safely
let emailjsReady = false;
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
script.onload = () => {
  emailjs.init(EMAILJS_PUBLIC_KEY);
  emailjsReady = true;
};
document.head.appendChild(script);

// ================= SCROLL ANIMATIONS =================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      scrollObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

document.querySelectorAll('.service-card').forEach((card, index) => {
  card.style.setProperty('--i', index);
});

// ================= CONTACT FORM =================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!emailjsReady) {
      formStatus.textContent = '⏳ Loading email service... Please wait 2 seconds.';
      formStatus.style.color = '#6c757d';
      return;
    }

    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      service: document.getElementById('service').value,
      message: document.getElementById('message').value
    };

    formStatus.textContent = 'Sending...';
    formStatus.style.color = '#6c757d';

    try {
      const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData);
      if (result.status === 200 || result.text === 'OK') {
        formStatus.textContent = '✅ Inquiry sent successfully!';
        formStatus.style.color = '#1b5e20';
        contactForm.reset();
        setTimeout(() => openFeedbackModal(), 800);
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      formStatus.textContent = '❌ Failed to send. Please try again.';
      formStatus.style.color = '#d32f2f';
    }
  });
}

// ================= FEEDBACK MODAL =================
const modal = document.getElementById('feedback-modal');
const modalClose = document.querySelector('.modal-close');
const skipBtn = document.querySelector('.btn-skip');
const starContainer = document.getElementById('star-rating');
const ratingInput = document.getElementById('fb-rating');
const stars = starContainer ? starContainer.querySelectorAll('span') : [];
let selectedRating = 0;

function updateStars() {
  stars.forEach(star => {
    star.classList.toggle('active', parseInt(star.dataset.value) <= selectedRating);
  });
}

function openFeedbackModal() {
  modal.classList.add('active');
}

function closeFeedbackModal() {
  modal.classList.remove('active');
  document.getElementById('feedback-form').reset();
  selectedRating = 0;
  ratingInput.value = 0;
  updateStars();
  document.getElementById('fb-status').textContent = '';
}

if (modalClose) modalClose.addEventListener('click', closeFeedbackModal);
if (skipBtn) skipBtn.addEventListener('click', closeFeedbackModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeFeedbackModal();
  });
}

if (starContainer) {
  stars.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.dataset.value);
      ratingInput.value = selectedRating;
      updateStars();
    });
    star.addEventListener('mouseover', () => {
      const val = parseInt(star.dataset.value);
      stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.value) <= val));
    });
    star.addEventListener('mouseout', updateStars);
  });

  const feedbackForm = document.getElementById('feedback-form');
  const fbStatus = document.getElementById('fb-status');

  if (feedbackForm) {
    feedbackForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (selectedRating === 0) {
        fbStatus.textContent = '⭐ Please select a rating';
        fbStatus.style.color = '#d32f2f';
        return;
      }
      if (!emailjsReady) {
        fbStatus.textContent = '⏳ Loading... Please wait.';
        return;
      }

      fbStatus.textContent = 'Sending...';
      fbStatus.style.color = '#6c757d';

      const fbData = {
        name: document.getElementById('fb-name').value,
        email: 'feedback@nkhelebenitiger1.co.za',
        service: document.getElementById('fb-service').value,
        message: `⭐ Rating: ${selectedRating}/5\n${document.getElementById('fb-message').value}`
      };

      try {
        const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, fbData);
        if (result.status === 200 || result.text === 'OK') {
          fbStatus.textContent = '✅ Thank you!';
          fbStatus.style.color = '#1b5e20';
          setTimeout(closeFeedbackModal, 1500);
        } else {
          throw new Error('Failed');
        }
      } catch (err) {
        console.error(err);
        fbStatus.textContent = '❌ Failed to send.';
        fbStatus.style.color = '#d32f2f';
      }
    });
  }
}