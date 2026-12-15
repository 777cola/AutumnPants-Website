/* ============================================================
   运动板块 · 子页面公共交互
   1. 顶部子导航三语同步（配合 /common.js）
   2. 滚屏进场（IntersectionObserver）
   3. Hero 静音背景视频控制（节流 + 无障碍）
   4. 摄影画廊轻触灯箱（点击任意 data-lightbox 图片查看大图）
   5. 赛道实录视频影院弹层（按需加载 + 原声播放）
   6. 数据驱动记录渲染（赛车日档案 / 高尔夫年份筛选与均值）
   ============================================================ */
(function () {
  'use strict';

  var NAV_DICT = {
    zh:   { home: '运动首页', racing: '赛车', skiing: '滑雪', golf: '高尔夫', badminton: '羽毛球', tennis: '网球', building: '构建中' },
    hant: { home: '運動首頁', racing: '賽車', skiing: '滑雪', golf: '高爾夫', badminton: '羽毛球', tennis: '網球', building: '構建中' },
    en:   { home: 'Sports',   racing: 'Racing', skiing: 'Skiing', golf: 'Golf', badminton: 'Badminton', tennis: 'Tennis', building: 'Soon' }
  };

  function applySubNav(lang) {
    var d = NAV_DICT[lang] || NAV_DICT.zh;
    document.querySelectorAll('[data-spnav]').forEach(function (el) {
      var k = el.getAttribute('data-spnav');
      if (d[k]) el.textContent = d[k];
    });
  }

  function initHeroVideo() {
    var vid = document.querySelector('[data-hero-video]');
    if (!vid) return;
    var ctrl = document.querySelector('[data-hero-toggle]');
    var ctrlLabel = ctrl ? ctrl.querySelector('[data-hero-ctrl-label]') : null;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      vid.pause();
      if (ctrl) ctrl.style.display = 'none';
      return;
    }

    var userPaused = false;
    var inView = true;

    function updateCtrlLabel() {
      if (!ctrl || !ctrlLabel) return;
      var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
      var textMap = {
        zh:   { playing: '暂停动态', paused: '播放动态' },
        hant: { playing: '暫停動態', paused: '播放動態' },
        en:   { playing: 'Pause Motion', paused: 'Play Motion' }
      };
      var t = textMap[lang] || textMap.zh;
      ctrl.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      ctrlLabel.textContent = userPaused ? t.paused : t.playing;
    }

    function markReady() {
      vid.classList.add('is-ready');
    }

    if (vid.readyState >= 2) markReady();
    vid.addEventListener('loadeddata', markReady);
    vid.addEventListener('canplay', markReady);

    function syncPlay() {
      if (userPaused || !inView) {
        vid.pause();
      } else {
        var p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    }

    if ('IntersectionObserver' in window) {
      var heroEl = vid.closest('.sp-hero') || vid;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          inView = entry.isIntersecting;
          syncPlay();
        });
      }, { threshold: 0.12 });
      io.observe(heroEl);
    }

    if (ctrl) {
      ctrl.addEventListener('click', function () {
        userPaused = !userPaused;
        updateCtrlLabel();
        syncPlay();
      });
      updateCtrlLabel();
      document.addEventListener('langchange', updateCtrlLabel);
    }

    syncPlay();
  }

  function initLightbox() {
    var allItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    if (!allItems.length) return;

    var lb = document.createElement('div');
    lb.className = 'sp-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button type="button" class="sp-lb-btn sp-lb-close" aria-label="Close">×</button>' +
      '<button type="button" class="sp-lb-btn sp-lb-prev" aria-label="Previous">‹</button>' +
      '<img class="sp-lb-img" alt="">' +
      '<div class="sp-lb-cap"></div>' +
      '<button type="button" class="sp-lb-btn sp-lb-next" aria-label="Next">›</button>';
    document.body.appendChild(lb);

    var imgEl = lb.querySelector('.sp-lb-img');
    var capEl = lb.querySelector('.sp-lb-cap');
    var activeGroup = allItems;
    var cur = 0;

    function getGroup(fig) {
      var gallery = fig.closest('.sp-gallery');
      if (gallery) {
        return Array.prototype.slice.call(gallery.querySelectorAll('[data-lightbox]:not(.is-hidden)'));
      }
      return allItems.filter(function (el) {
        return !el.closest('.sp-gallery') && !el.classList.contains('is-hidden');
      });
    }

    function show(idx) {
      if (!activeGroup.length) return;
      cur = (idx + activeGroup.length) % activeGroup.length;
      var fig = activeGroup[cur];
      var srcImg = fig.querySelector('img');
      var cap = fig.querySelector('figcaption span') || fig.querySelector('figcaption');
      imgEl.src = srcImg ? srcImg.currentSrc || srcImg.src : '';
      imgEl.alt = srcImg ? srcImg.alt : '';
      capEl.textContent = cap ? cap.textContent.trim() : '';
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    allItems.forEach(function (fig) {
      var frame = fig.querySelector('.sp-figure-frame') || fig;
      frame.addEventListener('click', function () {
        activeGroup = getGroup(fig);
        var pos = activeGroup.indexOf(fig);
        show(pos >= 0 ? pos : 0);
      });
    });

    lb.querySelector('.sp-lb-close').addEventListener('click', close);
    lb.querySelector('.sp-lb-prev').addEventListener('click', function () { show(cur - 1); });
    lb.querySelector('.sp-lb-next').addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

    var lbTouchX = null;
    lb.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) lbTouchX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (lbTouchX === null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - lbTouchX;
      lbTouchX = null;
      if (Math.abs(dx) > 48 && activeGroup.length > 1) {
        show(dx > 0 ? cur - 1 : cur + 1);
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  function initVideoModal() {
    var reels = Array.prototype.slice.call(document.querySelectorAll('[data-video-reel]'));
    if (!reels.length) return;

    var modal = document.createElement('div');
    modal.className = 'sp-video-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML =
      '<button type="button" class="sp-lb-btn sp-lb-close" aria-label="Close">×</button>' +
      '<button type="button" class="sp-lb-btn sp-lb-prev" aria-label="Previous">‹</button>' +
      '<div class="sp-vm-stage">' +
        '<video class="sp-vm-video" controls playsinline preload="auto"></video>' +
        '<div class="sp-vm-bar">' +
          '<div>' +
            '<div class="sp-vm-title"></div>' +
            '<div class="sp-vm-sub"></div>' +
          '</div>' +
          '<div class="sp-vm-count"></div>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="sp-lb-btn sp-lb-next" aria-label="Next">›</button>';
    document.body.appendChild(modal);

    var vidEl = modal.querySelector('.sp-vm-video');
    var titleEl = modal.querySelector('.sp-vm-title');
    var subEl = modal.querySelector('.sp-vm-sub');
    var countEl = modal.querySelector('.sp-vm-count');
    var cur = 0;

    function open(idx) {
      cur = (idx + reels.length) % reels.length;
      var card = reels[cur];
      var src = card.getAttribute('data-video-src') || '';
      var img = card.querySelector('img');
      var titleNode = card.querySelector('.sp-reel-title');
      var subNode = card.querySelector('.sp-reel-sub');

      var isPortrait = card.hasAttribute('data-video-portrait');
      vidEl.pause();
      vidEl.classList.toggle('is-portrait', isPortrait);
      vidEl.poster = img ? (img.currentSrc || img.src) : '';
      vidEl.src = src;
      vidEl.currentTime = 0;
      titleEl.textContent = titleNode ? titleNode.textContent.trim() : '';
      subEl.textContent = subNode ? subNode.textContent.trim() : '';
      countEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(reels.length).padStart(2, '0');

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';

      var p = vidEl.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    function close() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      vidEl.pause();
      vidEl.removeAttribute('src');
      vidEl.load();
    }

    reels.forEach(function (card, i) {
      var btn = card.querySelector('.sp-reel-trigger') || card;
      btn.addEventListener('click', function () { open(i); });
    });

    modal.querySelector('.sp-lb-close').addEventListener('click', close);
    modal.querySelector('.sp-lb-prev').addEventListener('click', function () { open(cur - 1); });
    modal.querySelector('.sp-lb-next').addEventListener('click', function () { open(cur + 1); });
    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });

    var vmTouchX = null;
    modal.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) vmTouchX = e.touches[0].clientX;
    }, { passive: true });
    modal.addEventListener('touchend', function (e) {
      if (vmTouchX === null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - vmTouchX;
      vmTouchX = null;
      if (Math.abs(dx) > 54 && reels.length > 1) {
        open(dx > 0 ? cur - 1 : cur + 1);
      }
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') open(cur - 1);
      else if (e.key === 'ArrowRight') open(cur + 1);
    });
  }

  function initRacingLog() {
    var root = document.getElementById('racingLogRoot');
    if (!root || !window.SPORTS_ARCHIVE || !window.SPORTS_ARCHIVE.racing) return;
    var sessions = window.SPORTS_ARCHIVE.racing.sessions || [];
    if (!sessions.length) return;

    function pick(val, lang) {
      if (val && typeof val === 'object') return val[lang] || val.zh || '';
      return val || '';
    }

    function render() {
      var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
      var labels = {
        zh:   { modLbl: '全日科目 · 含表演圈', hotLbl: '厂队赛车实乘表演圈', carsK: '车型矩阵', modsK: '完成科目' },
        hant: { modLbl: '全日科目 · 含表演圈', hotLbl: '廠隊賽車實乘表演圈', carsK: '車型矩陣', modsK: '完成科目' },
        en:   { modLbl: 'Full-Day Modules + Hot Lap', hotLbl: 'Factory Race Car Hot Lap', carsK: 'Fleet', modsK: 'Modules' }
      }[lang] || { modLbl: '全日科目 · 含表演圈', hotLbl: '厂队赛车实乘表演圈', carsK: '车型矩阵', modsK: '完成科目' };

      root.className = 'sp-session-list';
      root.innerHTML = sessions.map(function (s) {
        var mods = pick(s.modules, lang);
        var cars = s.cars || [];
        return (
          '<article class="sp-session-card">' +
            '<div class="sp-session-head">' +
              '<span class="sp-session-eyebrow">' + (s.date || '') + ' · ' + pick(s.group, lang) + '</span>' +
              '<span class="sp-session-sub">' + pick(s.track, lang) + '</span>' +
              '<h3 class="sp-session-title">' + pick(s.event, lang) + '</h3>' +
            '</div>' +
            '<div class="sp-telemetry">' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val is-accent">' + (s.simLap || '-') + '</div>' +
                '<div class="sp-tele-lbl">' + pick(s.simRank, lang) + '</div>' +
              '</div>' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val">' + (s.moduleCount || '-') + '</div>' +
                '<div class="sp-tele-lbl">' + labels.modLbl + '</div>' +
              '</div>' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val">' + (s.hotLapCar || '-') + '</div>' +
                '<div class="sp-tele-lbl">' + labels.hotLbl + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="sp-spec-rows">' +
              '<div class="sp-spec-row">' +
                '<span class="sp-spec-k">' + labels.carsK + '</span>' +
                '<div class="sp-chips">' + cars.map(function (c) { return '<span class="sp-chip">' + c + '</span>'; }).join('') + '</div>' +
              '</div>' +
              '<div class="sp-spec-row">' +
                '<span class="sp-spec-k">' + labels.modsK + '</span>' +
                '<div class="sp-chips">' + (Array.isArray(mods) ? mods : []).map(function (m) { return '<span class="sp-chip">' + m + '</span>'; }).join('') + '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    render();
    document.addEventListener('langchange', render);
  }

  function initSkiingLog() {
    var root = document.getElementById('skiingLogRoot');
    if (!root || !window.SPORTS_ARCHIVE || !window.SPORTS_ARCHIVE.skiing) return;
    var trips = window.SPORTS_ARCHIVE.skiing.trips || [];
    if (!trips.length) return;

    function pick(val, lang) {
      if (val && typeof val === 'object') return val[lang] || val.zh || '';
      return val || '';
    }

    function render() {
      var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
      var labels = {
        zh:   { gearK: '装备与时段', hlK: '行程亮点' },
        hant: { gearK: '裝備與時段', hlK: '行程亮點' },
        en:   { gearK: 'Setup', hlK: 'Highlights' }
      }[lang] || { gearK: '装备与时段', hlK: '行程亮点' };

      root.className = 'sp-session-list';
      root.innerHTML = trips.map(function (t) {
        var gear = pick(t.gear, lang);
        var hls = pick(t.highlights, lang);
        return (
          '<article class="sp-session-card">' +
            '<div class="sp-session-head">' +
              '<span class="sp-session-eyebrow">' + (t.date || '') + ' · ' + pick(t.style, lang) + '</span>' +
              '<span class="sp-session-sub">' + pick(t.location, lang) + '</span>' +
              '<h3 class="sp-session-title">' + pick(t.resort, lang) + '</h3>' +
            '</div>' +
            '<div class="sp-telemetry">' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val is-accent">' + pick(t.m1Val, lang) + '</div>' +
                '<div class="sp-tele-lbl">' + pick(t.m1Lbl, lang) + '</div>' +
              '</div>' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val">' + pick(t.m2Val, lang) + '</div>' +
                '<div class="sp-tele-lbl">' + pick(t.m2Lbl, lang) + '</div>' +
              '</div>' +
              '<div class="sp-tele-cell">' +
                '<div class="sp-tele-val">' + pick(t.m3Val, lang) + '</div>' +
                '<div class="sp-tele-lbl">' + pick(t.m3Lbl, lang) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="sp-spec-rows">' +
              '<div class="sp-spec-row">' +
                '<span class="sp-spec-k">' + labels.gearK + '</span>' +
                '<div class="sp-chips">' + (Array.isArray(gear) ? gear : []).map(function (g) { return '<span class="sp-chip">' + g + '</span>'; }).join('') + '</div>' +
              '</div>' +
              '<div class="sp-spec-row">' +
                '<span class="sp-spec-k">' + labels.hlK + '</span>' +
                '<div class="sp-chips">' + (Array.isArray(hls) ? hls : []).map(function (h) { return '<span class="sp-chip">' + h + '</span>'; }).join('') + '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    render();
    document.addEventListener('langchange', render);
  }

  function initGalleryFilter() {
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-gallery-filter]'));
    var items = Array.prototype.slice.call(document.querySelectorAll('.sp-gallery [data-resort]'));
    if (!btns.length || !items.length) return;
    var summaryEl = document.getElementById('skiGallerySummary');
    var current = 'all';

    function updateSummary(shown) {
      if (!summaryEl) return;
      var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
      if (lang === 'en') summaryEl.textContent = shown + ' photos · Click to zoom';
      else if (lang === 'hant') summaryEl.textContent = '顯示 ' + shown + ' 張實拍 · 點擊可全螢幕檢視';
      else summaryEl.textContent = '显示 ' + shown + ' 张实拍 · 点击可全屏查看';
    }

    function apply(filterVal) {
      current = filterVal || 'all';
      var shown = 0;
      items.forEach(function (el) {
        var match = current === 'all' || el.getAttribute('data-resort') === current;
        el.classList.toggle('is-hidden', !match);
        if (match) {
          el.classList.add('is-in');
          shown++;
        }
      });
      btns.forEach(function (b) {
        var active = b.getAttribute('data-gallery-filter') === current;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateSummary(shown);
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        apply(btn.getAttribute('data-gallery-filter'));
      });
    });

    apply('all');
    document.addEventListener('langchange', function () {
      var shown = items.filter(function (el) { return !el.classList.contains('is-hidden'); }).length;
      updateSummary(shown);
    });
  }

  function initGolfLedger() {
    var root = document.getElementById('golfLedgerRoot');
    if (!root || !window.SPORTS_ARCHIVE) return;
    var rounds = (window.SPORTS_ARCHIVE.golf && window.SPORTS_ARCHIVE.golf.rounds) || [];
    var currentYear = 'all';
    var tabs = document.querySelectorAll('[data-golf-year]');
    var summaryEl = document.getElementById('golfLedgerSummary');

    function render() {
      var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
      var filtered = currentYear === 'all'
        ? rounds
        : rounds.filter(function (r) { return String(r.year || (r.date || '').slice(0, 4)) === currentYear; });

      if (!filtered.length) {
        var emptyMsg = {
          zh: '2025–2026 记分卡待补充。',
          hant: '2025–2026 記分卡待補充。',
          en: '2025–2026 scorecards pending.'
        };
        root.innerHTML = '<div class="sp-empty">' + (emptyMsg[lang] || emptyMsg.zh) + '</div>';
        if (summaryEl) {
          summaryEl.textContent = lang === 'en' ? 'Avg ~110 / 18 holes' : (lang === 'hant' ? '18 洞場均約 110 桿' : '18 洞场均约 110 杆');
        }
        return;
      }

      var scores = filtered.map(function (r) { return Number(r.score) || 0; }).filter(Boolean);
      var avg = scores.length ? Math.round(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) : 110;
      var best = scores.length ? Math.min.apply(null, scores) : '-';
      if (summaryEl) {
        summaryEl.textContent = lang === 'en'
          ? (filtered.length + ' rounds · Avg ' + avg + ' · Best ' + best)
          : (filtered.length + ' 场 · 均值 ' + avg + ' · 最佳 ' + best);
      }

      var th = lang === 'en'
        ? ['Date', 'Course', 'Score', 'Notes']
        : (lang === 'hant' ? ['日期', '球場', '18 洞桿數', '備註'] : ['日期', '球场', '18 洞杆数', '备注']);

      root.innerHTML =
        '<table class="sp-table"><thead><tr><th>' + th[0] + '</th><th>' + th[1] + '</th><th>' + th[2] + '</th><th>' + th[3] + '</th></tr></thead><tbody>' +
        filtered.map(function (r) {
          return '<tr><td class="num">' + (r.date || '') + '</td><td>' + (r.course || '') + '</td><td class="num">' + (r.score || '') + '</td><td>' + (r.note || '') + '</td></tr>';
        }).join('') +
        '</tbody></table>';
    }

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentYear = btn.getAttribute('data-golf-year') || 'all';
        tabs.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        render();
      });
    });

    render();
    document.addEventListener('langchange', render);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var lang = window.Prefs ? (Prefs.get('lang') || 'zh') : 'zh';
    applySubNav(lang);
    document.addEventListener('langchange', function (e) {
      if (e.detail && e.detail.lang) applySubNav(e.detail.lang);
    });

    var targets = document.querySelectorAll('.rv, .rv-img');
    if (targets.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '0px 0px -20px 0px' });
      targets.forEach(function (el) { io.observe(el); });
    } else {
      targets.forEach(function (el) { el.classList.add('is-in'); });
    }

    initHeroVideo();
    initLightbox();
    initVideoModal();
    initRacingLog();
    initSkiingLog();
    initGalleryFilter();
    initGolfLedger();
  });
})();
