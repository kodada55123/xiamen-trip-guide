(function () {
  const DATA = window.TRIP_DATA;
  const days = DATA.days;
  const bookings = DATA.bookings;
  const checklist = DATA.checklist;
  const get = id => document.getElementById(id);

  const STORAGE_SAVED = 'jxq-2027-saved-v1';
  const STORAGE_CHECKS = 'jxq-2027-checks-v1';

  let saved = new Set();
  let checks = new Set();
  try {
    saved = new Set(JSON.parse(localStorage.getItem(STORAGE_SAVED) || '[]'));
    checks = new Set(JSON.parse(localStorage.getItem(STORAGE_CHECKS) || '[]'));
  } catch (e) {}

  function persist() {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify([...saved]));
      localStorage.setItem(STORAGE_CHECKS, JSON.stringify([...checks]));
    } catch (e) {
      announce('目前瀏覽器不允許寫入儲存空間，變更僅保留在本頁。');
    }
  }

  let view = 'trip';
  const todayIndex = () => days[currentDay()] ? currentDay() : 0;
  let dayIdx = todayIndex();
  let selectedStop = days[0].defaultSelect || 0;
  let stopFilter = 'all';
  let bookingFilter = 'all';

  function parseHash() {
    const h = location.hash;
    if (h === '#tickets') {
      view = 'tickets';
      return;
    }
    if (h === '#booking') {
      view = 'booking';
      return;
    }
    if (h === '#saved') {
      view = 'saved';
      return;
    }
    const m = /^#day([1-6])$/.exec(h);
    view = 'trip';
    dayIdx = m ? Number(m[1]) - 1 : todayIndex();
    selectedStop = days[dayIdx].defaultSelect || 0;
  }

  const stopKey = (d, i) => d + '-' + i;

  function pillClass(kind) {
    if (kind === 'must') return 'pill-must';
    if (kind === 'hot') return 'pill-hot';
    if (kind === 'core') return 'pill-core';
    if (kind === 'food') return 'pill-food';
    if (kind === 'night') return 'pill-night';
    if (kind === 'ok') return 'pill-ok';
    return 'pill-flex';
  }

  function mapLinksHtml(item) {
    const links = [];
    if (item.amapUrl) {
      links.push('<a href="' + item.amapUrl + '" target="_blank" rel="noopener">高德地圖直達</a>');
    } else if (item.region === 'cn' && item.query) {
      links.push('<a href="https://uri.amap.com/search?keyword=' + encodeURIComponent(item.query) + '" target="_blank" rel="noopener">高德地圖</a>');
    }
    if (item.query) {
      const label = item.region === 'cn' ? 'Google 地圖參考' : 'Google 地圖';
      links.push('<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.query) + '" target="_blank" rel="noopener">' + label + '</a>');
    }
    if (item.region === 'cn' && item.query) {
      links.push('<a href="https://map.baidu.com/search/' + encodeURIComponent(item.query) + '" target="_blank" rel="noopener">百度地圖</a>');
    }
    return links.join('');
  }

  function showingStop(i) {
    const s = days[dayIdx].stops[i];
    if (stopFilter === 'all') return true;
    if (stopFilter === 'must') return s.kind === 'must' || s.kind === 'core' || s.kind === 'hot';
    if (stopFilter === 'book') return s.kind === 'hot' || Boolean(s.warn && /預約|搶票|開搶|包場|鎖票|購票|船班|船票|訂票|車票|起售|名額|票價/.test(s.warn));
    if (stopFilter === 'flex') return s.kind === 'flex' || s.kind === 'food' || s.kind === 'night';
    return true;
  }

  function stopCardHtml(d, i, inSaved) {
    const s = days[d].stops[i];
    const k = stopKey(d, i);
    const fav = saved.has(k);
    const images = (stopPhotos[k] || []).map(id => {
      const photo = photos[id];
      return `<figure><img loading="lazy" src="${photo.src}" alt="${photo.title}"><figcaption>${photo.title} · ${photo.author}</figcaption></figure>`;
    }).join('');
    return `<article class="stop" data-row="${i}">
      <div class="clock">${inSaved ? days[d].date + ' · ' : ''}${s.time}</div>
      <details>
        <summary><span>${s.name}</span><small>${s.tag}</small></summary>
        ${images}
        <p>${s.note || ''}</p>
        <div class="stop-links">
          ${inSaved ? `<button data-jump="${i}" data-day="${d}">回當日行程</button>` : `<button data-select="${i}">在圖上看</button>`}
          ${mapLinksHtml(s)}
        </div>
      </details>
      <button type="button" class="star" data-save="${k}" aria-label="收藏 ${s.name}" aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
      ${s.warn ? `<p class="stop-warn">${s.warn}</p>` : ''}
    </article>`;
  }

  function recCardHtml(rec) {
    return (
      '<article class="rec-card">' +
      '<span class="stamp">' + rec.area + '</span>' +
      '<h3>' + rec.name + '</h3>' +
      '<p>' + rec.note + '</p>' +
      '<div class="rec-links">' + mapLinksHtml(rec) + '</div>' +
      '</article>'
    );
  }

  // Render Day Switcher
  get('days').innerHTML = days
    .map((d, i) => (
      '<a href="#day' + (i + 1) + '" class="day" data-day-tab="' + i + '">' +
      '<strong>' + d.date + '</strong><span>' + chapters[i][1] + '</span>' +
      '</a>'
    ))
    .join('');

  let tripMap;
  const route = get('route');
  function openMap(index) {
    if (!route.open) route.showModal();
    if (!tripMap) tripMap = window.createTripMap(get('trip-map'), get('reset-map'), selectStop);
    tripMap.render(days[dayIdx], showingStop);
    selectStop(index ?? selectedStop, index !== undefined);
    route.scrollTop = 0;
  }
  get('open-map').onclick = () => openMap();
  get('map-stops').onclick = event => {
    if (event.target.dataset.pin) selectStop(Number(event.target.dataset.pin),true);
  };

  function selectStop(i, pan) {
    if (i < 0 || !days[dayIdx].stops[i]) return;
    selectedStop = i;
    if (route.open) tripMap.select(i, pan !== false);
    get('map-stops').querySelectorAll('button').forEach(el => el.setAttribute('aria-pressed', Number(el.dataset.pin) === i));
    get('list').querySelectorAll('.stop').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.row) === i);
    });
    const s = days[dayIdx].stops[i];
    get('focus').innerHTML =
      '<div class="stop-meta"><span class="stamp">' + s.time + '</span><span class="pill ' + pillClass(s.kind) + '">' + s.tag + '</span></div>' +
      '<h3>' + (i + 1) + '. ' + s.name + '</h3>' +
      '<p>' + (s.note || '') + '</p>' +
      (s.warn ? '<div class="focus-tip">' + s.warn + '</div>' : '') +
      '<div class="focus-links">' + mapLinksHtml(s) + '</div>';
  }

  function renderTrip() {
    const d = days[dayIdx];
    Array.from(get('days').children).forEach((el, i) => {
      if (i === dayIdx) el.setAttribute('aria-current', 'date');
      else el.removeAttribute('aria-current');
    });

    const [id,,headline,story] = chapters[dayIdx];
    get('cover').src = photos[id].src;
    get('cover').alt = photos[id].title;
    get('caption').textContent = photos[id].title + '　/　' + photos[id].author;
    get('area').textContent = d.lunar + '　·　' + d.city;
    get('title').textContent = headline;
    get('dateline').textContent = '2 月 ' + (dayIdx+7) + ' 日　週' + d.weekday;
    refreshClock(dayIdx,days);
    get('stay-pill').textContent = d.stay;
    get('summary').textContent = story;
    get('route-heading').textContent = d.city + '路線圖';
    get('route-sub').textContent = d.routeSub;

    const filterOpts = [
      ['all', '全部行程'],
      ['must', '重點行程'],
      ['book', '訂票預約'],
      ['flex', '彈性行程']
    ];
    get('filters').innerHTML = filterOpts
      .map(([id, lbl]) => '<button type="button" data-filter="' + id + '" aria-pressed="' + (id === stopFilter) + '">' + lbl + '</button>')
      .join('');

    const visibleIndices = d.stops.map((_, i) => i).filter(showingStop);
    if (!visibleIndices.includes(selectedStop)) {
      selectedStop = visibleIndices.length ? visibleIndices[0] : 0;
    }

    get('list').innerHTML = visibleIndices.length
      ? visibleIndices.map(i => stopCardHtml(dayIdx, i, false)).join('')
      : '<p style="color:var(--muted);padding:16px 0;">這一天沒有符合此篩選條件的項目，請切回「全部行程」。</p>';

    get('food-list').innerHTML = (d.food || []).map(recCardHtml).join('');
    get('food').hidden = !(d.food && d.food.length);

    if (d.nightlife && d.nightlife.length) {
      get('nightlife').hidden = false;
      get('nightlife-list').innerHTML = d.nightlife.map(recCardHtml).join('');
    } else {
      get('nightlife').hidden = true;
    }

    get('open-map').disabled = !visibleIndices.length;
    get('map-stops').innerHTML = visibleIndices.map(i => `<button data-pin="${i}" aria-label="${d.stops[i].name}">${i+1}</button>`).join('');
    if (visibleIndices.length) selectStop(selectedStop, false);
    else get('focus').innerHTML = '<p>目前篩選條件無顯示站點。</p>';
  }

  function updateCounters() {
    get('saved-count').textContent = saved.size;
    const totalTasks = bookings.length + checklist.length;
    let doneCount = 0;
    bookings.forEach(b => { if (checks.has(b.id)) doneCount++; });
    checklist.forEach(c => { if (checks.has(c.id)) doneCount++; });
    const remainingBookings = bookings.filter(b => b.prio !== 'free' && !checks.has(b.id)).length;
    get('todo-badge').textContent = remainingBookings;
    get('progress-text').textContent = doneCount + ' / ' + totalTasks;
  }

  function renderBooking() {
    const filterOpts = [
      ['all', '全部訂票項目 (' + bookings.length + ')'],
      ['todo', '尚未完成'],
      ['urgent', '必搶／立即必辦']
    ];
    get('booking-filters').innerHTML = filterOpts
      .map(([id, lbl]) => '<button type="button" data-bfilter="' + id + '" aria-pressed="' + (id === bookingFilter) + '">' + lbl + '</button>')
      .join('');

    const filtered = bookings.filter(b => {
      if (bookingFilter === 'todo') return !checks.has(b.id);
      if (bookingFilter === 'urgent') return b.prio === 'urgent';
      return true;
    });

    get('booking-list').innerHTML = filtered.length
      ? filtered.map(b => {
          const isDone = checks.has(b.id);
          const pClass = b.prio === 'urgent' ? 'pill-must' : (b.prio === 'soon' ? 'pill-hot' : 'pill-ok');
          return (
            '<article class="book-card prio-' + b.prio + (isDone ? ' is-done' : '') + '">' +
            '<input type="checkbox" class="check-box" data-check="' + b.id + '" aria-label="完成 ' + b.title + '"' + (isDone ? ' checked' : '') + '>' +
            '<div>' +
            '<div class="book-top">' +
            '<span class="pill ' + pClass + '">' + b.prioLabel + '</span>' +
            '<span class="stamp">使用：' + b.useDate + '</span>' +
            '<span class="book-fee">' + b.fee + '</span>' +
            '</div>' +
            '<h3>' + b.title + '</h3>' +
            '<p class="book-when">動作時間：' + b.when + '</p>' +
            '<p class="book-channel"><strong>管道：</strong>' + b.channel + (b.link ? ' · <a href="' + b.link + '" target="_blank" rel="noopener">' + b.linkText + '</a>' : '') + '</p>' +
            '<details class="howto"' + (b.prio === 'urgent' && !isDone ? ' open' : '') + '>' +
            '<summary>台灣人訂票與操作步驟（' + b.need + '）</summary>' +
            '<ol>' + b.steps.map(st => '<li>' + st + '</li>').join('') + '</ol>' +
            '</details>' +
            '</div>' +
            '</article>'
          );
        }).join('')
      : '<p style="color:var(--muted);padding:16px 0;">這個篩選條件下已全部完成！</p>';

    get('checklist-list').innerHTML = checklist
      .map(c => {
        const isDone = checks.has(c.id);
        return (
          '<article class="check-item' + (isDone ? ' is-done' : '') + '">' +
          '<input type="checkbox" class="check-box" data-check="' + c.id + '" aria-label="確認 ' + c.title + '"' + (isDone ? ' checked' : '') + '>' +
          '<div>' +
          '<div class="stop-meta"><span class="stamp">' + c.cat + '</span><span class="pill ' + pillClass(c.level) + '">' + c.label + '</span></div>' +
          '<h3>' + c.title + '</h3>' +
          '<p>' + c.desc + '</p>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    updateCounters();
  }

  function renderSaved() {
    updateCounters();
    const list = [...saved]
      .sort((a, b) => {
        const [da, ia] = a.split('-').map(Number);
        const [db, ib] = b.split('-').map(Number);
        return da !== db ? da - db : ia - ib;
      })
      .map(k => {
        const [d, i] = k.split('-').map(Number);
        return days[d] && days[d].stops[i] ? stopCardHtml(d, i, true) : '';
      })
      .join('');

    get('saved-list').innerHTML = list || '<p style="color:var(--muted);padding:16px 0;">目前還沒有收藏景點。到「每日行程」點選任何站點右側的 ☆ 即可收藏。</p>';
  }

  function showView(nextView, pushHash) {
    view = nextView;
    if (route.open) route.close();
    get('tickets').hidden = view !== 'tickets';
    get('days').hidden = view !== 'trip';
    get('trip').hidden = view !== 'trip';
    get('booking').hidden = view !== 'booking';
    get('saved').hidden = view !== 'saved';

    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.view === view));
    });

    if (pushHash) {
      const targetHash = view === 'trip' ? '#day' + (dayIdx + 1) : '#' + view;
      if (location.hash !== targetHash) {
        try {
          history.replaceState(null, '', targetHash);
        } catch (e) {
          location.hash = targetHash;
        }
      }
    }

    if (view === 'trip') {
      renderTrip();
    } else if (view === 'booking') {
      renderBooking();
    } else if (view === 'saved') {
      renderSaved();
    }
  }

  let noticeTimer;
  function announce(msg) {
    clearTimeout(noticeTimer);
    const el = get('notice');
    el.textContent = msg;
    el.hidden = false;
    noticeTimer = setTimeout(() => { el.hidden = true; }, 2400);
  }

  document.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const { view: v, select, filter, bfilter, save, jump, day } = btn.dataset;

    if (v) {
      showView(v, true);
      window.scrollTo({top:0,behavior:'instant'});
      return;
    }
    if (select !== undefined) {
      openMap(Number(select));
      return;
    }
    if (filter) {
      stopFilter = filter;
      renderTrip();
      return;
    }
    if (bfilter) {
      bookingFilter = bfilter;
      renderBooking();
      return;
    }
    if (save) {
      if (saved.has(save)) {
        saved.delete(save);
        announce('已從收藏移除');
      } else {
        saved.add(save);
        announce('已加入收藏');
      }
      persist();
      updateCounters();
      if (view === 'saved') renderSaved();
      else {
        const star = get('list').querySelector('[data-save="' + save + '"]');
        if (star) {
          star.setAttribute('aria-pressed', String(saved.has(save)));
          star.textContent = saved.has(save) ? '★' : '☆';
        }
      }
      return;
    }
    if (jump !== undefined) {
      dayIdx = Number(day);
      selectedStop = Number(jump);
      stopFilter = 'all';
      showView('trip', true);
      const item = get('list').querySelector('[data-row="' + jump + '"]');
      item.querySelector('details').open = true;
      item.scrollIntoView({ block: 'center' });
    }
  });

  document.addEventListener('change', ev => {
    const cb = ev.target.closest('[data-check]');
    if (!cb) return;
    const id = cb.dataset.check;
    if (cb.checked) checks.add(id);
    else checks.delete(id);
    persist();
    renderBooking();
  });

  window.addEventListener('hashchange', () => {
    parseHash();
    stopFilter = 'all';
    showView(view, false);
    window.scrollTo({top:0,behavior:'instant'});
  });

  let lastDay = currentDay();
  function tick() {
    if (lastDay !== currentDay() && !location.hash && !route.open) {
      dayIdx = todayIndex();
      selectedStop = 0;
      stopFilter = 'all';
      renderTrip();
    }
    lastDay = currentDay();
    refreshClock(dayIdx, days);
  }
  setInterval(tick, 15000);
  document.addEventListener('visibilitychange', tick);

  parseHash();
  updateCounters();
  showView(view, false);
  tick();
})();
