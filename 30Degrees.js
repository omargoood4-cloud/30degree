const partners = [
  { logo: "logos/1.png",   },
  { logo: "logos/2.png",   },
  { logo: "logos/3.png",   },
  { logo: "logos/4.png",   },
  { logo: "logos/5.png",   },
  { logo: "logos/6.png",   },
  { logo: "logos/7.png",   },
  { logo: "logos/8.png",   },
  { logo: "logos/9.png",   },
  { logo: "logos/10.png",  },
  { logo: "logos/11.png",  },
  { logo: "logos/12.png",  },
  { logo: "logos/13.png",  },
  { logo: "logos/14.png",  },
  { logo: "logos/15.png",  },
  { logo: "logos/16.png",  },
  { logo: "logos/17.png",  },
  { logo: "logos/18.png",  },
  { logo: "logos/19.png",  }
];

const galleryImages = Array.from({ length: 31 }, (_, i) => ({
  src: `projects/${i + 2}.webp`,
  title: `مشروع ${String(i + 1).padStart(2, '0')}`,
  titleEn: `Project ${String(i + 1).padStart(2, '0')}`,
  subtitle: 'ثلاثون درجة للاستشارات الهندسية',
  subtitleEn: '30 DEGREE — Engineering Consultants'
}));

const certificates = [
  { img: 'certificates/1.jpg', title: 'إدارة المشاريع',        titleEn: 'Project Management',            iso: 'ISO 9001' },
  { img: 'certificates/2.jpg', title: 'إدارة الجودة',          titleEn: 'Quality Management',            iso: 'ISO 14001' },
  { img: 'certificates/3.jpg', title: 'رضا العملاء',           titleEn: 'Customer Satisfaction',         iso: 'ISO 45001' },
  { img: 'certificates/4.jpg', title: 'اعتماد متقدم',          titleEn: 'Advanced Accreditation',        iso: 'ISO 27001' },
  { img: 'certificates/5.jpg', title: 'الصحة والسلامة المهنية', titleEn: 'Occupational Health & Safety',  iso: 'ISO 45001' },
  { img: 'certificates/6.jpg', title: 'ضمان رضا العملاء',      titleEn: 'Customer Satisfaction Assurance', iso: 'ISO 10002' },
  { img: 'certificates/7.jpg', title: 'شهادة التنظيم المتقدم',         titleEn: 'Certificate of Advanced Organization',               iso: 'ISO 9001' }

];

let currentLang = localStorage.getItem('lang') || 'ar';

