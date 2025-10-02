/* script.js — fully fixed and completed */
document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu (robust + aria) ---
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuButton) {
    // ensure aria-expanded exists
    if (!mobileMenuButton.hasAttribute('aria-expanded')) {
      mobileMenuButton.setAttribute('aria-expanded', 'false');
    }

    mobileMenuButton.addEventListener('click', () => {
      const expanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
      mobileMenuButton.setAttribute('aria-expanded', String(!expanded));
      if (mobileMenu) mobileMenu.classList.toggle('hidden');
    });
  }

  // Close mobile menu when a mobile link is clicked
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (mobileMenuButton) mobileMenuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Typewriter effect (safe bounds) ---
  const typewriterElement = document.getElementById('typewriter');
  const words = ["Web Applications.", "Beautiful Websites.", "Interactive Experiences."];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typewriterElement) return;

    const currentWord = words[wordIndex];
    // Update charIndex safely
    if (isDeleting) {
      charIndex = Math.max(0, charIndex - 1);
    } else {
      charIndex = Math.min(currentWord.length, charIndex + 1);
    }

    typewriterElement.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at end of word
      setTimeout(() => { isDeleting = true; }, 1500);
    } else if (isDeleting && charIndex === 0) {
      // Move to next word
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    const typeSpeed = isDeleting ? 60 : 120;
    setTimeout(typeLoop, typeSpeed);
  }
  // start typewriter
  typeLoop();

  // --- Active nav link using IntersectionObserver (more reliable) ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const sectionObserverOptions = { threshold: 0.55 }; // become active when section is >55% visible
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.getAttribute('id');
        const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          if (matchingLink) matchingLink.classList.add('active');
        }
      });
    }, sectionObserverOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // --- Fade-in animations (complete) ---
  const faders = document.querySelectorAll('.fade-in');
  if (faders.length) {
    const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, appearOptions);

    faders.forEach(fader => appearOnScroll.observe(fader));
  }

  // --- Contact form handling (simple simulated submission) ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // disable button to avoid double submits
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      formStatus.textContent = 'Sending...';

      // Simulate server latency
      setTimeout(() => {
        formStatus.innerHTML = '<span class="text-green-400">Thank you! Your message has been sent successfully.</span>';
        contactForm.reset();
        if (submitBtn) submitBtn.disabled = false;
        // clear status after a short delay
        setTimeout(() => { formStatus.innerHTML = ''; }, 4000);
      }, 1000);
    });
  }

  // --- Optional: smooth-scrolling focus fix for keyboard users ---
  // When navigating to anchor links, ensure the element receives focus for accessibility
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        // allow default scroll but ensure focus after nav
        setTimeout(() => { target.setAttribute('tabindex', '-1'); target.focus(); }, 300);
      }
    });
  });

}); // end DOMContentLoaded
