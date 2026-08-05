/* ==========================================================================
   Pulse Lab Studio — script.js
   Sticky nav state, scroll-reveal animations, and lead form handling.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStickyNav();
  initScrollReveal();
  initLeadForm();
});

/* --------------------------------------------------------------------------
   Sticky nav background on scroll
   -------------------------------------------------------------------------- */
function initStickyNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const toggle = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* --------------------------------------------------------------------------
   Scroll-triggered reveal animations (respects prefers-reduced-motion)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .pulse-line');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Lead form validation + submission
   -------------------------------------------------------------------------- */
function initLeadForm() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  const successPanel = document.getElementById('leadSuccess');
  const firstNameInput = document.getElementById('firstName');
  const emailInput = document.getElementById('email');
  const firstNameError = document.getElementById('firstNameError');
  const emailError = document.getElementById('emailError');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const clearError = (input, errorEl) => {
    input.classList.remove('is-invalid');
    errorEl.textContent = '';
  };

  const setError = (input, errorEl, message) => {
    input.classList.add('is-invalid');
    errorEl.textContent = message;
  };

  [firstNameInput, emailInput].forEach((input) => {
    input.addEventListener('input', () => {
      const errorEl = input === firstNameInput ? firstNameError : emailError;
      clearError(input, errorEl);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;

    if (firstNameInput.value.trim().length < 2) {
      setError(firstNameInput, firstNameError, 'Please enter your first name.');
      isValid = false;
    } else {
      clearError(firstNameInput, firstNameError);
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (!isValid) return;

    // --------------------------------------------------------------------
    // Lead capture hook.
    // Replace this block with a real request to your email/CRM provider
    // (e.g. Mailchimp, ActiveCampaign, HubSpot, or a custom backend
    // endpoint) to actually deliver the eBook and store the lead.
    // --------------------------------------------------------------------
    const lead = {
      firstName: firstNameInput.value.trim(),
      email: emailInput.value.trim(),
      source: 'Pulse Lab Studio — Free Guide Landing Page'
    };
    console.log('Lead captured:', lead);

    // Fire a Meta Pixel Lead event if the Pixel snippet has been added to <head>.
    if (typeof fbq === 'function') {
      fbq('track', 'Lead');
    }

    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus?.();
  });
}
