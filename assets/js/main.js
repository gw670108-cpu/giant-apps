/* ==========================================================================
   巨人應用 GIANT APPS — main.js
   導覽、滾動效果、平台分頁、產品截圖切換／燈箱、需求表單
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     網站基本設定：聯絡信箱與 LINE ID（改這裡就能同步更新全站連結）
     --------------------------------------------------------------------- */
  const SITE_CONFIG = {
    email: 'gw670108@gmail.com',
    lineId: 'gw670108',
    lineUrl: 'https://line.me/ti/p/~gw670108'
  };

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const pad2 = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Email、LINE、年份同步 ----- */
  $$('.js-email').forEach((el) => {
    el.textContent = SITE_CONFIG.email;
    el.setAttribute('href', 'mailto:' + SITE_CONFIG.email);
  });

  $$('.js-line').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.lineUrl);
  });

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ----- Toast 與複製工具 ----- */
  const toast = $('#toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* 開發環境或檔案模式可能沒有 Clipboard API，改用下方備援 */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function bindCopyButton(selector, getValue, label) {
    $$(selector).forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = getValue();
        const ok = await copyText(value);
        showToast(ok ? '已複製 ' + label + '：' + value : '複製失敗，請手動複製 ' + label);
        if (ok) {
          const text = btn.querySelector('span');
          if (text) {
            const original = text.textContent;
            text.textContent = '已複製';
            window.setTimeout(() => { text.textContent = original; }, 1800);
          }
        }
      });
    });
  }

  bindCopyButton('[data-copy-email]', () => SITE_CONFIG.email, 'Email');
  bindCopyButton('[data-copy-line]', () => SITE_CONFIG.lineId, 'LINE ID');

  /* ---------------------------------------------------------------------
     頁首：滾動狀態、進度條、回到頁首
     --------------------------------------------------------------------- */
  const header = $('#siteHeader');
  const navToggle = $('#navToggle');
  const navBackdrop = $('#navBackdrop');
  const primaryNav = $('#primaryNav');
  const scrollProgress = $('#scrollProgress');
  const toTop = $('#toTop');

  let scrollTicking = false;

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);

    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (scrollProgress) scrollProgress.style.width = (ratio * 100).toFixed(2) + '%';

    if (toTop) toTop.classList.toggle('is-visible', y > 720);
    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateOnScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();

  /* ---------------------------------------------------------------------
     行動版選單
     --------------------------------------------------------------------- */
  const mobileNavQuery = window.matchMedia('(max-width: 1020px)');

  function setNavOpen(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    if (navBackdrop) navBackdrop.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  }

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      setNavOpen(!header.classList.contains('nav-open'));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener('click', () => setNavOpen(false));
    }

    if (primaryNav) {
      $$('a', primaryNav).forEach((link) => {
        link.addEventListener('click', () => setNavOpen(false));
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    const onNavBreakpointChange = (event) => {
      if (!event.matches) setNavOpen(false);
    };

    if (typeof mobileNavQuery.addEventListener === 'function') {
      mobileNavQuery.addEventListener('change', onNavBreakpointChange);
    } else if (typeof mobileNavQuery.addListener === 'function') {
      mobileNavQuery.addListener(onNavBreakpointChange);
    }
  }

  /* ---------------------------------------------------------------------
     導覽列 Scroll Spy
     --------------------------------------------------------------------- */
  const navLinks = $$('.primary-nav .nav-link');
  const spySections = $$('main section[id]');

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && navLinks.length) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    spySections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------------------------------------------------------------------
     進場動效
     --------------------------------------------------------------------- */
  const revealEls = $$('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     百業倉儲：Windows / Android 平台分頁
     --------------------------------------------------------------------- */
  const platformTabs = $$('.platform-tab');
  const platformPanels = $$('.platform-panel');

  function activatePlatformTab(tab) {
    platformTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;

      const panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !selected;
        panel.classList.toggle('is-active', selected);
      }
    });
  }

  platformTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activatePlatformTab(tab));

    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        next = platformTabs[(index + 1) % platformTabs.length];
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        next = platformTabs[(index - 1 + platformTabs.length) % platformTabs.length];
      } else if (event.key === 'Home') {
        next = platformTabs[0];
      } else if (event.key === 'End') {
        next = platformTabs[platformTabs.length - 1];
      }

      if (next) {
        event.preventDefault();
        activatePlatformTab(next);
        next.focus();
      }
    });
  });

  /* ---------------------------------------------------------------------
     Windows 產品畫面：縮圖切換 + 放大燈箱
     --------------------------------------------------------------------- */
  const thumbs = $$('.gallery-thumbs .thumb');
  const galleryMainImg = $('#galleryMainImg');
  const galleryHeading = $('#galleryHeading');
  const galleryDesc = $('#galleryDesc');
  const galleryCount = $('#galleryCount');
  const galleryTitle = $('#galleryTitle');
  const galleryFrame = $('.screen-frame');
  const galleryMainBtn = $('#galleryMainBtn');
  const galleryOpenBtn = $('#lightboxOpen');
  const galleryPrev = $('#galleryPrev');
  const galleryNext = $('#galleryNext');

  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxTitle = $('#lightboxTitle');
  const lightboxDesc = $('#lightboxDesc');
  const lightboxCount = $('#lightboxCount');
  const lightboxClose = $('#lightboxClose');
  const lightboxPrev = $('#lightboxPrev');
  const lightboxNext = $('#lightboxNext');

  if (thumbs.length) {
    const slides = thumbs.map((thumb) => ({
      src: thumb.dataset.full,
      title: thumb.dataset.title,
      desc: thumb.dataset.desc,
      alt: thumb.dataset.alt
    }));

    let currentIndex = 0;
    let switchTimer = null;
    let lastFocused = null;

    // 預先載入所有大圖，切換更順暢
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });

    function renderGallery(animate) {
      const slide = slides[currentIndex];

      thumbs.forEach((thumb, index) => {
        const active = index === currentIndex;
        thumb.classList.toggle('is-active', active);
        if (active) {
          thumb.setAttribute('aria-current', 'true');
        } else {
          thumb.removeAttribute('aria-current');
        }
      });

      if (galleryHeading) galleryHeading.textContent = slide.title;
      if (galleryDesc) galleryDesc.textContent = slide.desc;
      if (galleryCount) galleryCount.textContent = pad2(currentIndex + 1) + ' / ' + pad2(slides.length);
      if (galleryTitle) galleryTitle.textContent = slide.title;
      if (galleryMainBtn) galleryMainBtn.setAttribute('aria-label', '放大檢視「' + slide.title + '」畫面');

      const applyImage = () => {
        const activeSlide = slides[currentIndex];
        if (galleryMainImg) {
          galleryMainImg.src = activeSlide.src;
          galleryMainImg.alt = activeSlide.alt;
        }
        if (galleryFrame) galleryFrame.classList.remove('is-switching');
      };

      window.clearTimeout(switchTimer);
      if (animate && !reduceMotion && galleryFrame && galleryMainImg) {
        galleryMainImg.src = slide.src;
        galleryMainImg.alt = slide.alt;
        galleryFrame.classList.add('is-switching');
        switchTimer = window.setTimeout(applyImage, 150);
      } else {
        applyImage();
      }
    }

    function isLightboxOpen() {
      return Boolean(lightbox && !lightbox.hidden);
    }

    function renderLightbox() {
      if (!lightbox) return;
      const slide = slides[currentIndex];
      if (lightboxImg) {
        lightboxImg.src = slide.src;
        lightboxImg.alt = slide.alt;
      }
      if (lightboxTitle) lightboxTitle.textContent = slide.title;
      if (lightboxDesc) lightboxDesc.textContent = slide.desc;
      if (lightboxCount) lightboxCount.textContent = pad2(currentIndex + 1) + ' / ' + pad2(slides.length);
    }

    function setSlide(index, options) {
      const opts = options || {};
      const total = slides.length;
      currentIndex = ((index % total) + total) % total;
      renderGallery(Boolean(opts.animate));
      if (isLightboxOpen()) renderLightbox();
    }

    function openLightbox() {
      if (!lightbox) return;
      lastFocused = document.activeElement;
      renderLightbox();
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.classList.remove('lightbox-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => setSlide(index, { animate: true }));
    });

    if (galleryPrev) galleryPrev.addEventListener('click', () => setSlide(currentIndex - 1, { animate: true }));
    if (galleryNext) galleryNext.addEventListener('click', () => setSlide(currentIndex + 1, { animate: true }));
    if (galleryMainBtn) galleryMainBtn.addEventListener('click', openLightbox);
    if (galleryOpenBtn) galleryOpenBtn.addEventListener('click', openLightbox);

    if (lightbox) {
      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      if (lightboxPrev) lightboxPrev.addEventListener('click', () => setSlide(currentIndex - 1, { animate: false }));
      if (lightboxNext) lightboxNext.addEventListener('click', () => setSlide(currentIndex + 1, { animate: false }));

      $$('[data-lightbox-close]', lightbox).forEach((el) => {
        el.addEventListener('click', closeLightbox);
      });

      document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) return;

        if (event.key === 'Escape') {
          event.preventDefault();
          closeLightbox();
          return;
        }

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setSlide(currentIndex - 1, { animate: false });
          return;
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          setSlide(currentIndex + 1, { animate: false });
          return;
        }

        if (event.key === 'Tab') {
          const focusable = [lightboxClose, lightboxPrev, lightboxNext].filter((el) => el && el.offsetParent !== null);
          if (!focusable.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }

    // 手機左右滑動切換
    if (lightboxImg) {
      let touchStartX = null;
      lightboxImg.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
      }, { passive: true });
      lightboxImg.addEventListener('touchend', (event) => {
        if (touchStartX === null) return;
        const delta = event.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 48) {
          setSlide(currentIndex + (delta < 0 ? 1 : -1), { animate: false });
        }
      }, { passive: true });
    }
  }

  /* ---------------------------------------------------------------------
     常見問題：一次只展開一題
     --------------------------------------------------------------------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------------------------------------------------------------------
     服務卡片／產品 CTA → 帶入表單主題
     --------------------------------------------------------------------- */
  const contactForm = $('#contactForm');

  if (contactForm) {
    const nameInput = $('#name');
    const contactInput = $('#contactInfo');
    const messageInput = $('#message');
    const budgetSelect = $('#budget');
    const formStatus = $('#formStatus');
    const formStatusText = $('#formStatusText');
    const copyBriefBtn = $('#copyBriefBtn');
    const briefField = $('#briefField');
    const contactCard = $('#contactCard');
    const submitBtn = $('#submitBtn');

    let lastBrief = '';

    const requiredFields = [nameInput, contactInput, messageInput].filter(Boolean);

    requiredFields.forEach((field) => {
      field.addEventListener('input', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
        field.setCustomValidity('');
      });
      field.addEventListener('blur', () => {
        if (field.value.trim()) field.classList.remove('is-invalid');
      });
    });

    $$('[data-interest]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const interest = trigger.dataset.interest;

        $$('input[name="topic"]', contactForm).forEach((checkbox) => {
          if (checkbox.value === interest) checkbox.checked = true;
        });

        const prefilled = trigger.dataset.message;
        if (prefilled && messageInput && !messageInput.value.trim()) {
          messageInput.value = prefilled;
          messageInput.classList.remove('is-invalid');
        }

        if (contactCard) {
          contactCard.classList.remove('is-highlight');
          // 重新觸發 CSS 動畫
          void contactCard.offsetWidth;
          contactCard.classList.add('is-highlight');
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const contact = contactInput ? contactInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      const checks = [
        { value: name, field: nameInput },
        { value: contact, field: contactInput },
        { value: message, field: messageInput }
      ];

      const missing = [];

      checks.forEach((check) => {
        if (!check.field) return;
        const invalid = !check.value;
        check.field.classList.toggle('is-invalid', invalid);
        check.field.setCustomValidity(invalid ? '此欄位為必填' : '');
        if (invalid) missing.push(check.field);
      });

      if (missing.length) {
        if (formStatus) formStatus.hidden = true;
        missing[0].focus();
        if (typeof missing[0].reportValidity === 'function') {
          missing[0].reportValidity();
        }
        return;
      }

      const topics = $$('input[name="topic"]:checked', contactForm).map((checkbox) => checkbox.value);
      const budget = budgetSelect && budgetSelect.value ? budgetSelect.value : '尚未確定';
      const subject = '[巨人應用官網需求] ' + name + ' — ' + (topics.length ? topics.join('、') : '一般詢問');

      lastBrief = [
        '你好，我想透過巨人應用官網洽詢：',
        '',
        '稱呼：' + name,
        '聯絡方式：' + contact,
        '需求主題：' + (topics.length ? topics.join('、') : '尚未選擇'),
        '預算範圍：' + budget,
        '',
        '需求說明：',
        message,
        '',
        '— 由巨人應用官網需求表單產生'
      ].join('\r\n');

      if (briefField) briefField.value = lastBrief;

      const mailto = 'mailto:' + SITE_CONFIG.email +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lastBrief);

      if (formStatus && formStatusText) {
        formStatusText.textContent = '已為你開啟郵件程式，收件人為 ' + SITE_CONFIG.email +
          '。如果沒有跳出郵件視窗，可以複製下方需求內容，寄到同一個信箱。';
        formStatus.hidden = false;
      }

      if (copyBriefBtn) {
        const label = copyBriefBtn.querySelector('span');
        if (label) label.textContent = '複製需求內容';
      }

      // 開啟使用者的郵件程式，並帶入主旨與需求內容
      window.location.href = mailto;

      if (submitBtn) submitBtn.blur();
    });

    if (copyBriefBtn) {
      copyBriefBtn.addEventListener('click', async () => {
        if (!lastBrief) return;
        const ok = await copyText(lastBrief);
        if (ok) {
          showToast('已複製需求內容，貼到郵件中即可寄出');
          const label = copyBriefBtn.querySelector('span');
          if (label) label.textContent = '已複製需求內容';
          return;
        }
        // 無法存取剪貼簿時，改為選取需求內容，讓使用者直接按 Ctrl/⌘ + C
        if (briefField) {
          briefField.focus({ preventScroll: true });
          briefField.select();
        }
        showToast('已選取需求內容，請按 Ctrl+C（⌘+C）複製');
      });
    }
  }
})();
