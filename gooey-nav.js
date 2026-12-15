/* ============================================================
   GooeyNav — Vanilla JS port of React Bits GooeyNav
   Gooey blob indicator with particle burst on click
   ============================================================ */
(function () {
  'use strict';

  var gooeyLinear = 'linear(0,0.068,0.19 2.7%,0.804 8.1%,1.037,1.199 13.2%,1.245,1.27 15.8%,1.274,1.272 17.4%,1.249 19.1%,0.996 28%,0.949,0.928 33.3%,0.926,0.933 36.8%,1.001 45.6%,1.013,1.019 50.8%,1.018 54.4%,1 63.1%,0.995 68%,1.001 85%,1)';

  window.GooeyNav = function (container, opts) {
    var items = opts.items || [];
    var animationTime = opts.animationTime || 600;
    var particleCount = opts.particleCount || 15;
    var particleDistances = opts.particleDistances || [90, 10];
    var particleR = opts.particleR || 100;
    var timeVariance = opts.timeVariance || 300;
    var colors = opts.colors || [1, 2, 3, 1, 2, 3, 1, 4];
    // 尚未完工的板块：导航置灰 + 小字「正在建设中」，不响应点击
    var BUILDING_HREF = /^\/(travel|photography|gaming)(\/|$)/i;
    var initialActiveIndex = opts.initialActiveIndex;
    if (initialActiveIndex === undefined || initialActiveIndex < 0) {
      // 按路径前缀判断当前板块（/music/ 、/travel/ …）
      var _path = location.pathname.replace(/\/index\.html$/, '/');
      items.forEach(function (item, i) {
        if (initialActiveIndex !== undefined) return;
        var href = item.href || '';
        if (href.charAt(0) !== '/') return;
        if (href === '/') {
          if (_path === '/' || _path === '') initialActiveIndex = i;
        } else {
          var normHref = href.replace(/\/+$/, '');
          var normPath = _path.replace(/\/+$/, '');
          if (normPath === normHref || normPath.indexOf(normHref + '/') === 0) {
            initialActiveIndex = i;
          }
        }
      });
      if (initialActiveIndex === undefined) initialActiveIndex = 0;
    }

    var activeIndex = initialActiveIndex;
    var navEl, filterEl, textEl;

    /* ---- helpers ---- */
    function noise(n) { return n / 2 - Math.random() * n; }

    function getXY(dist, idx, total) {
      var angle = ((360 + noise(8)) / total) * idx * (Math.PI / 180);
      return [dist * Math.cos(angle), dist * Math.sin(angle)];
    }

    function createParticle(i, t, d, r, colorsArr) {
      var rotate = noise(r / 10);
      return {
        start: getXY(d[0], particleCount - i, particleCount),
        end: getXY(d[1] + noise(7), particleCount - i, particleCount),
        time: t,
        scale: 1 + noise(0.2),
        color: colorsArr[Math.floor(Math.random() * colorsArr.length)],
        rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10
      };
    }

    function makeParticles(element) {
      var d = particleDistances;
      var r = particleR;
      var bubbleTime = animationTime * 2 + timeVariance;
      element.style.setProperty('--time', bubbleTime + 'ms');

      for (var i = 0; i < particleCount; i++) {
        var t = animationTime * 2 + noise(timeVariance * 2);
        var p = createParticle(i, t, d, r, colors);
        element.classList.remove('active');

        (function (pData) {
          setTimeout(function () {
            var particle = document.createElement('span');
            var point = document.createElement('span');
            particle.className = 'particle';
            particle.style.setProperty('--start-x', pData.start[0] + 'px');
            particle.style.setProperty('--start-y', pData.start[1] + 'px');
            particle.style.setProperty('--end-x', pData.end[0] + 'px');
            particle.style.setProperty('--end-y', pData.end[1] + 'px');
            particle.style.setProperty('--time', pData.time + 'ms');
            particle.style.setProperty('--scale', pData.scale);
            particle.style.setProperty('--color', 'var(--color-' + pData.color + ', white)');
            particle.style.setProperty('--rotate', pData.rotate + 'deg');

            point.className = 'point';
            particle.appendChild(point);
            element.appendChild(particle);
            requestAnimationFrame(function () {
              element.classList.add('active');
            });
            setTimeout(function () {
              try { element.removeChild(particle); } catch (e) {}
            }, pData.time);
          }, 30);
        })(p);
      }
    }

    function updateEffectPosition(el) {
      if (!container || !filterEl || !textEl) return;
      var cr = container.getBoundingClientRect();
      var pos = el.getBoundingClientRect();
      filterEl.style.left = (pos.x - cr.x) + 'px';
      filterEl.style.top = (pos.y - cr.y) + 'px';
      filterEl.style.width = pos.width + 'px';
      filterEl.style.height = pos.height + 'px';
      textEl.style.left = (pos.x - cr.x) + 'px';
      textEl.style.top = (pos.y - cr.y) + 'px';
      textEl.style.width = pos.width + 'px';
      textEl.style.height = pos.height + 'px';
      textEl.textContent = el.textContent;
    }

    function handleClick(liEl, idx) {
      if (activeIndex === idx) return;
      activeIndex = idx;

      // Update active class on all items
      var allLis = navEl.querySelectorAll('li');
      allLis.forEach(function (li, i) {
        li.classList.toggle('active', i === idx);
      });

      updateEffectPosition(liEl);

      // Remove existing particles
      if (filterEl) {
        filterEl.querySelectorAll('.particle').forEach(function (p) {
          filterEl.removeChild(p);
        });
      }
      if (textEl) {
        textEl.classList.remove('active');
        void textEl.offsetWidth; // force reflow
        textEl.classList.add('active');
      }
      if (filterEl) {
        makeParticles(filterEl);
      }
    }

    /* ---- build DOM ---- */
    container.className = 'gooey-nav-container';

    navEl = document.createElement('nav');
    var ul = document.createElement('ul');

    items.forEach(function (item, idx) {
      var li = document.createElement('li');
      li.className = idx === initialActiveIndex ? 'active' : '';
      var building = BUILDING_HREF.test(item.href || '');
      var a = document.createElement('a');
      a.href = item.href || '#';
      a.textContent = item.label;
      if (building) {
        li.className += ' nav-building';
        a.setAttribute('aria-disabled', 'true');
        a.setAttribute('tabindex', '-1');
      }
      a.addEventListener('click', function (e) {
        if (building) { e.preventDefault(); return; }
        // Update active state on click, but still navigate
        handleClick(li, idx);
      });
      li.appendChild(a);
      if (building) {
        var sub = document.createElement('span');
        sub.className = 'nav-sub';
        var _lang = (window.Prefs && window.Prefs.get('lang')) || (function(){ try { return localStorage.getItem('lang'); } catch(e){ return null; } })() || 'zh';
        sub.textContent = _lang === 'en' ? 'Building' : (_lang === 'hant' ? '建置中' : '构建中');
        li.appendChild(sub);
      }
      ul.appendChild(li);
    });

    navEl.appendChild(ul);
    container.appendChild(navEl);

    filterEl = document.createElement('span');
    filterEl.className = 'effect filter';
    container.appendChild(filterEl);

    textEl = document.createElement('span');
    textEl.className = 'effect text';
    container.appendChild(textEl);

    /* ---- initial position ---- */
    setTimeout(function () {
      var firstLi = navEl.querySelector('li');
      if (firstLi) {
        updateEffectPosition(firstLi);
        if (textEl) textEl.classList.add('active');
      }
    }, 10);

    /* ---- resize observer ---- */
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        var lis = navEl.querySelectorAll('li');
        if (lis[activeIndex]) {
          updateEffectPosition(lis[activeIndex]);
        }
      });
      ro.observe(container);
    }

    /* ---- mobile menu button + glass drawer (<= 900px) ---- */
    var navbarEl = container.closest('.navbar');
    var navRight = navbarEl ? navbarEl.querySelector('.nav-right') : null;
    var mobileBtn = null, mobileDrawer = null, mobileBackdrop = null;
    if (navbarEl && navRight && !navbarEl.classList.contains('music-navbar') && !navbarEl.querySelector('.mobile-menu-btn')) {
      mobileBtn = document.createElement('button');
      mobileBtn.type = 'button';
      mobileBtn.className = 'mobile-menu-btn';
      mobileBtn.setAttribute('aria-label', '打开导航菜单');
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.innerHTML = '<span class="mm-lines"><span></span><span></span><span></span></span>';
      navRight.appendChild(mobileBtn);

      mobileBackdrop = document.createElement('div');
      mobileBackdrop.className = 'mobile-nav-backdrop';
      mobileBackdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(mobileBackdrop);

      mobileDrawer = document.createElement('div');
      mobileDrawer.className = 'mobile-nav-drawer';
      mobileDrawer.setAttribute('role', 'navigation');
      mobileDrawer.setAttribute('aria-label', '主导航');
      var grid = document.createElement('div');
      grid.className = 'mobile-nav-grid';

      var drawerLinks = [];
      items.forEach(function (item, idx) {
        var building = BUILDING_HREF.test(item.href || '');
        var el = document.createElement(building ? 'span' : 'a');
        el.className = 'mobile-nav-item' + (idx === activeIndex ? ' active' : '') + (building ? ' is-building' : '');
        if (!building) {
          el.href = item.href || '#';
        } else {
          el.setAttribute('aria-disabled', 'true');
        }
        var labelSpan = document.createElement('span');
        labelSpan.className = 'mobile-nav-label';
        labelSpan.textContent = item.label;
        el.appendChild(labelSpan);

        var badgeSpan = null;
        if (building) {
          badgeSpan = document.createElement('span');
          badgeSpan.className = 'mobile-nav-badge';
          var _lang = (window.Prefs && window.Prefs.get('lang')) || (function(){ try { return localStorage.getItem('lang'); } catch(e){ return null; } })() || 'zh';
          badgeSpan.textContent = _lang === 'en' ? 'Soon' : (_lang === 'hant' ? '建置中' : '构建中');
          el.appendChild(badgeSpan);
        }
        if (!building) {
          el.addEventListener('click', function () { setDrawerOpen(false); });
        }
        grid.appendChild(el);
        drawerLinks.push({ el: el, label: labelSpan, badge: badgeSpan, building: building });
      });

      mobileDrawer.appendChild(grid);
      document.body.appendChild(mobileDrawer);

      function setDrawerOpen(open) {
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        mobileDrawer.classList.toggle('open', open);
        mobileBackdrop.classList.toggle('open', open);
        document.body.classList.toggle('nav-drawer-open', open);
      }

      mobileBtn.addEventListener('click', function () {
        var isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });
      mobileBackdrop.addEventListener('click', function () { setDrawerOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
      });

      function syncDrawerLabels() {
        var lang = (window.Prefs && window.Prefs.get('lang')) || 'zh';
        var navAnchors = navEl.querySelectorAll('ul li a');
        var subText = lang === 'en' ? 'Soon' : (lang === 'hant' ? '建置中' : '构建中');
        drawerLinks.forEach(function (entry, i) {
          if (navAnchors[i] && navAnchors[i].textContent) {
            entry.label.textContent = navAnchors[i].textContent;
          }
          if (entry.badge) entry.badge.textContent = subText;
        });
        mobileBtn.setAttribute('aria-label', lang === 'en' ? 'Toggle navigation menu' : (lang === 'hant' ? '切換導覽選單' : '打开导航菜单'));
      }

      document.addEventListener('langchange', function () {
        setTimeout(syncDrawerLabels, 30);
      });
      setTimeout(syncDrawerLabels, 120);
      setTimeout(syncDrawerLabels, 700);
    }

    return {
      setActive: function (idx) {
        var lis = navEl.querySelectorAll('li');
        if (lis[idx]) handleClick(lis[idx], idx);
      },
      destroy: function () {
        if (window.ResizeObserver) ro && ro.disconnect();
        if (mobileBtn && mobileBtn.parentNode) mobileBtn.parentNode.removeChild(mobileBtn);
        if (mobileDrawer && mobileDrawer.parentNode) mobileDrawer.parentNode.removeChild(mobileDrawer);
        if (mobileBackdrop && mobileBackdrop.parentNode) mobileBackdrop.parentNode.removeChild(mobileBackdrop);
      }
    };
  };
})();
