/* Kampery Plener - logika UI, hero YouTube na desktop i mobile, konfigurator, serwis i akcesoria */
(function () {
  'use strict';

  var CFG = window.PLENER_CONFIG || {};
  var DATA = window.PLENER_DATA || {};
  var STORAGE_KEY = 'plener_configurator_draft_v1';
  var ACCESSORY_STORAGE_KEY = 'plener_accessory_draft_v1';
  var YT_ORIGIN = 'https://www.youtube.com';
  var pauseHeroForModal = null;

  function formatPLN(val) {
    var rounded = Math.round(Number(val || 0));
    return String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' zł';
  }

  function formatOptionCount(n) {
    if (n === 1) return '1 opcja';
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return n + ' opcje';
    return n + ' opcji';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function getSafeContactEmail() {
    var rawEmail = (CFG.contact && CFG.contact.email) || 'plener@kamperyplener.pl';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : 'plener@kamperyplener.pl';
  }

  /* ========================================================================
     MOBILE NAVIGATION DRAWER
     ======================================================================== */
  function initMobileNav() {
    var btn = byId('menu-toggle');
    var drawer = byId('mobile-drawer');
    if (!btn || !drawer) return;

    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    btn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) close();
      else open();
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        close();
        btn.focus();
      }
    });
  }

  /* ========================================================================
     DESKTOP HEADER SCROLL STATE & DROPDOWN MENUS
     ======================================================================== */
  function initDesktopNav() {
    var header = document.querySelector('.site-header');
    if (header) {
      function syncScrollState() {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      }
      syncScrollState();
      window.addEventListener('scroll', syncScrollState, { passive: true });
    }

    var menuItems = Array.prototype.slice.call(document.querySelectorAll('.nav-item-has-menu'));
    if (!menuItems.length) return;

    function setExpanded(item, expanded) {
      item.classList.toggle('is-open', expanded);
      var trigger = item.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    }

    menuItems.forEach(function (item) {
      item.addEventListener('mouseenter', function () { setExpanded(item, true); });
      item.addEventListener('mouseleave', function () { setExpanded(item, false); });
      item.addEventListener('focusin', function () { setExpanded(item, true); });
      item.addEventListener('focusout', function (e) {
        if (!e.relatedTarget || !item.contains(e.relatedTarget)) {
          setExpanded(item, false);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      menuItems.forEach(function (item) {
        setExpanded(item, false);
        if (item.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
          document.activeElement.blur();
        }
      });
    });
  }

  /* ========================================================================
     HERO YOUTUBE VIDEO (INSTANT AUTOPLAY DESKTOP + MOBILE, CLEAN CROP)
     ======================================================================== */
  function initHeroYouTube() {
    var stage = byId('hero-yt-box');
    if (!stage || !CFG.hero || !CFG.hero.youtubeId) return;

    var videoId = CFG.hero.youtubeId;
    var startSec = Number(CFG.hero.startSeconds || 0);
    var posterEl = byId('hero-poster');
    var muteBtn = byId('hero-mute-btn');
    var playBtn = byId('hero-play-btn');
    var fullBtn = byId('hero-full-btn');

    var iframe = byId('hero-yt-iframe');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'hero-yt-iframe';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '1');
      stage.appendChild(iframe);
    }

    var currentSrc = iframe.getAttribute('src') || '';
    if (!currentSrc || currentSrc.indexOf('/embed/' + videoId) < 0) {
      var params = new URLSearchParams({
        autoplay: '1',
        mute: '1',
        playsinline: '1',
        loop: '1',
        playlist: videoId,
        controls: '0',
        rel: '0',
        modestbranding: '1',
        iv_load_policy: '3',
        fs: '0',
        disablekb: '1',
        enablejsapi: '1'
      });
      if (startSec > 0) params.set('start', String(startSec));
      iframe.src = YT_ORIGIN + '/embed/' + encodeURIComponent(videoId) + '?' + params.toString();
      iframe.title = CFG.hero.videoTitle || 'Kampery Plener 4x4 - film';
    }

    var player = null;
    var isMuted = true;
    var isPlaying = true;

    function hidePoster() {
      if (posterEl) posterEl.classList.add('is-hidden');
    }

    // Długi timeout awaryjny tylko gdyby iframe_api było zablokowane,
    // żeby nigdy nie odsłaniać czarnego spinnera podczas buforowania.
    var posterRevealTimer = setTimeout(hidePoster, 8500);

    function updateButtons() {
      if (muteBtn) {
        muteBtn.textContent = isMuted ? 'Włącz dźwięk' : 'Wycisz';
        muteBtn.setAttribute('aria-pressed', String(!isMuted));
      }
      if (playBtn) {
        playBtn.textContent = isPlaying ? 'Pauza' : 'Odtwarzaj';
        playBtn.setAttribute('aria-pressed', String(isPlaying));
      }
    }

    function sendCommand(func) {
      if (player && typeof player[func] === 'function') {
        player[func]();
      } else if (iframe.contentWindow) {
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: func, args: [] }),
          YT_ORIGIN
        );
      }
    }

    function mountPlayer() {
      if (player || typeof YT === 'undefined' || !YT.Player) return;
      player = new YT.Player('hero-yt-iframe', {
        events: {
          onReady: function (e) {
            e.target.mute();
            var st = typeof e.target.getPlayerState === 'function' ? e.target.getPlayerState() : -1;
            if (typeof YT !== 'undefined' && YT.PlayerState && st === YT.PlayerState.PLAYING) {
              clearTimeout(posterRevealTimer);
              hidePoster();
              isPlaying = true;
            } else {
              e.target.playVideo();
            }
            isMuted = true;
            updateButtons();
          },
          onStateChange: function (e) {
            if (typeof YT !== 'undefined' && YT.PlayerState) {
              if (e.data === YT.PlayerState.PLAYING) {
                clearTimeout(posterRevealTimer);
                hidePoster();
                isPlaying = true;
              } else if (e.data === YT.PlayerState.PAUSED) {
                isPlaying = false;
              } else if (e.data === YT.PlayerState.ENDED) {
                e.target.playVideo();
              }
              updateButtons();
            }
          }
        }
      });
    }

    pauseHeroForModal = function () {
      sendCommand('mute');
      sendCommand('pauseVideo');
      isMuted = true;
      isPlaying = false;
      updateButtons();
    };

    if (typeof YT !== 'undefined' && YT.Player) {
      mountPlayer();
    } else {
      var prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof prevReady === 'function') prevReady();
        mountPlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        var tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    // Fallback dla trybu oszczędzania baterii iOS / restrykcji autoplay
    var kickPlay = function () {
      sendCommand('mute');
      sendCommand('playVideo');
      setTimeout(hidePoster, 1400);
    };
    document.addEventListener('touchstart', kickPlay, { once: true, passive: true });
    document.addEventListener('pointerdown', kickPlay, { once: true, passive: true });

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        if (isMuted) {
          sendCommand('unMute');
          sendCommand('playVideo');
          isMuted = false;
          isPlaying = true;
        } else {
          sendCommand('mute');
          isMuted = true;
        }
        updateButtons();
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (isPlaying) {
          sendCommand('pauseVideo');
          isPlaying = false;
        } else {
          sendCommand('playVideo');
          isPlaying = true;
        }
        updateButtons();
      });
    }

    if (fullBtn) {
      fullBtn.addEventListener('click', function () {
        if (typeof pauseHeroForModal === 'function') pauseHeroForModal();
        openVideoModal(videoId, CFG.hero.videoTitle || 'Kampery Plener 4x4', fullBtn);
      });
    }

    updateButtons();
  }

  /* ========================================================================
     FULLSCREEN VIDEO MODAL (FROM HERO)
     ======================================================================== */
  var lastModalTrigger = null;

  function openVideoModal(videoId, title, triggerEl) {
    var modal = byId('video-modal');
    var slot = byId('video-modal-slot');
    var label = byId('video-modal-title');
    if (!modal || !slot) return;

    lastModalTrigger = triggerEl || document.activeElement;
    if (label) label.textContent = title || 'Kampery Plener 4x4';
    slot.innerHTML = '';
    var iframe = document.createElement('iframe');
    iframe.src = YT_ORIGIN + '/embed/' + encodeURIComponent(videoId) + '?autoplay=1&playsinline=1&rel=0';
    iframe.title = title || 'Kampery Plener';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.setAttribute('allowfullscreen', '');
    iframe.style.width = '100%';
    iframe.style.aspectRatio = '16 / 9';
    iframe.style.border = '0';
    slot.appendChild(iframe);

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    var closeBtn = byId('video-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function initVideoModal() {
    var modal = byId('video-modal');
    var closeBtn = byId('video-modal-close');
    var slot = byId('video-modal-slot');
    if (!modal) return;

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (slot) slot.innerHTML = '';
      document.body.style.overflow = '';
      if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
      }
      lastModalTrigger = null;
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });
  }

  /* ========================================================================
     RENDER MODELS (HOME + OFERTA WITH FILTERING)
     ======================================================================== */
  function createModelCardHtml(m, showFullFeatures) {
    var is4x4 = m.drive === '4x4';
    var badgeDrive = '<span class="badge ' + (is4x4 ? 'badge-accent' : 'badge-dark') + '">' + escapeHtml(m.driveLabel) + '</span>';
    var badgeFlag = m.flagship ? '<span class="badge badge-dark">FLAGOWY</span>' : '';
    var badgeGear = '<span class="badge badge-subtle">' + escapeHtml(m.power) + ' / ' + escapeHtml(m.gearbox) + '</span>';

    var featuresHtml = '';
    if (showFullFeatures && m.features && m.features.length) {
      featuresHtml = '<ul class="model-features">' +
        m.features.map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('') +
        '</ul>';
    }

    return '' +
      '<article class="model-card ' + (is4x4 ? 'is-4x4' : '') + '">' +
        '<div class="model-media">' +
          '<div class="model-badges">' + badgeDrive + badgeFlag + badgeGear + '</div>' +
          '<img src="' + escapeHtml(m.image) + '" alt="' + escapeHtml(m.name) + '" loading="lazy" decoding="async">' +
        '</div>' +
        '<div class="model-caption">*Grafika samochodowa jest grafiką przykładową.</div>' +
        '<div class="model-body">' +
          '<div class="model-brand-line">' + escapeHtml(m.brand) + ' - ' + escapeHtml(m.driveLabel) + '</div>' +
          '<h3>' + escapeHtml(m.name) + '</h3>' +
          '<div class="model-price-row">' +
            '<span class="model-price mono">' + formatPLN(m.priceNet) + '</span>' +
            '<span class="model-price-note">netto</span>' +
          '</div>' +
          '<p class="model-desc">' + escapeHtml(showFullFeatures ? m.description : m.summary) + '</p>' +
          featuresHtml +
          '<div class="model-actions">' +
            '<a class="btn btn-primary btn-sm" href="specyfikacja.html?model=' + encodeURIComponent(m.id) + '#konfigurator">Konfiguruj</a>' +
            '<a class="btn btn-ghost-light btn-sm" href="specyfikacja.html?model=' + encodeURIComponent(m.id) + '">Specyfikacja</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function initModelsSection() {
    var flagshipSlot = byId('models-flagship');
    var restSlot = byId('models-grid');
    var filterBar = byId('models-filter');
    if (!flagshipSlot && !restSlot) return;

    var isFull = (flagshipSlot && flagshipSlot.dataset.full === 'true') ||
                 (restSlot && restSlot.dataset.full === 'true');
    var currentFilter = 'all';

    function render() {
      var list = (DATA.models || []).filter(function (m) {
        if (currentFilter === '4x4') return m.drive === '4x4';
        if (currentFilter === 'mercedes') return m.brand === 'Mercedes-Benz';
        if (currentFilter === 'man') return m.brand === 'MAN';
        return true;
      });

      if (currentFilter === 'all' && flagshipSlot && restSlot) {
        var top4x4 = list.filter(function (m) { return m.flagship; });
        var others = list.filter(function (m) { return !m.flagship; });
        flagshipSlot.style.display = top4x4.length ? '' : 'none';
        flagshipSlot.innerHTML = top4x4.map(function (m) { return createModelCardHtml(m, isFull); }).join('');
        restSlot.style.display = others.length ? '' : 'none';
        restSlot.innerHTML = others.map(function (m) { return createModelCardHtml(m, isFull); }).join('');
      } else if (restSlot) {
        if (flagshipSlot) {
          flagshipSlot.style.display = 'none';
          flagshipSlot.innerHTML = '';
        }
        restSlot.style.display = list.length ? '' : 'none';
        restSlot.innerHTML = list.map(function (m) { return createModelCardHtml(m, isFull); }).join('');
      }
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentFilter = btn.dataset.filter;
        filterBar.querySelectorAll('[data-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    }

    render();
  }

  /* ========================================================================
     RENDER SERVICES, WHY US, REVIEWS, FAQ
     ======================================================================== */
  function renderStaticCollections() {
    var srvSlot = byId('services-grid');
    if (srvSlot && DATA.services) {
      srvSlot.innerHTML = DATA.services.map(function (s) {
        return '<div class="service-item">' +
          '<span class="service-num">' + escapeHtml(s.num) + '</span>' +
          '<h3>' + escapeHtml(s.title) + '</h3>' +
          '<p>' + escapeHtml(s.desc) + '</p>' +
        '</div>';
      }).join('');
    }

    var whySlot = byId('why-grid');
    if (whySlot && DATA.whyUs) {
      whySlot.innerHTML = DATA.whyUs.map(function (w, idx) {
        return '<div class="why-card">' +
          '<span class="service-num">0' + (idx + 1) + '</span>' +
          '<h3>' + escapeHtml(w.title) + '</h3>' +
          '<p>' + escapeHtml(w.desc) + '</p>' +
        '</div>';
      }).join('');
    }

    var kpiSlot = byId('spec-kpi-grid');
    if (kpiSlot && DATA.specKpis) {
      kpiSlot.innerHTML = DATA.specKpis.map(function (k) {
        return '<div class="spec-kpi-cell">' +
          '<span class="spec-kpi-label">' + escapeHtml(k.label) + '</span>' +
          '<span class="spec-kpi-val">' + escapeHtml(k.value) + '</span>' +
        '</div>';
      }).join('');
    }

    var specDetailsSlot = byId('spec-details-grid');
    if (specDetailsSlot && DATA.specDetails) {
      specDetailsSlot.innerHTML = DATA.specDetails.map(function (d) {
        var ps = d.paragraphs.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('');
        return '<article class="spec-detail-card">' +
          '<div class="spec-detail-img">' +
            '<img src="' + escapeHtml(d.image) + '" alt="' + escapeHtml(d.title) + '" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="spec-detail-body">' +
            '<h3>' + escapeHtml(d.title) + '</h3>' +
            ps +
          '</div>' +
        '</article>';
      }).join('');
    }

    var revSlot = byId('reviews-grid');
    if (revSlot && DATA.reviews) {
      revSlot.innerHTML = DATA.reviews.map(function (r) {
        return '<article class="review-card">' +
          '<blockquote>"' + escapeHtml(r.text) + '"</blockquote>' +
          '<div class="review-author">' + escapeHtml(r.author) + '</div>' +
        '</article>';
      }).join('');
    }

    var faqSlot = byId('faq-list');
    if (faqSlot && DATA.faq) {
      faqSlot.innerHTML = DATA.faq.map(function (item, i) {
        return '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
          '<summary>' + escapeHtml(item.q) + '</summary>' +
          '<div class="faq-answer">' + escapeHtml(item.a) + '</div>' +
        '</details>';
      }).join('');
    }
  }

  /* ========================================================================
     YOUTUBE FACADES (ON DEMAND LOAD)
     ======================================================================== */
  function initVideosSection() {
    var slot = byId('videos-grid');
    if (!slot || !DATA.videos) return;

    var limit = parseInt(slot.dataset.limit || '0', 10);
    var items = limit > 0 ? DATA.videos.slice(0, limit) : DATA.videos;

    slot.innerHTML = items.map(function (v) {
      var thumb = 'https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/hqdefault.jpg';
      return '<article class="video-card">' +
        '<div class="video-frame" data-yt-id="' + escapeHtml(v.id) + '" data-yt-title="' + escapeHtml(v.title) + '">' +
          '<img src="' + thumb + '" alt="' + escapeHtml(v.title) + '" loading="lazy" decoding="async">' +
          '<button type="button" class="video-play-btn" aria-label="Odtwórz film: ' + escapeHtml(v.title) + '">' +
            '<span class="video-play-badge">Odtwórz film</span>' +
          '</button>' +
        '</div>' +
        '<div class="video-meta">' +
          '<span class="video-cat">' + escapeHtml(v.category) + '</span>' +
          '<h3>' + escapeHtml(v.title) + '</h3>' +
        '</div>' +
      '</article>';
    }).join('');

    slot.addEventListener('click', function (e) {
      var btn = e.target.closest('.video-play-btn');
      if (!btn) return;
      var frame = btn.closest('.video-frame');
      if (!frame) return;
      var vid = frame.dataset.ytId;
      var title = frame.dataset.ytTitle;
      frame.innerHTML = '<iframe src="' + YT_ORIGIN + '/embed/' + encodeURIComponent(vid) + '?autoplay=1&playsinline=1&rel=0" title="' + escapeHtml(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
  }

  /* ========================================================================
     GALLERY + LIGHTBOX (SUPPORTS REALIZACJE AND SERWIS GALLERY)
     ======================================================================== */
  function formatPhotoCount(count) {
    if (count === 1) return '1 zdjęcie';
    var mod10 = count % 10;
    var mod100 = count % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
      return count + ' zdjęcia';
    }
    return count + ' zdjęć';
  }

  function initGallery() {
    var slot = byId('gallery-grid');
    var filterBar = byId('gallery-filter');
    if (!slot) return;

    var sourceKey = slot.dataset.source === 'service' ? 'serviceGallery' : 'gallery';
    var itemsSource = DATA[sourceKey] || [];
    if (!itemsSource.length) return;

    var limit = parseInt(slot.dataset.limit || '0', 10);
    var currentFilter = 'all';
    var visibleItems = [];
    var activeSlides = [];

    function render() {
      var list = itemsSource.filter(function (g) {
        if (currentFilter === 'all') return true;
        return g.group === currentFilter;
      });
      visibleItems = limit > 0 ? list.slice(0, limit) : list;
      slot.dataset.count = String(visibleItems.length);

      slot.innerHTML = visibleItems.map(function (item, idx) {
        var countBadge = (Array.isArray(item.photos) && item.photos.length > 1)
          ? '<span class="gallery-count-badge">' + escapeHtml(formatPhotoCount(item.photos.length)) + '</span>'
          : '';
        return '<button type="button" class="gallery-card" data-gallery-idx="' + idx + '">' +
          '<div class="gallery-card-media">' +
            '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async">' +
            countBadge +
          '</div>' +
          '<div class="gallery-card-meta">' +
            '<span class="gallery-card-tag">' + escapeHtml(item.groupLabel) + '</span>' +
            '<span class="gallery-card-title">' + escapeHtml(item.title) + '</span>' +
          '</div>' +
        '</button>';
      }).join('');
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentFilter = btn.dataset.filter;
        filterBar.querySelectorAll('[data-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    }

    var lb = byId('lightbox');
    var lbImg = byId('lightbox-img');
    var lbCaption = byId('lightbox-caption');
    var lbClose = byId('lightbox-close');
    var lbPrev = byId('lightbox-prev');
    var lbNext = byId('lightbox-next');
    var activeIdx = 0;
    var lastGalleryTrigger = null;

    function showSlide(idx) {
      if (!activeSlides.length || !lb || !lbImg) return;
      activeIdx = (idx + activeSlides.length) % activeSlides.length;
      var slide = activeSlides[activeIdx];
      lbImg.src = slide.src;
      lbImg.alt = slide.title;
      if (lbCaption) {
        lbCaption.textContent = (activeIdx + 1) + ' / ' + activeSlides.length + ' - ' + slide.title;
      }
    }

    function openLightbox(cardIdx, triggerEl) {
      if (!lb) return;
      var clicked = visibleItems[cardIdx];
      if (!clicked) return;

      var startSlide = 0;
      if (Array.isArray(clicked.photos) && clicked.photos.length) {
        activeSlides = clicked.photos.map(function (p) {
          var src = typeof p === 'string' ? p : p.src;
          var cap = (p && typeof p === 'object' && p.caption) ? p.caption : '';
          return {
            src: src,
            title: cap ? (clicked.title + ' - ' + cap) : clicked.title
          };
        });
      } else {
        activeSlides = visibleItems.map(function (it) {
          return { src: it.src, title: it.title };
        });
        startSlide = cardIdx;
      }

      lastGalleryTrigger = triggerEl || document.activeElement;
      showSlide(startSlide);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lb) return;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      activeSlides = [];
      if (lbImg) {
        lbImg.removeAttribute('src');
        lbImg.alt = '';
      }
      document.body.style.overflow = '';
      if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === 'function') {
        lastGalleryTrigger.focus();
      }
      lastGalleryTrigger = null;
    }

    slot.addEventListener('click', function (e) {
      var card = e.target.closest('[data-gallery-idx]');
      if (!card) return;
      openLightbox(parseInt(card.dataset.galleryIdx, 10), card);
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showSlide(activeIdx - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { showSlide(activeIdx + 1); });
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lb || !lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(activeIdx - 1);
      if (e.key === 'ArrowRight') showSlide(activeIdx + 1);
    });

    render();
  }

  /* ========================================================================
     SERWIS KAMPERÓW (serwis.html)
     ======================================================================== */
  function initServicePage() {
    var groupsSlot = byId('service-groups-grid');
    var brandsSlot = byId('service-brands-chips');
    var checksSlot = byId('service-checks-grid');
    var form = byId('service-quote-form');

    if (groupsSlot && DATA.serviceGroups) {
      groupsSlot.innerHTML = DATA.serviceGroups.map(function (g) {
        var lis = g.items.map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('');
        return '<article class="service-group-card">' +
          '<span class="service-num">' + escapeHtml(g.num) + '</span>' +
          '<h3>' + escapeHtml(g.title) + '</h3>' +
          '<ul>' + lis + '</ul>' +
        '</article>';
      }).join('');
    }

    if (brandsSlot && DATA.serviceBrands) {
      brandsSlot.innerHTML = DATA.serviceBrands.map(function (b) {
        return '<span class="brand-chip">' + escapeHtml(b) + '</span>';
      }).join('');
    }

    if (checksSlot && DATA.serviceGroups) {
      var allServices = [];
      DATA.serviceGroups.forEach(function (g) {
        g.items.forEach(function (item) { allServices.push(item); });
      });
      allServices.push('Przegląd przedsezonowy lub coroczny kampera/przyczepy');
      allServices.push('Przegląd instalacji gazowej zakończony certyfikatem');
      allServices.push('Wymiana lub naprawa uszkodzonego wyposażenia / wycena indywidualna');

      checksSlot.innerHTML = allServices.map(function (svc, idx) {
        return '<label class="service-check-item">' +
          '<input type="checkbox" name="srv" value="' + escapeHtml(svc) + '" id="srv-chk-' + idx + '">' +
          '<span>' + escapeHtml(svc) + '</span>' +
        '</label>';
      }).join('');
    }

    if (form) {
      var nameEl = byId('srv-name');
      var emailEl = byId('srv-email');
      var phoneEl = byId('srv-phone');
      var infoEl = byId('srv-info');
      var noticeEl = byId('srv-notice');
      var mailtoEl = byId('srv-mailto');
      var copyEl = byId('srv-copy');

      function composeServicePayload() {
        var checked = Array.prototype.slice.call(form.querySelectorAll('input[name="srv"]:checked'))
          .map(function (cb) { return '- ' + cb.value; });
        var name = nameEl ? nameEl.value.trim() : '';
        var mail = emailEl ? emailEl.value.trim() : '';
        var phone = phoneEl ? phoneEl.value.trim() : '';
        var info = infoEl ? infoEl.value.trim() : '';
        var lines = [
          'Zapytanie o wycenę usługi serwisowej (Kampery Plener):',
          'Imię i nazwisko / nazwa: ' + name,
          'E-mail: ' + mail
        ];
        if (phone) lines.push('Telefon: ' + phone);
        lines.push('');
        lines.push('Wybrane usługi serwisowe:');
        if (checked.length) {
          lines = lines.concat(checked);
        } else {
          lines.push('- Nie zaznaczono konkretnej pozycji (opis w uwagach)');
        }
        if (info) {
          lines.push('');
          lines.push('Dodatkowe informacje (model kampera/przyczepy, rocznik):');
          lines.push(info);
        }
        return {
          name: name,
          fullText: lines.join('\n')
        };
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        var p = composeServicePayload();
        var cleanEmail = getSafeContactEmail();
        var subject = 'Wycena serwisu kampera Plener - ' + (p.name || 'Klient');
        if (mailtoEl) {
          mailtoEl.href = 'mailto:' + cleanEmail +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(p.fullText);
        }
        if (noticeEl) noticeEl.hidden = false;
      });

      if (copyEl) {
        copyEl.addEventListener('click', function () {
          var p = composeServicePayload();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(p.fullText).then(function () {
              copyEl.textContent = 'Skopiowano treść';
            }).catch(function () {
              copyEl.textContent = 'Zaznacz i skopiuj ręcznie';
            });
          }
        });
      }
    }
  }

  /* ========================================================================
     AKCESORIA Z MONTAŻEM (akcesoria.html)
     ======================================================================== */
  function initAccessoriesPage() {
    var grid = byId('accessories-grid');
    var filterBar = byId('accessories-filter');
    if (!grid || !DATA.accessories) return;

    var currentFilter = 'all';

    function render() {
      var list = DATA.accessories.filter(function (a) {
        if (currentFilter === 'all') return true;
        return a.category === currentFilter;
      });
      grid.dataset.count = String(list.length);

      grid.innerHTML = list.map(function (item) {
        return '<article class="acc-card">' +
          '<div class="acc-media">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="acc-body">' +
            '<span class="acc-cat">' + escapeHtml(item.categoryLabel) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<div class="acc-price-row">' +
              '<span class="acc-price mono">' + escapeHtml(item.price) + '</span>' +
              '<span class="acc-price-type">' + escapeHtml(item.priceType) + '</span>' +
            '</div>' +
            '<p class="acc-desc">' + escapeHtml(item.desc) + '</p>' +
            '<div class="acc-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-acc-order="' + escapeHtml(item.id) + '">Zamawiam / Zapytaj</button>' +
              '<a class="btn btn-ghost-light btn-sm" href="tel:+48517170021">Zadzwoń</a>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    if (filterBar) {
      filterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-filter]');
        if (!btn) return;
        currentFilter = btn.dataset.filter;
        filterBar.querySelectorAll('[data-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        render();
      });
    }

    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-acc-order]');
      if (!btn) return;
      var accId = btn.dataset.accOrder;
      var found = DATA.accessories.find(function (a) { return a.id === accId; });
      if (found) {
        var msg = [
          'Zapytanie / zamówienie akcesorium z katalogu Kampery Plener:',
          'Produkt: ' + found.title,
          'Cena katalogowa: ' + found.price + ' (' + found.priceType + ')',
          'Kategoria: ' + found.categoryLabel,
          '',
          'Proszę o informację o dostępności oraz możliwym terminie montażu w serwisie (ul. Stawowa 18, Wrocław).'
        ].join('\n');
        try {
          sessionStorage.setItem(ACCESSORY_STORAGE_KEY, msg);
        } catch (err) {
          // Ignore storage error
        }
      }
      window.location.href = 'kontakt.html?from=akcesoria';
    });

    render();
  }

  /* ========================================================================
     INTERACTIVE PACKAGE CONFIGURATOR (specyfikacja.html#konfigurator)
     ======================================================================== */
  function initConfigurator() {
    var root = byId('konfigurator');
    if (!root || !DATA.models || !DATA.configGroups) return;

    var baseSlot = byId('config-base-grid');
    var groupsSlot = byId('config-groups');
    var alertBox = byId('config-alert');
    var sumBaseTitle = byId('summary-base-title');
    var sumBasePrice = byId('summary-base-price');
    var sumItemsSlot = byId('summary-items');
    var sumOptionsNet = byId('summary-options-net');
    var sumTotalNet = byId('summary-total-net');
    var sumTotalGross = byId('summary-total-gross');
    var sumVatPct = byId('summary-vat-pct');
    var mobileBarTotal = byId('mobile-config-total');
    var mobileBarGross = byId('mobile-config-gross');
    var mobileBarCount = byId('mobile-config-count');
    var sendQuoteBtn = byId('config-send-quote');
    var copyBtn = byId('config-copy-btn');
    var resetBtn = byId('config-reset-btn');
    var feedbackEl = byId('summary-feedback');

    var vatRate = Number(CFG.vatRate || 0.23);
    var vatPct = Math.round(vatRate * 100);
    if (sumVatPct) sumVatPct.textContent = String(vatPct);

    document.body.classList.add('has-config-bar');

    var optionById = {};
    DATA.configGroups.forEach(function (g) {
      g.options.forEach(function (opt) {
        optionById[opt.id] = {
          id: opt.id,
          title: opt.title,
          priceNet: opt.priceNet,
          bullets: opt.bullets || null,
          exclusiveGroup: opt.exclusiveGroup || null,
          conflictsWith: opt.conflictsWith || [],
          brandOnly: opt.brandOnly || null,
          note: opt.note || null,
          groupId: g.id,
          groupTitle: g.title
        };
      });
    });

    var urlParams = new URLSearchParams(window.location.search);
    var requestedModel = urlParams.get('model');
    var validModel = DATA.models.find(function (m) { return m.id === requestedModel; });

    var state = {
      modelId: validModel ? validModel.id : DATA.models[0].id,
      selectedIds: [],
      openGroups: {}
    };

    DATA.configGroups.forEach(function (g) {
      state.openGroups[g.id] = Boolean(g.openByDefault);
    });

    var actionNotes = [];

    function getSelectedModel() {
      return DATA.models.find(function (m) { return m.id === state.modelId; }) || DATA.models[0];
    }

    function collectBrandWarnings() {
      var model = getSelectedModel();
      var warnings = [];
      state.selectedIds.forEach(function (id) {
        var opt = optionById[id];
        if (opt && opt.brandOnly && model.brand !== opt.brandOnly) {
          warnings.push('Uwaga: "' + opt.title + '" przeznaczony jest dla baz ' + opt.brandOnly + ' (wybrano ' + model.brand + ').');
        }
      });
      return warnings;
    }

    function renderAlert() {
      if (!alertBox) return;
      var combined = actionNotes.concat(collectBrandWarnings());
      if (combined.length) {
        alertBox.textContent = combined.join(' ');
        alertBox.hidden = false;
      } else {
        alertBox.textContent = '';
        alertBox.hidden = true;
      }
    }

    function toggleOption(optionId, focusSelector) {
      var opt = optionById[optionId];
      if (!opt) return;
      actionNotes = [];
      var idx = state.selectedIds.indexOf(optionId);
      if (idx >= 0) {
        state.selectedIds.splice(idx, 1);
        renderAll(focusSelector);
        return;
      }

      if (opt.exclusiveGroup) {
        state.selectedIds = state.selectedIds.filter(function (id) {
          var existing = optionById[id];
          if (existing && existing.exclusiveGroup === opt.exclusiveGroup) {
            actionNotes.push('Zastąpiono poprzedni wariant: ' + existing.title + '.');
            return false;
          }
          return true;
        });
      }

      if (opt.conflictsWith && opt.conflictsWith.length) {
        state.selectedIds = state.selectedIds.filter(function (id) {
          if (opt.conflictsWith.indexOf(id) >= 0) {
            actionNotes.push('Odznaczono wykluczającą się opcję: ' + optionById[id].title + '.');
            return false;
          }
          return true;
        });
      }

      state.selectedIds.push(optionId);
      renderAll(focusSelector);
    }

    function computeTotals() {
      var model = getSelectedModel();
      var optionsSum = state.selectedIds.reduce(function (acc, id) {
        var opt = optionById[id];
        return acc + (opt ? opt.priceNet : 0);
      }, 0);
      var totalNet = model.priceNet + optionsSum;
      var totalGross = Math.round(totalNet * (1 + vatRate));
      return {
        model: model,
        optionsSum: optionsSum,
        totalNet: totalNet,
        totalGross: totalGross
      };
    }

    function buildSummaryText() {
      var t = computeTotals();
      var lines = [
        'Konfiguracja ze strony Kampery Plener:',
        'Baza: ' + t.model.name + ' (' + formatPLN(t.model.priceNet) + ' netto)',
        ''
      ];
      if (state.selectedIds.length) {
        lines.push('Wybrane opcje dodatkowe:');
        state.selectedIds.forEach(function (id) {
          var o = optionById[id];
          if (o) lines.push('- ' + o.title + ': ' + formatPLN(o.priceNet) + ' netto');
        });
      } else {
        lines.push('Wybrane opcje dodatkowe: brak (wersja podstawowa)');
      }
      lines.push('');
      lines.push('Suma opcji netto: ' + formatPLN(t.optionsSum));
      lines.push('Razem netto: ' + formatPLN(t.totalNet));
      lines.push('Szacowane brutto (' + vatPct + '% VAT): ' + formatPLN(t.totalGross));
      return lines.join('\n');
    }

    function renderBasePicker() {
      if (!baseSlot) return;
      baseSlot.innerHTML = DATA.models.map(function (m) {
        var selected = m.id === state.modelId;
        return '<button type="button" class="base-option-btn ' + (selected ? 'is-selected' : '') + '" data-base-id="' + escapeHtml(m.id) + '" aria-pressed="' + selected + '">' +
          '<span class="base-option-tag">' + escapeHtml(m.driveLabel) + ' - ' + escapeHtml(m.power) + '</span>' +
          '<span class="base-option-name">' + escapeHtml(m.shortName) + '</span>' +
          '<span class="base-option-price mono">' + formatPLN(m.priceNet) + ' netto</span>' +
        '</button>';
      }).join('');
    }

    function renderGroups() {
      if (!groupsSlot) return;
      var model = getSelectedModel();

      groupsSlot.innerHTML = DATA.configGroups.map(function (g) {
        var selectedInGroup = g.options.filter(function (o) {
          return state.selectedIds.indexOf(o.id) >= 0;
        }).length;
        var isOpen = Boolean(state.openGroups[g.id]);

        var rowsHtml = g.options.map(function (o) {
          var isSelected = state.selectedIds.indexOf(o.id) >= 0;
          var hasConflict = (o.conflictsWith || []).some(function (cid) {
            return state.selectedIds.indexOf(cid) >= 0;
          });
          var brandMismatch = o.brandOnly && model.brand !== o.brandOnly;

          var bulletsHtml = '';
          if (o.bullets && o.bullets.length) {
            bulletsHtml = '<ul class="option-sub">' +
              o.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') +
            '</ul>';
          }

          var noteText = o.note || '';
          var noteWarn = false;
          if (hasConflict) {
            noteText = 'Konflikt: wybrano wykluczającą się opcję (kliknięcie zamieni wybór)';
            noteWarn = true;
          } else if (brandMismatch) {
            noteText = 'Opcja dedykowana do bazy ' + o.brandOnly;
            noteWarn = true;
          }

          var noteHtml = noteText
            ? '<span class="option-note ' + (noteWarn ? 'is-warn' : '') + '">' + escapeHtml(noteText) + '</span>'
            : '';

          return '<label class="option-row ' + (isSelected ? 'is-selected' : '') + '">' +
            '<input type="checkbox" data-opt-id="' + escapeHtml(o.id) + '" ' + (isSelected ? 'checked' : '') + '>' +
            '<div>' +
              '<span class="option-title">' + escapeHtml(o.title) + '</span>' +
              bulletsHtml +
              noteHtml +
            '</div>' +
            '<span class="option-price mono">+' + formatPLN(o.priceNet) + '</span>' +
          '</label>';
        }).join('');

        return '<section class="option-group ' + (isOpen ? '' : 'is-collapsed') + '" data-group-id="' + escapeHtml(g.id) + '">' +
          '<button type="button" class="option-group-head" aria-expanded="' + isOpen + '">' +
            '<h4>' + escapeHtml(g.title) + '</h4>' +
            '<span class="option-group-meta">' +
              (selectedInGroup ? '<span class="option-group-count">' + selectedInGroup + ' wybr.</span>' : '<span>' + g.options.length + ' poz.</span>') +
              '<span>' + (isOpen ? '-' : '+') + '</span>' +
            '</span>' +
          '</button>' +
          '<div class="option-list">' + rowsHtml + '</div>' +
        '</section>';
      }).join('');
    }

    function renderSummary() {
      var t = computeTotals();
      if (sumBaseTitle) sumBaseTitle.textContent = t.model.name;
      if (sumBasePrice) sumBasePrice.textContent = formatPLN(t.model.priceNet) + ' netto';

      if (sumItemsSlot) {
        if (!state.selectedIds.length) {
          sumItemsSlot.innerHTML = '<li class="summary-item" style="color: var(--dark-muted);">Brak dodatkowych opcji - wycena dla wersji podstawowej.</li>';
        } else {
          sumItemsSlot.innerHTML = state.selectedIds.map(function (id) {
            var o = optionById[id];
            if (!o) return '';
            return '<li class="summary-item">' +
              '<span>' + escapeHtml(o.title) + '</span>' +
              '<span class="mono" style="white-space:nowrap;">' + formatPLN(o.priceNet) + '</span>' +
              '<button type="button" class="summary-item-remove" data-remove-id="' + escapeHtml(id) + '" aria-label="Usuń opcję">x</button>' +
            '</li>';
          }).join('');
        }
      }

      if (sumOptionsNet) sumOptionsNet.textContent = formatPLN(t.optionsSum);
      if (sumTotalNet) sumTotalNet.textContent = formatPLN(t.totalNet) + ' netto';
      if (sumTotalGross) sumTotalGross.textContent = formatPLN(t.totalGross) + ' brutto';

      if (mobileBarTotal) mobileBarTotal.textContent = formatPLN(t.totalNet) + ' netto';
      if (mobileBarGross) mobileBarGross.textContent = formatPLN(t.totalGross) + ' brutto (z ' + vatPct + '% VAT)';
      if (mobileBarCount) mobileBarCount.textContent = t.model.shortName + ' + ' + formatOptionCount(state.selectedIds.length);
    }

    function restoreFocus(selector) {
      if (!selector) return;
      var target = root.querySelector(selector);
      if (target && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    }

    function renderAll(focusSelector) {
      renderBasePicker();
      renderGroups();
      renderAlert();
      renderSummary();
      restoreFocus(focusSelector);
    }

    if (baseSlot) {
      baseSlot.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-base-id]');
        if (!btn) return;
        state.modelId = btn.dataset.baseId;
        actionNotes = [];
        renderAll('[data-base-id="' + state.modelId + '"]');
      });
    }

    if (groupsSlot) {
      groupsSlot.addEventListener('click', function (e) {
        var head = e.target.closest('.option-group-head');
        if (head) {
          var sec = head.closest('.option-group');
          if (sec) {
            var gid = sec.dataset.groupId;
            state.openGroups[gid] = !state.openGroups[gid];
            renderGroups();
            restoreFocus('[data-group-id="' + gid + '"] .option-group-head');
          }
        }
      });

      groupsSlot.addEventListener('change', function (e) {
        var input = e.target.closest('input[data-opt-id]');
        if (!input) return;
        var oid = input.dataset.optId;
        toggleOption(oid, 'input[data-opt-id="' + oid + '"]');
      });
    }

    if (sumItemsSlot) {
      sumItemsSlot.addEventListener('click', function (e) {
        var rem = e.target.closest('[data-remove-id]');
        if (!rem) return;
        toggleOption(rem.dataset.removeId);
      });
    }

    if (sendQuoteBtn) {
      sendQuoteBtn.addEventListener('click', function () {
        try {
          sessionStorage.setItem(STORAGE_KEY, buildSummaryText());
        } catch (err) {
          // Ignore storage error
        }
        window.location.href = 'kontakt.html?from=konfigurator';
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildSummaryText();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (feedbackEl) feedbackEl.textContent = 'Skopiowano podsumowanie konfiguracji.';
          }).catch(function () {
            if (feedbackEl) feedbackEl.textContent = 'Brak uprawnień do schowka - kliknij Wyślij tę konfigurację do wyceny.';
          });
        } else if (feedbackEl) {
          feedbackEl.textContent = 'Zaznacz podsumowanie lub kliknij Wyślij do wyceny.';
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.selectedIds = [];
        actionNotes = [];
        if (feedbackEl) feedbackEl.textContent = '';
        renderAll();
      });
    }

    renderAll();
  }

  /* ========================================================================
     CONTACT FORM + PREFILL FROM CONFIGURATOR OR AKCESORIA
     ======================================================================== */
  function initContactForm() {
    var form = byId('contact-form');
    if (!form) return;

    var msgInput = byId('contact-message');
    var nameInput = byId('contact-name');
    var emailInput = byId('contact-email');
    var phoneInput = byId('contact-phone');
    var noticeBox = byId('contact-notice');
    var mailtoFallback = byId('contact-mailto');
    var copyQuoteBtn = byId('contact-copy');
    var prefillBadge = byId('contact-prefill-badge');

    var params = new URLSearchParams(window.location.search);
    var fromParam = params.get('from');
    if (fromParam === 'konfigurator' && msgInput && !msgInput.value.trim()) {
      try {
        var saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          msgInput.value = saved;
          if (prefillBadge) {
            prefillBadge.textContent = 'Wczytano Twoją konfigurację z konfiguratora pakietów. Uzupełnij imię oraz e-mail i wyślij zapytanie.';
            prefillBadge.hidden = false;
          }
        }
      } catch (err) {
        // Ignore storage error
      }
    } else if (fromParam === 'akcesoria' && msgInput && !msgInput.value.trim()) {
      try {
        var savedAcc = sessionStorage.getItem(ACCESSORY_STORAGE_KEY);
        if (savedAcc) {
          msgInput.value = savedAcc;
          if (prefillBadge) {
            prefillBadge.textContent = 'Wczytano wybrane akcesorium z katalogu. Uzupełnij swoje dane i wyślij zapytanie o dostępność lub termin montażu.';
            prefillBadge.hidden = false;
          }
        }
      } catch (err) {
        // Ignore storage error
      }
    }

    function composePayload() {
      var name = nameInput ? nameInput.value.trim() : '';
      var mail = emailInput ? emailInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var body = msgInput ? msgInput.value.trim() : '';
      return {
        name: name,
        mail: mail,
        phone: phone,
        body: body,
        fullText: 'Imię i nazwisko: ' + name + '\nE-mail: ' + mail +
          (phone ? '\nTelefon: ' + phone : '') + '\n\nWiadomość / konfiguracja:\n' + body
      };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var p = composePayload();
      var cleanEmail = getSafeContactEmail();
      var subject = 'Zapytanie o wycenę kampera Plener - ' + (p.name || 'Klient');
      var mailHref = 'mailto:' + cleanEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(p.fullText);

      if (mailtoFallback) mailtoFallback.href = mailHref;
      if (noticeBox) noticeBox.hidden = false;
    });

    if (copyQuoteBtn) {
      copyQuoteBtn.addEventListener('click', function () {
        var p = composePayload();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(p.fullText).then(function () {
            copyQuoteBtn.textContent = 'Skopiowano treść';
          }).catch(function () {
            copyQuoteBtn.textContent = 'Zaznacz i skopiuj ręcznie';
          });
        }
      });
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initDesktopNav();
    initVideoModal();
    initHeroYouTube();
    renderStaticCollections();
    initModelsSection();
    initVideosSection();
    initGallery();
    initServicePage();
    initAccessoriesPage();
    initConfigurator();
    initContactForm();
  });
})();
