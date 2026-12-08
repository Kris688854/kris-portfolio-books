(() => {
  'use strict';
  const books = window.portfolioCollections;
  const openingSlots = [
    [-.66,-1], [.66,-1],
    [-1.32,0], [0,0], [1.32,0],
    [-.66,1], [.66,1]
  ];
  const el = id => document.getElementById(id);
  const wall = el('wall');
  const indexPanel = el('index');
  const directory = el('directory');
  const detail = el('detail');
  const intro = el('intro');
  const smallMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const number = value => String(value).padStart(3, '0');
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const introLines = '我把作品整理成册，陈列在这里。\n你可以从任意一张封面开始翻阅。';
  let generation = 0;
  let animations = [];
  let lastBook = '';
  let returnHash = '#collections';
  let wallCentered = false;
  let mediaSession;
  let lastPlayRequest = 0;

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text) item.textContent = text;
    return item;
  }
  function picture(book) {
    const image = node('img');
    image.src = book.cover;
    image.alt = book.coverAlt || '';
    image.draggable = false;
    return image;
  }
  function bookLink(book, index, grid) {
    const link = node('a', grid ? 'tile' : 'entry');
    link.href = '#collection/' + book.id;
    link.id = (grid ? 'tile-' : 'entry-') + book.id;
    link.setAttribute('aria-label', '打开第 ' + (index + 1) + ' 册《' + book.title + '》');
    const serial = node('span', 'number', number(index + 1) + '.');
    const title = node('span', 'tile-title', grid ? (book.shortTitle || book.title) : book.title);
    const image = picture(book);
    if (grid) {
      link.draggable = false;
      const label = node('div', 'tile-label');
      label.append(serial, title);
      link.append(label, image);
    } else {
      image.alt = '';
      link.append(serial, title, image);
    }
    return link;
  }
  let group;
  books.forEach((book, index) => {
    if (index % openingSlots.length === 0) {
      group = node('div', 'wall-group');
      el('world').append(group);
    }
    group.append(bookLink(book, index, true));
    const row = node('li');
    row.append(bookLink(book, index, false));
    directory.append(row);
  });

  const directoryObserver = window.IntersectionObserver && new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, {root: indexPanel});

  function revealDirectory() {
    if (!directoryObserver || smallMotion.matches) return;
    indexPanel.classList.add('reveal-names');
    for (const row of directory.children) {
      row.classList.remove('in-view');
      row.style.setProperty('--entry-delay', Math.floor(Math.random() * 440) + 'ms');
      directoryObserver.observe(row);
    }
  }

  function externalLink(link) {
    const action = node('a', 'project-link', link.label);
    action.href = link.href;
    action.target = '_blank';
    action.rel = 'noopener noreferrer';
    return action;
  }

  function filmPlayer(media) {
    const signal = mediaSession.signal;
    const player = node('div', 'case-player');
    const video = node('video');
    video.playsInline = true;
    video.preload = 'none';
    video.poster = media.poster;
    video.setAttribute('aria-label', media.alt);
    const track = node('track');
    track.kind = 'captions';
    track.srclang = 'zh-CN';
    track.label = '简体中文';
    track.src = media.captions;
    track.default = Boolean(media.defaultCaptions);
    video.append(track);
    const controls = node('div', 'film-controls');
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', media.alt + '播放控制');
    controls.hidden = true;
    const play = node('button', '', '播放');
    const mute = node('button', '', '静音');
    const expand = node('button', '', '全屏');
    for (const control of [play, mute, expand]) control.type = 'button';
    const time = node('span', 'film-time');
    const seek = node('input', 'film-seek');
    seek.type = 'range';
    seek.min = '0';
    seek.step = '0.1';
    seek.value = '0';
    seek.setAttribute('aria-label', '播放进度');
    const clock = value => Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2, '0');
    function updateTime() {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      seek.disabled = !duration;
      seek.max = String(duration);
      seek.value = String(video.currentTime);
      time.textContent = clock(video.currentTime) + ' / ' + clock(duration);
      seek.setAttribute('aria-valuetext', time.textContent);
    }
    function togglePlayback() {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    }
    play.addEventListener('click', togglePlayback);
    video.addEventListener('click', togglePlayback);
    video.addEventListener('play', () => { play.textContent = '暂停'; });
    video.addEventListener('pause', () => { play.textContent = '播放'; });
    video.addEventListener('ended', () => { play.textContent = '重播'; });
    video.addEventListener('durationchange', updateTime);
    video.addEventListener('timeupdate', updateTime);
    seek.addEventListener('input', () => { video.currentTime = Number(seek.value); });
    mute.addEventListener('click', () => { video.muted = !video.muted; });
    video.addEventListener('volumechange', () => { mute.textContent = video.muted ? '取消静音' : '静音'; });
    function updateFullscreen() {
      expand.textContent = document.fullscreenElement === player || player.classList.contains('film-expanded') ? '退出全屏' : '全屏';
    }
    expand.addEventListener('click', async () => {
      if (document.fullscreenElement === player) await document.exitFullscreen();
      else if (player.classList.contains('film-expanded')) player.classList.remove('film-expanded');
      else {
        try {
          if (document.fullscreenEnabled) await player.requestFullscreen();
          else player.classList.add('film-expanded');
        } catch { player.classList.add('film-expanded'); }
      }
      updateFullscreen();
    });
    document.addEventListener('fullscreenchange', updateFullscreen, {signal});
    player.addEventListener('keydown', event => {
      if (event.key === 'Escape' && player.classList.contains('film-expanded')) {
        event.stopPropagation();
        player.classList.remove('film-expanded');
        updateFullscreen();
        expand.focus();
      }
    });
    updateTime();
    controls.append(play, time, seek, mute, expand);
    const button = node('button', 'film-start');
    button.type = 'button';
    button.setAttribute('aria-label', '播放' + media.alt);
    const label = node('span', '', '播放');
    label.setAttribute('aria-live', 'polite');
    button.append(label);
    button.addEventListener('click', async () => {
      const request = ++lastPlayRequest;
      label.textContent = '正在载入…';
      // Sites returns whole files for Range requests. A local Blob makes all frames seekable.
      try {
        const response = await fetch(media.src, {signal});
        if (!response.ok) throw new Error('Video HTTP ' + response.status);
        const file = await response.blob();
        if (signal.aborted) return;
        const url = URL.createObjectURL(file);
        signal.addEventListener('abort', () => URL.revokeObjectURL(url), {once:true});
        video.src = url;
      } catch {
        if (signal.aborted) return;
        video.src = media.src;
      }
      controls.hidden = false;
      if (document.activeElement === button) play.focus({preventScroll:true});
      button.hidden = true;
      if (request === lastPlayRequest) video.play().catch(() => { /* Native controls allow another tap. */ });
    }, {once:true});
    player.append(video, button, controls);
    return player;
  }

  function renderMedia(media) {
    const isFilm = media.type === 'video';
    const figure = node('figure', isFilm ? 'case-film' : 'evidence-image');
    if (isFilm) figure.append(filmPlayer(media));
    else {
      const image = node('img');
      image.src = media.src;
      image.alt = media.alt || '';
      image.loading = 'lazy';
      figure.append(image);
    }
    const caption = node('figcaption', '', media.caption);
    if (!isFilm) {
      const original = externalLink({label:'查看原图', href:media.original || media.src});
      original.setAttribute('aria-label', '查看原图 · ' + media.alt);
      caption.append(original);
    }
    if (caption.hasChildNodes()) figure.append(caption);
    return figure;
  }

  function renderComparison(comparison, title) {
    const table = node('table', 'case-comparison');
    table.append(node('caption', 'sr', title));
    const header = table.createTHead().insertRow();
    for (const label of comparison.headers) {
      const cell = node('th', '', label);
      cell.scope = 'col';
      header.append(cell);
    }
    const body = table.createTBody();
    for (const [subject, ...values] of comparison.rows) {
      const row = body.insertRow();
      const cell = node('th', '', subject);
      cell.scope = 'row';
      row.append(cell);
      for (const value of values) row.append(node('td', '', value));
    }
    return table;
  }

  function renderProject(project) {
    const article = node('article', 'project');
    article.append(node('h2', '', project.title));
    if (project.description) article.append(node('p', '', project.description));
    if (project.evidenceLayout) {
      const gallery = node('div', 'evidence-sequence ' + project.evidenceLayout);
      for (const media of project.media) gallery.append(renderMedia(media));
      article.append(gallery);
    } else {
      for (const media of project.media || []) article.append(renderMedia(media));
    }
    if (project.comparison) article.append(renderComparison(project.comparison, project.title));
    if (project.facts) {
      const facts = node('dl', 'case-facts');
      for (const [label, value] of project.facts) {
        const fact = node('div');
        fact.append(node('dt', '', label), node('dd', '', value));
        facts.append(fact);
      }
      article.append(facts);
    }
    for (const link of project.links || []) {
      article.append(externalLink(link));
    }
    return article;
  }

  function renderBook(book, index) {
    mediaSession?.abort();
    mediaSession = new AbortController();
    const layout = node('div', book.intro ? 'book-layout case-book' : 'book-layout');
    const notes = node('div', 'book-notes');
    const title = node('h1', '', book.title);
    title.id = 'book-title';
    title.tabIndex = -1;
    notes.append(node('p', 'micro', '分册 ' + number(index + 1)), title);
    if (book.summary) notes.append(node('p', 'summary', book.summary));
    if (book.link) notes.append(externalLink(book.link));
    layout.append(notes);
    if (book.intro) {
      layout.append(renderMedia(book.intro));
    } else {
      const figure = node('figure', 'book-figure');
      figure.append(picture(book));
      const meta = node('div', 'book-meta');
      if (book.projects.length) meta.append(node('p', 'micro', '收录内容'), node('p', '', book.projects.length + ' 项'));
      meta.append(node('p', 'micro', '分册编号'), node('p', '', number(index + 1) + ' / ' + number(books.length)));
      layout.append(figure, meta);
    }
    book.projects.forEach(project => layout.append(renderProject(project)));
    detail.replaceChildren(layout);
    detail.scrollTop = 0;
  }

  function centerWall() {
    const top = parseFloat(getComputedStyle(el('world')).paddingTop);
    wall.scrollTo((wall.scrollWidth - wall.clientWidth) / 2, top);
  }
  function show(scene) {
    if (scene !== 'book' && !detail.hidden) {
      for (const video of detail.querySelectorAll('video')) video.pause();
      mediaSession?.abort();
    }
    if (scene !== 'wall') {
      stopGlide();
      releaseDrag();
    }
    document.body.dataset.scene = scene;
    intro.hidden = scene !== 'intro';
    wall.hidden = scene !== 'wall' && scene !== 'intro';
    wall.inert = scene === 'intro';
    indexPanel.hidden = scene !== 'index';
    if (indexPanel.hidden) {
      directoryObserver?.disconnect();
      indexPanel.classList.remove('reveal-names');
    }
    detail.hidden = scene !== 'book';
    el('topbar').inert = el('foot').inert = scene === 'intro';
    for (const [id, active] of [['wall-link', scene === 'wall'], ['index-link', scene === 'index']]) {
      if (active) el(id).setAttribute('aria-current','page');
      else el(id).removeAttribute('aria-current');
    }
    const replay = el('replay');
    replay.textContent = scene === 'book' ? '关闭分册' : '重看开场';
    replay.href = scene === 'book' ? returnHash : '#cover';
    el('edition').textContent = '共 ' + number(books.length) + ' 册';
    el('hint').textContent = scene === 'wall' ? '点选封面入册' : scene === 'index' ? '点选册名入册' : '';
    if (!wall.hidden && !wallCentered) {
      centerWall();
      wallCentered = true;
    }
  }
  function cancelIntro() {
    generation++;
    animations.forEach(animation => animation.cancel());
    animations = [];
  }
  function finishIntro() {
    if (document.body.dataset.scene !== 'intro') return;
    cancelIntro();
    history.replaceState(null, '', '#collections');
    show('wall');
    wall.focus({preventScroll:true});
  }

  // Animate the actual links to their measured wall positions, including on a narrow screen.
  function gatherAndSpread() {
    const links = [...wall.querySelectorAll('.tile')].slice(0, openingSlots.length);
    const unit = Math.min(70, innerWidth * .087, innerHeight * .095);
    const centerX = innerWidth / 2;
    const centerY = innerHeight * .47;
    const travel = Math.min(innerWidth, innerHeight) * .32;
    return links.map((tile, i) => {
      const bounds = tile.getBoundingClientRect();
      const scale = unit / bounds.width;
      const [x, y] = openingSlots[i];
      const dx = centerX + x * unit - (bounds.left + bounds.width / 2);
      const dy = centerY + y * unit * 1.2 - (bounds.top + bounds.height / 2);
      const angle = (i / links.length) * Math.PI * 2 - Math.PI / 2;
      const transform = (left, top, size) => 'translate(' + left + 'px,' + top + 'px) scale(' + size + ')';
      const cluster = transform(dx, dy, scale);
      return tile.animate([
        {transform:transform(dx + Math.cos(angle)*travel,dy + Math.sin(angle)*travel, scale*.45), opacity:0, offset:0, easing:'cubic-bezier(.15,.72,.26,1)'},
        {transform:cluster, opacity:1, offset:.32},
        {transform:cluster, opacity:1, offset:.49, easing:'cubic-bezier(.46,.02,.18,1)'},
        {transform:'translate(0,0) scale(1)', opacity:1, offset:1}
      ], {duration:2020, delay:i*35, fill:'both'});
    });
  }
  async function playIntro() {
    cancelIntro();
    const ticket = generation;
    document.body.dataset.phase = 'text';
    document.title = '个人作品集';
    show('intro');
    centerWall();
    const total = number(books.length);
    const counter = el('intro-counter');
    const typed = el('typed');
    const typeCount = introLines.length;
    // The counter reports how many covers have finished loading locally.
    const loaded = new Set();
    counter.textContent = number(0) + ' / ' + total;
    [...wall.querySelectorAll('.tile img')].forEach((image, i) => {
      const ready = () => {
        if (ticket !== generation || !image.naturalWidth) return;
        loaded.add(i);
        counter.textContent = number(loaded.size) + ' / ' + total;
      };
      if (image.complete) ready(); else image.addEventListener('load',ready,{once:true});
    });
    if (smallMotion.matches || !Element.prototype.animate) {
      typed.textContent = introLines;
      return;
    }
    typed.textContent = '';
    await sleep(140);
    for (let i=1; i<=typeCount; i++) {
      if (ticket !== generation || document.body.dataset.phase !== 'text') return;
      typed.textContent = introLines.slice(0,i);
      await sleep(introLines[i-1] === '\n' ? 160 : 55);
    }
  }

  async function enterWall() {
    if (document.body.dataset.scene !== 'intro' || document.body.dataset.phase !== 'text') return;
    if (smallMotion.matches || !Element.prototype.animate) {
      finishIntro();
      return;
    }
    const ticket = generation;
    document.body.dataset.phase = 'pictures';
    animations = gatherAndSpread();
    await Promise.allSettled(animations.map(animation => animation.finished));
    if (ticket === generation) finishIntro();
  }

  function focusReturn(scene, bookId) {
    const item = el((scene === 'index' ? 'entry-' : 'tile-') + bookId);
    if (!item) return;
    item.focus({preventScroll:true});
    const rect = item.getBoundingClientRect();
    const viewport = (scene === 'index' ? el('index') : wall).getBoundingClientRect();
    if (rect.top < viewport.top || rect.bottom > viewport.bottom || rect.left < 0 || rect.right > innerWidth) {
      item.scrollIntoView({block:'nearest', inline:'nearest'});
    }
  }
  function route() {
    const previous = document.body.dataset.scene;
    const hash = location.hash;
    cancelIntro();
    if (!hash || hash === '#cover') {
      playIntro();
      return;
    }
    const prefix = '#collection/';
    const bookIndex = hash.startsWith(prefix) ? books.findIndex(book => book.id === hash.slice(prefix.length)) : -1;
    if (bookIndex >= 0) {
      if (previous === 'index' || previous === 'wall') {
        returnHash = previous === 'index' ? '#index' : '#collections';
        history.replaceState({returnHash}, '', hash);
      } else returnHash = history.state?.returnHash === '#index' ? '#index' : '#collections';
      const book = books[bookIndex];
      lastBook = book.id;
      renderBook(book, bookIndex);
      show('book');
      document.title = book.title + ' · 个人作品集';
      el('book-title').focus({preventScroll:true});
      return;
    }
    const scene = hash === '#index' ? 'index' : 'wall';
    show(scene);
    if (scene === 'index' && !(previous === 'book' && returnHash === '#index')) revealDirectory();
    document.title = (scene === 'index' ? '分册目录' : '作品墙') + ' · 个人作品集';
    if (previous === 'book') focusReturn(scene,lastBook);
    else (scene === 'index' ? el('index-heading') : wall).focus({preventScroll:true});
  }

  // Hover and release glide share the wall's native scroll position with drag and touch.
  let glide = null;
  let glideFrame = 0;
  let drag = null;
  let suppressClick = false;
  function stopGlide() {
    cancelAnimationFrame(glideFrame);
    glideFrame = 0;
    glide = null;
  }
  function stepGlide(now) {
    const amount = 1 - Math.exp(-Math.max(0, now - glide.time) / 90);
    glide.time = now;
    glide.x += (glide.toX - glide.x) * amount;
    glide.y += (glide.toY - glide.y) * amount;
    if (Math.hypot(glide.toX - glide.x, glide.toY - glide.y) < .7) {
      wall.scrollTo(glide.toX, glide.toY);
      stopGlide();
      return;
    }
    wall.scrollTo(glide.x, glide.y);
    glideFrame = requestAnimationFrame(stepGlide);
  }
  function glideTo(x, y) {
    if (!glide) {
      glide = {x: wall.scrollLeft, y: wall.scrollTop, time: performance.now()};
      glideFrame = requestAnimationFrame(stepGlide);
    }
    glide.toX = Math.max(0, Math.min(x, wall.scrollWidth - wall.clientWidth));
    glide.toY = Math.max(0, Math.min(y, wall.scrollHeight - wall.clientHeight));
  }
  wall.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || event.buttons || drag || smallMotion.matches || wall.inert) return;
    if (event.target.closest('.tile')) {
      stopGlide();
      return;
    }
    if (!event.movementX && !event.movementY) return;
    glideTo((glide?.toX ?? wall.scrollLeft) + event.movementX * .2,
            (glide?.toY ?? wall.scrollTop) + event.movementY * .2);
  });
  wall.addEventListener('pointerdown', event => {
    stopGlide();
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick = false;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp, vx:0, vy:0, active:false};
  });
  window.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.active && Math.hypot(dx,dy) > 6) {
      drag.active = true;
      wall.setPointerCapture(event.pointerId);
      wall.classList.add('dragging');
    }
    if (!drag.active) return;
    const left = wall.scrollLeft;
    const top = wall.scrollTop;
    wall.scrollBy(-dx, -dy);
    const elapsed = Math.max(8, event.timeStamp - drag.time);
    drag.vx = .3 * drag.vx + .7 * (wall.scrollLeft - left) / elapsed;
    drag.vy = .3 * drag.vy + .7 * (wall.scrollTop - top) / elapsed;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.time = event.timeStamp;
  });
  function releaseDrag(event) {
    if (!drag || (event?.pointerId != null && event.pointerId !== drag.id)) return;
    suppressClick = drag.active;
    if (drag.active && event?.type === 'pointerup' && event.timeStamp - drag.time < 90 && !smallMotion.matches) {
      const coast = 110 / Math.max(1, Math.hypot(drag.vx, drag.vy));
      glideTo(wall.scrollLeft + drag.vx * coast, wall.scrollTop + drag.vy * coast);
    }
    if (wall.hasPointerCapture(drag.id)) wall.releasePointerCapture(drag.id);
    drag = null;
    wall.classList.remove('dragging');
  }
  window.addEventListener('pointerup',releaseDrag);
  window.addEventListener('pointercancel',releaseDrag);
  wall.addEventListener('lostpointercapture',releaseDrag);
  window.addEventListener('blur', () => { stopGlide(); releaseDrag(); });
  wall.addEventListener('wheel', stopGlide, {passive:true});
  wall.addEventListener('keydown', stopGlide);
  wall.addEventListener('click', event => {
    if (suppressClick && event.detail !== 0) { event.preventDefault(); suppressClick = false; }
  },true);
  el('enter-wall').addEventListener('click',enterWall);
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.dataset.scene === 'book' && !document.fullscreenElement) location.hash = returnHash;
  });
  smallMotion.addEventListener('change', () => {
    stopGlide();
    if (!smallMotion.matches || document.body.dataset.scene !== 'intro') return;
    if (document.body.dataset.phase === 'pictures') finishIntro();
    else playIntro();
  });
  window.addEventListener('resize', () => {
    stopGlide();
    if (document.body.dataset.scene === 'intro' && document.body.dataset.phase === 'pictures') finishIntro();
  });
  matchMedia('(max-width: 840px)').addEventListener('change', () => {
    if (wall.hidden) wallCentered = false;
    else centerWall();
  });
  window.addEventListener('hashchange',route);
  detail.addEventListener('play', event => {
    for (const video of detail.querySelectorAll('video')) {
      if (video !== event.target && !video.paused) video.pause();
    }
  }, true);
  // Old wall preview links open at the cover. In-page navigation still uses #collections.
  if (location.hash === '#collections') history.replaceState(null, '', '#cover');
  route();
})();
