// =============================================
// TARGET ADVERTISING — Global JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // ===== TARGET INTRO PRELOADER (Corporate Brand Identity Reveal) =====
  const preloader = document.getElementById('target-preloader');
  if (preloader) {
    const shownAt = performance.now();
    const isMobile = window.innerWidth <= 768;
    const minDisplay = isMobile ? 900 : 1100;
    let dismissed = false;
    const dismissPreloader = () => {
      if (dismissed || preloader.classList.contains('hide')) return;
      dismissed = true;
      preloader.classList.add('hide');
      setTimeout(() => preloader.remove(), 600);
    };
    const scheduleDismiss = () => {
      const elapsed = performance.now() - shownAt;
      const remaining = Math.max(0, minDisplay - elapsed);
      setTimeout(dismissPreloader, remaining);
    };
    if (document.readyState === 'complete') {
      requestAnimationFrame(scheduleDismiss);
    } else {
      window.addEventListener('load', () => requestAnimationFrame(scheduleDismiss), { once: true });
      setTimeout(dismissPreloader, minDisplay + 800);
    }
    preloader.addEventListener('click', () => {
      if (performance.now() - shownAt < 1000) return;
      dismissPreloader();
    });
  }

  // ===== NAVBAR SCROLL EFFECT (rAF-throttled & passive) =====
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    let isScrolled = false;
    let scrollTicking = false;
    window.addEventListener('scroll', () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const shouldScroll = window.scrollY > 20;
        if (shouldScroll !== isScrolled) {
          isScrolled = shouldScroll;
          navbar.classList.toggle('scrolled', isScrolled);
        }
        scrollTicking = false;
      });
    }, { passive: true });
  }

  // ===== NAVBAR DROPDOWN / MEGA-MENU HOVER-BRIDGE & CLICK-STAY =====
  const navDropdowns = document.querySelectorAll('.nav-dropdown');
  navDropdowns.forEach(dd => {
    let closeTimer = null;
    const trigger = dd.querySelector(':scope > a');
    const openMenu = () => {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      navDropdowns.forEach(other => { if (other !== dd) other.classList.remove('open'); });
      dd.classList.add('open');
    };
    const scheduleClose = () => {
      if (dd.classList.contains('pinned')) return;
      closeTimer = setTimeout(() => dd.classList.remove('open'), 220);
    };
    dd.addEventListener('mouseenter', openMenu);
    dd.addEventListener('mouseleave', scheduleClose);
    if (trigger) {
      trigger.addEventListener('click', (e) => {
        if (!dd.classList.contains('pinned')) {
          e.preventDefault();
          navDropdowns.forEach(other => {
            if (other !== dd) { other.classList.remove('open', 'pinned'); }
          });
          dd.classList.add('open', 'pinned');
        }
      });
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      navDropdowns.forEach(dd => dd.classList.remove('open', 'pinned'));
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navDropdowns.forEach(dd => dd.classList.remove('open', 'pinned'));
    }
  });

  // ===== MOBILE HAMBURGER MENU =====
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== ACTIVE NAV LINK =====
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .dropdown-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== FAQ ACCORDION (Event Delegation for Static + Dynamic FAQs) =====
  document.addEventListener('click', (e) => {
    const question = e.target.closest('.faq-question');
    if (!question) return;
    const item = question.closest('.faq-item');
    if (!item) return;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(fi => fi.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });

  // ===== TABS =====
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      const container = btn.closest('.tabs-wrapper');
      if (!container) return;

      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetEl = container.querySelector(`#${target}`);
      if (targetEl) targetEl.classList.add('active');
    });
  });

  // ===== COUNTER ANIMATION =====
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
    const suffix = el.dataset.suffix || el.textContent.replace(/[0-9.]/g, '').trim();
    const duration = 2000;
    const step = 16;
    const steps = duration / step;
    const increment = target / steps;
    let current = 0;
    const isDecimal = target % 1 !== 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
    }, step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  // ===== SCROLL REVEAL ANIMATION (Safe, never leaves content invisible) =====
  const revealEls = document.querySelectorAll('.card, .step, .feature-item, .integration-card, .section-header');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '80px 0px 80px 0px' });

  if (revealEls.length > 35) {
    revealEls.forEach(el => el.classList.add('revealed'));
  } else {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.classList.add('revealed');
      } else {
        el.classList.add('reveal');
        revealObserver.observe(el);
      }
    });
  }

  // Fallback so no element ever stays hidden on fast jumps or automated checks
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => el.classList.add('revealed'));
  }, 600);

  // ===== CHAT DEMO ANIMATION =====
  const chatDemo = document.querySelector('.chat-demo-animated');
  if (chatDemo) {
    const messages = chatDemo.querySelectorAll('.chat-bubble');
    messages.forEach((msg, i) => {
      msg.style.opacity = '0';
      msg.style.transform = 'translateY(12px)';
      setTimeout(() => {
        msg.style.transition = 'all 0.5s ease';
        msg.style.opacity = '1';
        msg.style.transform = 'translateY(0)';
      }, i * 800 + 500);
    });
  }

  // ===== WHATSAPP FLOATING BUTTON =====
  const waFloat = document.querySelector('.wa-float');
  if (waFloat) {
    setTimeout(() => waFloat.classList.add('visible'), 2000);
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== OMNI WORKSPACE PREVIEW TABS =====
  document.querySelectorAll('.omni-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.omni || btn.dataset.omniTab;
      const shell = btn.closest('.omni-shell');
      if (!shell) return;
      shell.querySelectorAll('.omni-tab-btn').forEach(b => b.classList.remove('active'));
      shell.querySelectorAll('.omni-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = shell.querySelector('#' + targetId);
      if (panel) panel.classList.add('active');
    });
  });

  // ===== INQUIRY FORM + SECURITY VERIFICATION =====
  const inqForm = document.getElementById('targetInquiryForm');
  const captchaCodeEl = document.getElementById('captchaCode');
  const refreshCaptchaBtn = document.getElementById('refreshCaptcha');
  const inqFeedback = document.getElementById('inqFeedback');

  if (inqForm && captchaCodeEl) {
    const genCode = () => String(Math.floor(100000 + Math.random() * 900000));
    captchaCodeEl.textContent = genCode();

    if (refreshCaptchaBtn) {
      refreshCaptchaBtn.addEventListener('click', () => {
        captchaCodeEl.textContent = genCode();
      });
    }

    inqForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('inqName').value.trim();
      const email = document.getElementById('inqEmail').value.trim();
      const company = document.getElementById('inqCompany').value.trim();
      const phone = document.getElementById('inqPhone').value.trim();
      const service = document.getElementById('inqService').value;
      const msg = document.getElementById('inqMsg').value.trim();
      const codeInput = document.getElementById('inqCaptcha').value.trim();
      const consentEl = document.getElementById('inqConsent');

      if (!name || !email || !phone || !msg) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please fill in all required (*) fields.';
        return;
      }

      if (name.length < 2 || name.length > 100) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please enter a valid full name (2 to 100 characters).';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 150) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 15 || !/^[+\d\s()-]+$/.test(phone)) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please enter a valid phone number.';
        return;
      }

      if (msg.length < 5 || msg.length > 2000) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please enter at least 5 characters in requirements.';
        return;
      }

      if (codeInput !== captchaCodeEl.textContent.trim()) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Security verification numbers do not match. Please try again.';
        return;
      }

      if (consentEl && !consentEl.checked) {
        inqFeedback.className = 'form-feedback error';
        inqFeedback.textContent = 'Please authorise notifications as per Terms of Service / Privacy Policy.';
        return;
      }

      const payload = {
        name,
        email,
        company: company.slice(0, 120) || '-',
        phone,
        service,
        msg,
        sourcePage: (window.location.pathname.split('/').pop() || 'index.html').replace(/[^a-zA-Z0-9._-]/g, '')
      };

      try {
        const resp = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        });
        if (resp.status === 429) {
          inqFeedback.className = 'form-feedback error';
          inqFeedback.textContent = 'Too many submissions. Please wait a few minutes and try again.';
          return;
        }
        if (resp.status === 400) {
          const errData = await resp.json().catch(() => ({}));
          inqFeedback.className = 'form-feedback error';
          inqFeedback.textContent = errData.error || 'Please check your form details and try again.';
          return;
        }
      } catch {}

      inqFeedback.className = 'form-feedback success';
      inqFeedback.textContent = 'Demo booking saved! Redirecting your inquiry to Target Advertising WhatsApp...';

      const waText = encodeURIComponent(
        `New Website Inquiry:\nName: ${name}\nEmail: ${email}\nCompany: ${company || '-'}\nPhone: ${phone}\nService: ${service}\nRequirements: ${msg}`
      );
      window.open(`https://wa.me/919374715384?text=${waText}`, '_blank', 'noopener');
      inqForm.reset();
      captchaCodeEl.textContent = genCode();
    });
  }

});

// ===== CSS for reveal & WhatsApp float (injected) =====
const style = document.createElement('style');
style.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: opacity, transform;
  }
  .reveal.revealed {
    opacity: 1;
    transform: translateY(0);
  }
  .wa-float {
    position: fixed;
    bottom: 28px;
    left: 24px;
    width: 56px;
    height: 56px;
    background: #25D366;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(37,211,102,0.4);
    z-index: 999;
    cursor: pointer;
    opacity: 0;
    transform: scale(0.5);
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    text-decoration: none;
  }
  .wa-float.visible {
    opacity: 1;
    transform: scale(1);
  }
  .wa-float:hover {
    background: #1DB954;
    transform: scale(1.1);
    box-shadow: 0 6px 28px rgba(37,211,102,0.5);
  }
  .wa-float::before {
    content: '';
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid rgba(37,211,102,0.3);
    animation: waPulse 2s infinite;
  }
  @keyframes waPulse {
    0%  { transform: scale(1); opacity: 1; }
    100%{ transform: scale(1.5); opacity: 0; }
  }
`;
document.head.appendChild(style);
