/* ==========================================================================
   李帅 · AIGC 创作作品集交互控制器
   功能：影片分类筛选、影院放映室（多版本视频切换 + 音频试听 + 剧照浏览）、
        概念画廊筛选与高清灯箱（支持键盘左右翻页与 ESC 关闭）
   ========================================================================== */
(function (global) {
  "use strict";

  var Data = global.PortfolioData;
  if (!Data) return;

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 移动端折叠导航 */
  function initMenu() {
    var btn = document.getElementById("menu-btn");
    var nav = document.getElementById("nav-links");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) nav.classList.remove("open");
    });
  }

  /* ========================================================================
     1. 核心影像作品渲染与筛选
     ======================================================================== */
  var activeFilmCat = "全部";

  function renderFilms() {
    var grid = document.getElementById("films-grid");
    if (!grid) return;

    var list = Data.films.filter(function (f) {
      return activeFilmCat === "全部" || f.category === activeFilmCat;
    });

    grid.innerHTML = list.map(function (f) {
      return (
        '<article class="film-card">' +
          '<div class="film-poster" data-open-film="' + esc(f.id) + '">' +
            '<img src="' + esc(f.poster) + '" alt="' + esc(f.title) + '">' +
            '<div class="film-poster-bar">' +
              '<span class="duration-pill num">' + esc(f.index) + ' · ' + esc(f.duration) + '</span>' +
              '<span class="play-pill">▶ 在线放映</span>' +
            '</div>' +
          '</div>' +
          '<div class="film-body">' +
            '<div class="film-meta">' +
              '<span class="cat-label">' + esc(f.category) + '</span>' +
              '<span class="spec-label num">' + esc(f.spec) + '</span>' +
            '</div>' +
            '<h3 class="film-title">' + esc(f.title) + '</h3>' +
            '<p class="film-desc">' + esc(f.summary) + '</p>' +
            '<div class="tag-row">' +
              f.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join("") +
            '</div>' +
            '<div class="film-actions">' +
              '<span class="spec-label num">完成时间 · ' + esc(f.date) + '</span>' +
              '<button type="button" class="btn btn-primary btn-sm" data-open-film="' + esc(f.id) + '">播放成片与拆解 →</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function initFilmFilters() {
    var tabs = document.getElementById("film-tabs");
    if (!tabs) return;
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeFilmCat = btn.getAttribute("data-cat");
      var all = tabs.querySelectorAll("[data-cat]");
      for (var i = 0; i < all.length; i++) all[i].classList.remove("active");
      btn.classList.add("active");
      renderFilms();
    });
  }

  /* ========================================================================
     2. 影院放映室模态框
     ======================================================================== */
  var cinemaModal = null;
  var activeVideoEl = null;

  function openFilmModal(filmId) {
    var film = null;
    for (var i = 0; i < Data.films.length; i++) {
      if (Data.films[i].id === filmId) { film = Data.films[i]; break; }
    }
    if (!film) return;

    cinemaModal = document.getElementById("cinema-modal");
    var titleEl = document.getElementById("cinema-title");
    var subEl = document.getElementById("cinema-sub");
    var bodyEl = document.getElementById("cinema-body");
    if (!cinemaModal || !bodyEl) return;

    titleEl.textContent = film.title;
    subEl.textContent = film.enTitle + " · " + film.spec;

    var variantsHtml = "";
    if (film.videos.length > 1) {
      variantsHtml =
        '<div class="variant-switcher" id="variant-switcher">' +
          '<span style="font-size:0.82rem;color:var(--ink-muted);margin-right:4px;">切换视频版本：</span>' +
          film.videos.map(function (v, idx) {
            return '<button type="button" class="btn btn-sm btn-ghost' + (idx === 0 ? " active" : "") + '" data-video-src="' + esc(v.src) + '">' + esc(v.label) + '</button>';
          }).join("") +
        '</div>';
    }

    var audioHtml = "";
    if (film.audio) {
      audioHtml =
        '<div class="audio-box">' +
          '<div><strong style="font-size:0.9rem;">' + esc(film.audio.label) + '</strong><div style="font-size:0.78rem;color:var(--ink-muted);">支持单独试听 AI 翻唱无损人声音轨</div></div>' +
          '<audio controls preload="metadata" src="' + esc(film.audio.src) + '"></audio>' +
        '</div>';
    }

    bodyEl.innerHTML =
      '<div class="video-stage">' +
        '<video id="cinema-video" controls preload="metadata" poster="' + esc(film.poster) + '" src="' + esc(film.videos[0].src) + '"></video>' +
      '</div>' +
      variantsHtml +
      audioHtml +
      '<div class="detail-cols">' +
        '<div class="detail-box">' +
          '<h4>创作亮点与叙事拆解</h4>' +
          '<p style="margin:0 0 12px;font-size:0.92rem;color:var(--ink-secondary);">' + esc(film.summary) + '</p>' +
          '<ul style="margin:0;padding-left:18px;color:var(--ink-secondary);font-size:0.88rem;display:grid;gap:8px;">' +
            film.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join("") +
          '</ul>' +
        '</div>' +
        '<div class="detail-box">' +
          '<h4>制作参数与工具链</h4>' +
          '<ul class="spec-rows">' +
            '<li><span style="color:var(--ink-muted)">作品类型</span><span>' + esc(film.category) + '</span></li>' +
            '<li><span style="color:var(--ink-muted)">成片时长</span><span class="num">' + esc(film.duration) + '</span></li>' +
            '<li><span style="color:var(--ink-muted)">技术规格</span><span class="num">' + esc(film.spec) + '</span></li>' +
            '<li><span style="color:var(--ink-muted)">核心工具</span><span style="text-align:right;max-width:65%;">' + esc(film.tools) + '</span></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:24px;">' +
        '<h4 style="margin:0 0 4px;font-size:0.96rem;color:var(--accent);">关键帧与角色资产剧照（点击放大）</h4>' +
        '<div class="stills-strip" id="cinema-stills">' +
          film.stills.map(function (s, idx) {
            return (
              '<div class="still-thumb" data-still-idx="' + idx + '" title="' + esc(s.caption) + '">' +
                '<img src="' + esc(s.src) + '" alt="' + esc(s.caption) + '">' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</div>';

    activeVideoEl = document.getElementById("cinema-video");

    var switcher = document.getElementById("variant-switcher");
    if (switcher && activeVideoEl) {
      switcher.addEventListener("click", function (e) {
        var b = e.target.closest("[data-video-src]");
        if (!b) return;
        var all = switcher.querySelectorAll("[data-video-src]");
        for (var j = 0; j < all.length; j++) all[j].classList.remove("active");
        b.classList.add("active");
        activeVideoEl.src = b.getAttribute("data-video-src");
        activeVideoEl.play().catch(function () {});
      });
    }

    var stillsWrap = document.getElementById("cinema-stills");
    if (stillsWrap) {
      stillsWrap.addEventListener("click", function (e) {
        var item = e.target.closest("[data-still-idx]");
        if (!item) return;
        var items = film.stills.map(function (s) {
          return { src: s.src, title: film.title, sub: s.caption, lightMat: false };
        });
        openLightbox(items, Number(item.getAttribute("data-still-idx")) || 0);
      });
    }

    cinemaModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeFilmModal() {
    if (!cinemaModal) return;
    if (activeVideoEl) {
      activeVideoEl.pause();
    }
    var audios = cinemaModal.querySelectorAll("audio");
    for (var i = 0; i < audios.length; i++) audios[i].pause();
    cinemaModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     3. 概念与角色画廊 + 高清灯箱
     ======================================================================== */
  var activeGalleryGroup = "全部";
  var currentGalleryList = [];

  function renderGallery() {
    var grid = document.getElementById("gallery-grid");
    if (!grid) return;

    currentGalleryList = Data.gallery.filter(function (g) {
      return activeGalleryGroup === "全部" || g.group === activeGalleryGroup;
    });

    grid.innerHTML = currentGalleryList.map(function (g, idx) {
      return (
        '<article class="gallery-item" data-gallery-idx="' + idx + '">' +
          '<div class="gallery-frame' + (g.lightMat ? " light-mat" : "") + '">' +
            '<img src="' + esc(g.src) + '" alt="' + esc(g.title) + '">' +
          '</div>' +
          '<div class="gallery-cap">' +
            '<div class="gallery-cap-title">' + esc(g.title) + '</div>' +
            '<div class="gallery-cap-sub">' + esc(g.sub) + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function initGalleryFilters() {
    var tabs = document.getElementById("gallery-tabs");
    if (!tabs) return;
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-group]");
      if (!btn) return;
      activeGalleryGroup = btn.getAttribute("data-group");
      var all = tabs.querySelectorAll("[data-group]");
      for (var i = 0; i < all.length; i++) all[i].classList.remove("active");
      btn.classList.add("active");
      renderGallery();
    });
  }

  var lbList = [];
  var lbIndex = 0;

  function updateLightboxView() {
    var item = lbList[lbIndex];
    if (!item) return;
    var wrap = document.getElementById("lb-img-wrap");
    var img = document.getElementById("lb-img");
    var title = document.getElementById("lb-title");
    var sub = document.getElementById("lb-sub");
    var counter = document.getElementById("lb-counter");
    if (wrap) wrap.classList.toggle("light-mat", !!item.lightMat);
    if (img) { img.src = item.src; img.alt = item.title; }
    if (title) title.textContent = item.title;
    if (sub) sub.textContent = item.sub;
    if (counter) counter.textContent = (lbIndex + 1) + " / " + lbList.length;
  }

  function openLightbox(items, startIndex) {
    lbList = items;
    lbIndex = startIndex || 0;
    updateLightboxView();
    var modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.add("open");
  }

  function closeLightbox() {
    var modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.remove("open");
  }

  /* ========================================================================
     全局事件与键盘快捷键
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    renderFilms();
    initFilmFilters();
    renderGallery();
    initGalleryFilters();

    document.addEventListener("click", function (e) {
      var filmTrigger = e.target.closest("[data-open-film]");
      if (filmTrigger) {
        openFilmModal(filmTrigger.getAttribute("data-open-film"));
        return;
      }
      var galleryTrigger = e.target.closest("[data-gallery-idx]");
      if (galleryTrigger) {
        openLightbox(currentGalleryList, Number(galleryTrigger.getAttribute("data-gallery-idx")) || 0);
        return;
      }
    });

    var closeCinemaBtn = document.getElementById("btn-close-cinema");
    var cinemaBackdrop = document.getElementById("cinema-modal");
    if (closeCinemaBtn) closeCinemaBtn.addEventListener("click", closeFilmModal);
    if (cinemaBackdrop) {
      cinemaBackdrop.addEventListener("click", function (e) {
        if (e.target === cinemaBackdrop) closeFilmModal();
      });
    }

    var lbClose = document.getElementById("lb-close");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    var lbBackdrop = document.getElementById("lightbox-modal");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; updateLightboxView(); });
    if (lbNext) lbNext.addEventListener("click", function () { lbIndex = (lbIndex + 1) % lbList.length; updateLightboxView(); });
    if (lbBackdrop) {
      lbBackdrop.addEventListener("click", function (e) {
        if (e.target === lbBackdrop) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      var lbOpen = lbBackdrop && lbBackdrop.classList.contains("open");
      if (lbOpen) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; updateLightboxView(); }
        else if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbList.length; updateLightboxView(); }
        return;
      }
      if (e.key === "Escape" && cinemaBackdrop && cinemaBackdrop.classList.contains("open")) {
        closeFilmModal();
      }
    });
  });
})(window);