function applyTranslations(lang) {
  currentLang = lang;
  const dict = translations[lang] || translations.ar;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  [['data-i18n-alt', 'alt'], ['data-i18n-aria', 'aria-label']].forEach(([data, attr]) => {
    document.querySelectorAll(`[${data}]`).forEach(el => {
      const value = dict[el.getAttribute(data)];
      if (value) el.setAttribute(attr, value);
    });
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.querySelector('span').textContent = lang === 'ar' ? 'EN' : 'AR';

  document.title = lang === 'ar' ? '30 Degree Engineering Consultants | استشارات هندسية متكاملة' : '30 Degree Engineering Consultants';
  localStorage.setItem('lang', lang);
  renderPartnersStrip();
  renderGallery();
  renderFooterSeals();
}

function renderPartnersStrip() {
  const track = document.getElementById('partnersStrip');
  if (!track) return;
  track.innerHTML = '';
  const loops = 2;

  for (let i = 0; i < loops; i++) {
    partners.forEach(p => {
      const item = document.createElement('div');
      item.className = 'partner-logo-item';

      const img = document.createElement('img');
      img.src = p.logo;
      img.alt = currentLang === 'en' ? 'Partner logo' : 'شعار شريك';
      img.loading = 'lazy';
      img.draggable = false;

      img.onerror = () => item.remove();

      item.appendChild(img);
      track.appendChild(item);
    });
  }
}

function renderGallery() {
  const grid = document.getElementById('galleryMasonry');
  if (!grid) return;
  grid.innerHTML = '';
  galleryImages.forEach((img, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    const title = currentLang === 'en' ? img.titleEn : img.title;
    item.innerHTML = `
      <img src="${img.src}" alt="${title}" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-num">#${String(idx + 1).padStart(2, '0')}</span>
        <h4>${title}</h4>
        <p>${currentLang === 'en' ? img.subtitleEn : img.subtitle}</p>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(idx, 'gallery'));
    grid.appendChild(item);
  });
}

let lbIndex = 0;
let lbSource = 'gallery';

function openLightbox(idx, source = 'gallery') {
  lbSource = source;
  lbIndex = idx;
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
  updateLightbox();
}
function updateLightbox() {
  const img = document.getElementById('lightboxImage');
  const cap = document.getElementById('lightboxCaption');
  const cnt = document.getElementById('lightboxCounter');
  const list = lbSource === 'gallery' ? galleryImages : certificates;
  const data = list[lbIndex];
  if (!data) return;
  img.src = data.src || data.img;
  img.alt = data.title || data.titleEn;
  cap.textContent = currentLang === 'en' ? (data.titleEn || data.title) : data.title;
  cnt.textContent = `${lbIndex + 1} / ${list.length}`;
}
function closeLightbox() {
  document.getElementById('lightbox')?.classList.remove('active');
  document.body.style.overflow = '';
}
function nextLightbox() {
  const list = lbSource === 'gallery' ? galleryImages : certificates;
  lbIndex = (lbIndex + 1) % list.length;
  updateLightbox();
}
function prevLightbox() {
  const list = lbSource === 'gallery' ? galleryImages : certificates;
  lbIndex = (lbIndex - 1 + list.length) % list.length;
  updateLightbox();
}

function renderFooterSeals() {
  const container = document.getElementById('footerCertSeals');
  if (!container) return;
  container.innerHTML = '';
  certificates.forEach((c, i) => {
    const seal = document.createElement('div');
    seal.className = 'cert-seal-mini';
    const label = currentLang === 'en' ? c.titleEn : c.title;
    seal.title = label;
    seal.innerHTML = `
      <div class="seal-inner">
        <span class="seal-iso">${c.iso.split(' ')[0]}</span>
        <span class="seal-icon"><i class="fas fa-award"></i></span>
        <span class="seal-bottom">${c.iso.split(' ')[1]}</span>
      </div>
    `;
    seal.addEventListener('click', () => openLightbox(i, 'certificates'));
    container.appendChild(seal);
  });
}

function initializeNavigation() {
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('active');
      toggle.innerHTML = links.classList.contains('active') ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      links?.classList.remove('active');
      if (toggle) toggle.innerHTML = '<i class="fas fa-bars"></i>';
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
  });
  window.addEventListener('scroll', () => {
    let current = 'home';
    document.querySelectorAll('section[id]').forEach(s => {
      if (s.id !== 'locations' && s.offsetTop - 120 <= window.scrollY) current = s.id;
    });
    links?.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const ts = document.getElementById('form-timestamp');
  if (ts) ts.value = Date.now();

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    const original = submitBtn.innerHTML;
    const L = currentLang;

    if (this.querySelector('input[name="botcheck"]')?.checked) {
      showNotification(L==='en'?'Spam detected!':'تم اكتشاف نشاط مريب!', 'error'); return;
    }
    if (ts && Date.now() - parseInt(ts.value, 10) < 3000) {
      showNotification(L==='en'?'Form filled too quickly.':'تم ملء النموذج بسرعة كبيرة.', 'error'); return;
    }
    const last = localStorage.getItem('lastFormSubmitTime');
    if (last && Date.now() - parseInt(last, 10) < 10000) {
      const r = Math.ceil((10000 - (Date.now() - parseInt(last,10)))/1000);
      showNotification(L==='en'?`Please wait ${r}s.`:`الرجاء الانتظار ${r} ثانية.`, 'error'); return;
    }
    const email = this.querySelector('input[name="email"]');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      showNotification(L==='en'?'Invalid email.':'بريد إلكتروني غير صحيح.', 'error'); email.focus(); return;
    }
    const msg = this.querySelector('textarea[name="message"]');
    if (msg && msg.value.trim().length < 10) {
      showNotification(L==='en'?'Message too short.':'الرسالة قصيرة جداً.', 'error'); msg.focus(); return;
    }

    if (this.elements.access_key.value === 'YOUR_WEB3FORMS_KEY') {
      const f = new FormData(this);
      const body = ['name', 'email', 'phone', 'service', 'message'].map(k => f.get(k)).filter(Boolean).join('\n');
      location.href = `mailto:info@30dgree.com?subject=${encodeURIComponent(f.get('service'))}&body=${encodeURIComponent(body)}`;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

    try {
      const fd = new FormData(this);
      fd.delete('cf-turnstile-response');
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success) {
        showNotification(L==='en'?'Message sent successfully!':'تم إرسال رسالتك بنجاح!', 'success');
        this.reset();
        localStorage.setItem('lastFormSubmitTime', Date.now());
        if (ts) ts.value = Date.now();
      } else {
        showNotification(data.message || 'Error', 'error');
      }
    } catch (err) {
      showNotification(L==='en'?'Connection error.':'مشكلة في الاتصال.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = original;
    }
  });
}

function showNotification(message, type = 'info') {
  const n = document.createElement('div');
  n.style.cssText = `position:fixed;top:100px;${document.documentElement.dir==='rtl'?'right:20px':'left:20px'};
    background:${type==='success'?'#28a745':type==='error'?'#dc3545':'#17a2b8'};color:#fff;
    padding:15px 22px;border-radius:10px;box-shadow:0 8px 25px rgba(0,0,0,.2);z-index:9999;
    display:flex;align-items:center;gap:12px;max-width:380px;font-family:Tajawal,sans-serif;`;
  n.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle'}"></i><span></span>`;
  n.querySelector('span').textContent = message;
  document.body.appendChild(n);
  setTimeout(() => { n.style.opacity='0'; n.style.transform='translateY(-10px)'; n.style.transition='all .3s'; setTimeout(()=>n.remove(),300); }, 4000);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  initializeNavigation();
  initializeContactForm();
  applyTranslations(currentLang);
  initializeInteractions();

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyTranslations(currentLang === 'ar' ? 'en' : 'ar');
  });

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxNext')?.addEventListener('click', nextLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', prevLightbox);
  document.getElementById('lightbox')?.addEventListener('click', e => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') rtl ? prevLightbox() : nextLightbox();
    if (e.key === 'ArrowLeft') rtl ? nextLightbox() : prevLightbox();
  });
});

/* التفاعل: تحديد البطاقة باللمس، ظهور العناصر عند النزول، وعدّاد الأرقام */
function initializeInteractions() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => card.addEventListener('click', () => {
    const on = !card.classList.contains('is-active');
    cards.forEach(c => c.classList.toggle('is-active', c === card && on));
  }));

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const countUp = el => {
    const text = el.textContent.trim();
    const end = parseInt(text.replace(/\D/g, ''), 10);
    const prefix = text.startsWith('+') ? '+' : '';
    const start = performance.now();
    const step = now => {
      const p = Math.max(0, Math.min((now - start) / 1200, 1));
      el.textContent = prefix + Math.round(end * p);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((entry, i) => {
      observer.unobserve(entry.target);
      entry.target.animate(
        [{ opacity: 0, translate: '0 30px' }, { opacity: 1, translate: '0 0' }],
        { duration: 600, delay: Math.min(i, 4) * 90, easing: 'ease-out', fill: 'backwards' });
      const num = entry.target.querySelector('.stat-number');
      if (num) countUp(num);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.section-header, .service-card, .vision, .mission, .stat-item, .gallery-item, .location-card, .contact-item, .contact-form')
    .forEach(el => observer.observe(el));
}