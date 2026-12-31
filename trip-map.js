window.createTripMap = function createTripMap(container, resetBtn, onSelect) {
  const L = window.L;
  if (!L) {
    container.innerHTML = '<div style="padding:24px;color:#5c564e;font-size:14px;">地圖元件未載入，可直接點選行程中的高德地圖／Google 地圖連結導航。</div>';
    if (resetBtn) resetBtn.disabled = true;
    return { render() {}, select() {}, resize() {} };
  }

  const map = L.map(container, { scrollWheelZoom: false, maxZoom: 18 }).setView([24.46, 118.18], 11);
  map.attributionControl.setPrefix(false);

  // Clean editorial CartoDB Voyager tiles with graceful OSM fallback
  const voyager = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  });
  voyager.on('tileerror', function () {
    if (!map._fallbackAdded) {
      map._fallbackAdded = true;
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
    }
  });
  if (!window.OFFLINE_GUIDE || navigator.onLine) voyager.addTo(map);
  L.control.scale({ imperial: false }).addTo(map);

  const layer = L.layerGroup().addTo(map);
  const pins = new Map();
  let bounds = L.latLngBounds([]);
  let lastSelected = null;

  function fit() {
    map.invalidateSize({ pan: false });
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15, animate: false });
    }
  }

  if (resetBtn) resetBtn.addEventListener('click', fit);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(() => {
      if (container.clientWidth) map.invalidateSize({ pan: false });
    }).observe(container);
  }

  function drawLine(points, isDashed) {
    if (points.length < 2) return;
    L.polyline(points, {
      color: '#ffffff',
      weight: 6,
      opacity: 0.9,
      interactive: false
    }).addTo(layer);
    L.polyline(points, {
      color: isDashed ? '#b43b27' : '#1b4d6e',
      weight: 3.5,
      dashArray: isDashed ? '7 7' : null,
      opacity: 0.9,
      interactive: false
    }).addTo(layer);
  }

  return {
    render(dayObj, showingFn) {
      layer.clearLayers();
      pins.clear();
      lastSelected = null;
      bounds = L.latLngBounds([]);

      const stops = dayObj.stops;
      const dashedSet = new Set(dayObj.dashedRoutes || []);

      (dayObj.routes || []).forEach((routeIdxList, rIdx) => {
        const pts = routeIdxList
          .filter(i => showingFn(i) && stops[i] && stops[i].coord)
          .map(i => stops[i].coord);
        drawLine(pts, dashedSet.has(rIdx));
      });

      // Slight visual offset when two sequential stops share identical coordinates (e.g., same mall/station)
      const seenCoord = new Map();
      stops.forEach((stop, i) => {
        if (!showingFn(i) || !stop.coord) return;
        const coordKey = stop.coord[0].toFixed(4) + ',' + stop.coord[1].toFixed(4);
        const dupCount = seenCoord.get(coordKey) || 0;
        seenCoord.set(coordKey, dupCount + 1);
        const lat = stop.coord[0] + dupCount * 0.0005;
        const lng = stop.coord[1] + dupCount * 0.0006;

        const isUrgent = stop.kind === 'must' || stop.kind === 'hot';
        const shortTag = stop.kind === 'must' ? '必守' : (stop.kind === 'hot' ? '必搶' : '');
        const icon = L.divIcon({
          className: 'map-pin kind-' + stop.kind,
          html: '<span class="map-pin-core">' + (i + 1) + '</span>' + (shortTag ? '<span class="map-pin-tag">' + shortTag + '</span>' : ''),
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        });

        const pin = L.marker([lat, lng], {
          icon,
          title: stop.name,
          alt: stop.name,
          zIndexOffset: isUrgent ? 120 : 0
        });
        pin.bindTooltip((i + 1) + '. ' + stop.name, { direction: 'top', offset: [0, -16] });
        pin.on('click', () => onSelect(i, false)).addTo(layer);
        pins.set(i, pin);
        bounds.extend([lat, lng]);
      });

      fit();
    },

    select(i, pan) {
      if (lastSelected && lastSelected.getElement()) {
        lastSelected.getElement().setAttribute('aria-pressed', 'false');
      }
      const pin = pins.get(i);
      lastSelected = pin || null;
      if (!pin) return;
      if (pin.getElement()) pin.getElement().setAttribute('aria-pressed', 'true');
      if (pan) {
        map.setView(pin.getLatLng(), Math.max(map.getZoom(), 14), { animate: false });
        pin.openTooltip();
      }
    },

    resize() {
      map.invalidateSize({ pan: false });
    }
  };
};
