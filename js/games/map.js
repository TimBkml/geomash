// Die Weltkarte wird beim ersten Kartenmodus einmal aus lokalem TopoJSON gezeichnet.
(() => {
  "use strict";
  const { text, mapSearch: countrySearch } = geoQuiz;
  const el = id => document.getElementById(id);
  const frame = el("map-frame");
  const controls = frame.querySelector(".map-buttons");
  const map = d3.select("#world-map");
  const projection = d3.geoNaturalEarth1().rotate([-12, 0]).scale(180).translate([500, 285]);
  const path = d3.geoPath(projection);
  const byId = new Map();
  // Ausschnitte in Projektionskoordinaten. Überseegebiete bleiben beim Verschieben erreichbar.
  const views = {
    world: [16, 5, 996, 550], af: [393, 158, 632, 406], as: [528, 104, 859, 327],
    eu: [406, 42, 600, 179], na: [33, 32, 326, 270], oc: [754, 243, 988, 451], sa: [192, 240, 381, 466],
    an: [215, 437, 780, 550]
  };
  let state = null;
  let width, height, minimum, land, markers, pins, cursor;
  let transform = d3.zoomIdentity;
  const zoom = d3.zoom().clickDistance(5).scaleExtent([0.2, 160])
    .translateExtent([[-85, -90], [1085, 610]])
    .on("zoom", event => {
      transform = event.transform;
      if (!state) return;
      land.attr("transform", transform);
      el("map-tooltip").hidden = true;
      drawMarkers();
    });

  function initialize() {
    const world = geoQuiz.world;
    const topology = world.objects.countries;
    const items = topojson.feature(world, topology).features;
    // Nachbarn erhalten nach Möglichkeit verschiedene Grünabstufungen.
    const adjacent = topojson.neighbors(topology.geometries);
    for (const [i, feature] of items.entries()) {
      const country = countrySearch.byId.get(feature.id);
      if (!country) continue;
      const unavailable = new Set(adjacent[i].map(index => items[index].tone));
      feature.tone = [0, 1, 2, 3, 4].map(t => (t + i) % 5).find(t => !unavailable.has(t)) ?? i % 5;
      feature.point = projection(feature.properties.point || geoQuiz.territoryPoints[feature.id]);
      feature.area = path.area(feature);
      feature.continent = country.continent;
      byId.set(feature.id, feature);
      const bounds = views[feature.continent];
      bounds[0] = Math.min(bounds[0], feature.point[0] - 12);
      bounds[1] = Math.min(bounds[1], feature.point[1] - 12);
      bounds[2] = Math.max(bounds[2], feature.point[0] + 12);
      bounds[3] = Math.max(bounds[3], feature.point[1] + 12);
    }

    land = map.append("g");
    land.append("path").attr("class", "graticule").attr("d", path(d3.geoGraticule().step([20, 20])()));
    land.selectAll(".land").data(items).join("path")
      .attr("class", "land").attr("d", path)
      .attr("data-id", item => item.point ? item.id : null)
      .attr("data-tone", item => item.tone)
      .on("click", (event, item) => choose(item))
      .on("pointermove", (event, item) => tooltip(event, item))
      .on("pointerleave", clearTooltip);

    markers = map.append("g").attr("class", "map-markers");
    pins = map.append("g").attr("class", "map-pins").attr("pointer-events", "none");
    map.call(zoom).on("dblclick.zoom", null);
    map.on("keydown", handleKeys).on("blur", () => {
      cursor = null;
      if (state) drawMarkers();
    });
    new ResizeObserver(resize).observe(frame);
  }

  function allowed(item) {
    return Boolean(state && item?.point && (state.region === "world" || item.continent === state.region));
  }

  function choose(item) {
    if (!allowed(item) || !state.canPick) return;
    clearTooltip();
    state.pick(item.id);
  }

  function clearTooltip() {
    el("map-tooltip").hidden = true;
  }

  function tooltip(event, item, label) {
    if (!state || event.pointerType === "touch" || event.buttons) return;
    if (!label && ((!state.answered && state.mode !== "learn") || !allowed(item))) return;
    const tip = el("map-tooltip");
    tip.textContent = label || text("countries." + item.id);
    tip.hidden = false;
    const [x, y] = d3.pointer(event, frame);
    tip.style.left = Math.max(6, Math.min(x - tip.offsetWidth / 2, width - tip.offsetWidth - 6)) + "px";
    tip.style.top = (y > 52 ? y - tip.offsetHeight - 14 : y + 16) + "px";
  }

  function fit(bounds) {
    // Bei waagerechten Zoomtasten Platz über und unter dem Kartenausschnitt lassen.
    const padding = controls.offsetHeight < 60 ? 128 : 24;
    return Math.min((width - 26) / (bounds[2] - bounds[0]), (height - padding) / (bounds[3] - bounds[1]));
  }

  function lookAt([x, y], scale) {
    const k = Math.min(1800, Math.max(minimum, scale));
    map.call(zoom.transform, d3.zoomIdentity.translate(width / 2 - x * k, height / 2 - y * k).scale(k));
  }

  function reset() {
    const bounds = views[state.region];
    lookAt([(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2], fit(bounds));
  }

  // Für lange, schmale Länder zählt die Ausdehnung zusätzlich zur Fläche.
  // Weit entfernte Inseln sollen den Ausschnitt des Hauptgebiets nicht verkleinern.
  function localExtent(item) {
    const { type, coordinates } = item.geometry;
    const polygons = type === "MultiPolygon" ? coordinates : [coordinates];
    const [x, y] = item.point;
    const radius = 2 * Math.sqrt(item.area);
    let dx = 0, dy = 0;
    for (const polygon of polygons) {
      const [[left, top], [right, bottom]] = path.bounds({ type: "Polygon", coordinates: polygon });
      if (left > x + radius || right < x - radius || top > y + radius || bottom < y - radius) continue;
      dx = Math.max(dx, x - left, right - x);
      dy = Math.max(dy, y - top, bottom - y);
    }
    return [dx, dy];
  }

  function center() {
    const item = byId.get(state?.target);
    if (!item) return;
    item.extent ??= localExtent(item);
    const [dx, dy] = item.extent;
    const verticalSpace = controls.offsetHeight < 60 ? height / 2 - 56 : height * .42;
    const outline = Math.min(width * .43 / dx, verticalSpace / dy);
    // Genug Umgebung zeigen, damit ein kleiner Staat geografisch einzuordnen bleibt.
    const detail = Math.sqrt(0.13 * width * height / item.area);
    const nearest = d3.min(byId.values(), neighbour => neighbour === item ? Infinity :
      Math.hypot(neighbour.point[0] - item.point[0], neighbour.point[1] - item.point[1]));
    const limit = Math.min(width, height) / Math.max(21, 3.2 * nearest);
    lookAt(item.point, Math.max(fit(views[state.region]), Math.min(limit, detail, outline)));
  }

  function resize() {
    if (!state || !frame.clientWidth || !frame.clientHeight) return;
    if (frame.clientWidth === width && frame.clientHeight === height) return;
    const oldCenter = width ? transform.invert([width / 2, height / 2]) : null;
    const relative = minimum ? transform.k / minimum : 1;
    width = frame.clientWidth;
    height = frame.clientHeight;
    minimum = fit(views.world);
    zoom.extent([[0, 0], [width, height]]).scaleExtent([minimum, 1800]);
    if (oldCenter) lookAt(oldCenter, relative * minimum);
    else reset();
  }

  // Punkte bleiben beim Zoomen gleich groß. Eng stehende Punkte bilden eine Zoomtaste.
  function markerGroups() {
    const groups = [];
    if (!geoQuiz.settings.mapPoints || !state.canPick) return groups;
    const spacing = width < 600 ? 27 : 23;
    const neighbours = [];
    for (const item of byId.values()) {
      if (!allowed(item)) continue;
      const [x, y] = transform.apply(item.point);
      if (x < -5 || x > width + 5 || y < -5 || y > height + 5) continue;
      if (item.area > 25 || item.area * transform.k ** 2 > 110) {
        neighbours.push({ item, x, y });
        continue;
      }
      let group = { x, y, items: [item] };
      let close;
      while ((close = groups.findIndex(g => Math.hypot(group.x - g.x, group.y - g.y) < spacing)) >= 0) {
        const [other] = groups.splice(close, 1);
        const items = group.items.concat(other.items);
        const fraction = other.items.length / items.length;
        group = { x: group.x + (other.x - group.x) * fraction,
          y: group.y + (other.y - group.y) * fraction, items };
      }
      groups.push(group);
    }
    // Ein großer Klickbereich darf den Mittelpunkt eines Nachbarn nicht zur falschen Antwort machen.
    for (const group of groups) {
      if (group.items.length !== 1) continue;
      for (const neighbour of neighbours) {
        if (Math.hypot(group.x - neighbour.x, group.y - neighbour.y) < spacing / 2 + 1) {
          group.items.push(neighbour.item);
        }
      }
    }
    return groups;
  }

  function pickGroup(group) {
    clearTooltip();
    if (group.items.length === 1) {
      choose(group.items[0]);
      return;
    }
    const points = group.items.map(item => item.point);
    const [x1, x2] = d3.extent(points, p => p[0]);
    const [y1, y2] = d3.extent(points, p => p[1]);
    const detail = Math.min(width / (x2 - x1), height / (y2 - y1)) * 0.6;
    lookAt([(x1 + x2) / 2, (y1 + y2) / 2], Math.max(transform.k * 2, Math.min(transform.k * 12, detail)));
  }

  function drawMarkers() {
    const groups = markerGroups();
    const dots = markers.selectAll("g").data(groups, group => group.items.map(i => i.id).join("-"))
      .join(enter => {
        const group = enter.append("g")
          .on("click", (event, datum) => pickGroup(datum))
          .on("pointermove", (event, datum) => tooltip(event, datum.items[0],
            datum.items.length > 1 ? text("geo.cluster", { n: datum.items.length }) : null))
          .on("pointerleave", clearTooltip);
        group.append("circle").attr("class", "hit-area");
        group.append("circle").attr("class", "marker").attr("r", d => d.items.length > 1 ? 10 : 4.7);
        group.append("text").attr("dy", ".35em").attr("text-anchor", "middle")
          .text(d => d.items.length > 1 ? d.items.length : "");
        return group;
      });
    dots.select(".hit-area").attr("r", width < 600 ? 14 : 11);
    dots.attr("transform", d => "translate(" + d.x + "," + d.y + ")")
      .attr("data-countries", d => d.items.map(i => i.id).join(" "))
      .classed("cluster", d => d.items.length > 1)
      .classed("selected", d => d.items.length === 1 && d.items[0].id === state.target);

    const highlights = [];
    if (state.target) highlights.push({ id: state.target, kind: state.answered ? "right" : "target" });
    if (state.wrong) highlights.push({ id: state.wrong, kind: "wrong" });
    if (cursor) highlights.push({ id: cursor.id, kind: "cursor" });
    const labels = pins.selectAll("g").data(highlights, p => p.kind).join(enter => {
      const pin = enter.append("g");
      pin.append("path").attr("d", "M0 0C-3-4-12-13-12-20a12 12 0 1 1 24 0C12-13 3-4 0 0Z");
      pin.append("circle").attr("cy", -20).attr("r", 4.5);
      return pin;
    });
    labels.attr("class", p => "pin " + p.kind)
      .attr("transform", p => "translate(" + transform.apply(byId.get(p.id).point).join(",") + ")");
  }

  function inView(item) {
    const [x, y] = transform.apply(item.point);
    const behindButtons = x > controls.offsetLeft - 15 && y < controls.offsetTop + controls.offsetHeight + 36;
    return !behindButtons && x > 22 && x < width - 22 && y > 35 && y < height - 12;
  }

  function showSolution() {
    const correct = byId.get(state.target);
    const wrong = byId.get(state.wrong);
    if (wrong) {
      const [x, y] = correct.point;
      const [dx, dy] = [wrong.point[0] - x, wrong.point[1] - y];
      const distance = Math.hypot(dx, dy);
      if (distance * transform.k < 48 || !inView(correct) || !inView(wrong)) {
        const fitBoth = Math.min(width * .65 / Math.abs(dx), height * .54 / Math.abs(dy));
        lookAt([x + dx / 2, y + dy / 2], Math.min(fitBoth, Math.max(60 / distance, transform.k)));
      }
    }
    if (!inView(correct)) center();
  }

  // Pfeile folgen der Geografie. Bild auf/ab erreicht auch dicht benachbarte Inseln einzeln.
  function moveCursor(key, direction) {
    const choices = [...byId.values()].filter(allowed);
    const origin = cursor || byId.get(state.target);
    if (!direction) {
      choices.sort((a, b) => a.point[0] - b.point[0]);
      const step = key === "PageDown" ? 1 : -1;
      const index = origin ? choices.indexOf(origin) + step : step > 0 ? 0 : -1;
      cursor = choices[(index + choices.length) % choices.length];
    } else {
      const [x, y] = origin?.point || transform.invert([width / 2, height / 2]);
      const [dx, dy] = direction;
      const closest = d3.least(choices, item => {
        const distance = (item.point[0] - x) * dx + (item.point[1] - y) * dy;
        const side = Math.abs((item.point[1] - y) * dx - (item.point[0] - x) * dy);
        return distance > 0 ? distance + 2.5 * side : NaN;
      });
      cursor = closest || origin;
    }
    if (!cursor) return;
    if (!inView(cursor)) lookAt(cursor.point, transform.k);
    drawMarkers();
  }

  function handleKeys(event) {
    if (!state || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key;
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
    if (key === "+" || key === "=") map.call(zoom.scaleBy, 1.6);
    else if (key === "-") map.call(zoom.scaleBy, 1 / 1.6);
    else if (key === "Home") reset();
    else if (direction && (event.shiftKey || !state.canPick)) {
      const [x, y] = direction;
      map.call(zoom.translateBy, -x * 80 / transform.k, -y * 80 / transform.k);
    } else if (state.canPick && (direction || key === "PageUp" || key === "PageDown")) {
      moveCursor(key, direction);
    } else if (state.canPick && (key === "Enter" || key === " ")) {
      if (cursor && !event.repeat) choose(cursor);
    } else return;
    event.preventDefault();
  }

  function show(mode, region, question, pick) {
    const learning = mode === "learn";
    const answered = !learning && question.answer !== undefined;
    const target = learning || mode === "name" || answered ? question.id : null;
    const wrong = answered && question.answer !== target ? question.answer : null;
    const canPick = learning || (mode !== "name" && !answered);
    const newView = state?.question !== question || state.region !== region;
    const justAnswered = answered && (newView || !state.answered);
    if (newView || justAnswered || target !== state?.target) cursor = null;
    state = { mode, region, question, pick, target, wrong, canPick, answered };
    if (!land) initialize();
    clearTooltip();
    resize();
    land.selectAll(".land")
      .classed("active", allowed)
      .classed("pickable", item => canPick && allowed(item))
      .classed("target", item => !answered && item.id === target)
      .classed("right", item => answered && item.id === target)
      .classed("wrong", item => item.id === wrong);
    el("map-center").hidden = !target;
    el("map-points").hidden = !canPick;
    el("map-points").setAttribute("aria-pressed", String(geoQuiz.settings.mapPoints));
    if (newView) {
      if (mode === "name") center();
      else reset();
    }
    if (justAnswered) showSolution();
    drawMarkers();
  }

  function hide() {
    state = cursor = null;
    clearTooltip();
  }

  el("map-plus").addEventListener("click", () => map.call(zoom.scaleBy, 1.6));
  el("map-minus").addEventListener("click", () => map.call(zoom.scaleBy, 1 / 1.6));
  el("map-reset").addEventListener("click", reset);
  el("map-center").addEventListener("click", center);
  el("map-points").addEventListener("click", event => {
    geoQuiz.settings.mapPoints = !geoQuiz.settings.mapPoints;
    geoQuiz.saveSettings();
    event.currentTarget.setAttribute("aria-pressed", String(geoQuiz.settings.mapPoints));
    drawMarkers();
  });
  geoQuiz.atlas = { show, hide, center };
})();
