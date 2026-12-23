// Eigene SVG-Zeichnungen. Alle Flächen werden für das aktuelle Rätsel neu aufgebaut.
// Die gemeinsame Zeichenfläche ist 360 × 240, die Symbole haben einen Radius von etwa 50.
(() => {
  "use strict";
  const { countries } = geoQuiz.fusionData;
  const white = "#ffffff";

  function add(parent, tag, attributes) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    parent.append(element);
    return element;
  }
  const layer = (parent, name) => add(parent, "g", { "data-layer": name });
  const rect = (g, fill, x, y, width, height) => add(g, "rect", { x, y, width, height, fill });
  const disc = (g, fill, cx, cy, r) => add(g, "circle", { cx, cy, r, fill });
  const path = (g, fill, d) => add(g, "path", { d, fill });
  const line = (g, stroke, width, d) => add(g, "path", { d, stroke, "stroke-width": width, fill: "none" });
  const place = (g, x, y, scale = 1, angle = 0) => add(g, "g", {
    transform: "translate(" + x + " " + y + ") scale(" + scale + ") rotate(" + angle + ")"
  });

  function star(g, color, x, y, radius, angle = 0) {
    const points = [];
    for (let i = 0; i < 10; i++) {
      const a = (angle + i * 36) * Math.PI / 180;
      const r = radius * (i % 2 ? .382 : 1);
      points.push([x + r * Math.sin(a), y - r * Math.cos(a)].join(","));
    }
    return add(g, "polygon", { fill: color, points: points.join(" ") });
  }

  // Das letzte Element einer Position bezeichnet die Hintergrundfarbe des Emblems.
  function fields(svg, id, colors) {
    const [a, b, c, d = a, e = b, f = c] = colors;
    const field = layer(svg, "field");
    const bands = layer(svg, "bands");
    const shapes = layer(svg, "shapes");
    rect(field, a, 0, 0, 360, 240);
    switch (id) {
      case "BS":
        rect(bands, b, 0, 80, 360, 80);
        path(shapes, c, "M0 0 158 120 0 240Z");
        return [54, 120, 47, c];
      case "JM":
        path(bands, c, "M0 0 180 120 0 240ZM360 0 180 120 360 240Z");
        line(shapes, b, 27, "M-9-6 369 246M-9 246 369-6");
        return [49, 120, 43, c];
      case "BW":
        rect(bands, b, 0, 90, 360, 60);
        rect(shapes, c, 0, 100, 360, 40);
        return [59, 45, 37, a];
      case "LA":
        rect(bands, b, 0, 60, 360, 120);
        disc(shapes, c, 180, 120, 48);
        return [180, 120, 37, c];
      case "CZ":
        rect(bands, b, 0, 120, 360, 120);
        path(shapes, c, "M0 0 180 120 0 240Z");
        return [59, 120, 51, c];
      case "NO":
        line(bands, b, 60, "M115 0V240M0 120H360");
        line(shapes, c, 30, "M115 0V240M0 120H360");
        return [253, 45, 37, a];
      case "TT":
        line(bands, b, 83, "M-60-40 420 280");
        line(shapes, c, 57, "M-60-40 420 280");
        return [289, 62, 49, a];
      case "GB":
        line(bands, b, 48, "M0 0L360 240M0 240L360 0");
        line(shapes, c, 18, "M0 0L180 120M180 120L360 240M0 240L180 120M180 120L360 0");
        line(bands, b, 70, "M180 0V240M0 120H360");
        line(shapes, c, 40, "M180 0V240M0 120H360");
        return [279, 54, 37, a, true];
      case "ZA":
        rect(bands, d, 0, 120, 360, 120);
        line(bands, b, 72, "M0 0L180 120H360M0 240L180 120");
        line(shapes, c, 48, "M0 0L180 120H360M0 240L180 120");
        path(shapes, e, "M0 43L131 120 0 197Z");
        path(shapes, f, "M0 61L102 120 0 179Z");
        return [270, 42, 34, a];
      case "SC":
        path(bands, b, "M0 240L126 0H245Z");
        path(bands, c, "M0 240L245 0H360V94Z");
        path(shapes, d, "M0 240L360 94V168Z");
        path(shapes, e, "M0 240L360 168V240Z");
        return [289, 52, 33, c];
      case "QA": {
        let edge = "M0 0H104";
        for (let i=0;i<9;i++) edge += "L146 " + ((i+.5)*240/9) + "L104 " + ((i+1)*240/9);
        path(bands, b, edge + "H0Z");
        return [245, 120, 77, a];
      }
      case "PA":
        rect(bands, c, 180, 0, 180, 120);
        rect(bands, b, 0, 120, 180, 120);
        star(shapes, b, 90, 60, 33);
        star(shapes, c, 270, 180, 33);
        return [270, 60, 49, c];
      case "GR":
        for (let i=1;i<9;i+=2) rect(bands, b, 0, i*240/9, 360, 240/9);
        rect(shapes, a, 0, 0, 133.33, 133.33);
        line(shapes, b, 26.67, "M66.67 0V133.33M0 66.67H133.33");
        return [247, 66, 12, a];
      case "US":
        for (let i=1;i<13;i+=2) rect(bands, b, 0, i*240/13, 360, 240/13);
        rect(shapes, c, 0, 0, 144, 129.23);
        for(let row=0;row<9;row++) for(let col=0;col<(row%2?5:6);col++)
          star(shapes, b, 12+col*24+(row%2?12:0), 9+row*14, 4.8);
        return [254, 118, 47, a, true];
      case "BJ":
        rect(bands, b, 144, 0, 216, 120);
        rect(shapes, c, 144, 120, 216, 120);
        return [70, 120, 55, a];
      case "MG":
        rect(bands, b, 120, 0, 240, 120);
        rect(shapes, c, 120, 120, 240, 120);
        return [60, 120, 49, a];
      case "IE": case "FR": case "IT": case "BE":
        rect(bands, b, 120, 0, 120, 240);
        rect(shapes, c, 240, 0, 120, 240);
        return [180, 120, 50, b];
      case "CO":
        rect(bands, b, 0, 120, 360, 60);
        rect(shapes, c, 0, 180, 360, 60);
        return [180, 60, 48, a];
      case "DE": case "EE": case "LT": case "GA": case "AM": case "HU": case "BG": case "NL":
        rect(bands, b, 0, 80, 360, 80);
        rect(shapes, c, 0, 160, 360, 80);
        return [180, 120, 35, b];
      case "CA":
        rect(bands, b, 90, 0, 180, 240);
        return [180, 120, 84, b];
      case "LB":
        rect(bands, b, 0, 60, 360, 120);
        return [180, 120, 60, b];
      case "IN":
        rect(bands, b, 0, 80, 360, 80);
        rect(shapes, c, 0, 160, 360, 80);
        return [180, 120, 37, b];
      case "KR":
        // Vier Trigramme mit durchgehenden oder unterbrochenen Balken.
        for (const [x, y, angle, pattern] of [[85, 57, 34, "111"], [275, 57, -34, "010"],
          [85, 183, -34, "101"], [275, 183, 34, "000"]]) {
          const group = place(shapes, x, y, 1, angle);
          [...pattern].forEach((value, i) => line(group, "#000", 7,
            "M" + (i * 11 - 11) + " -28" + (value === "1" ? "v56" : "v25m0 6v25")));
        }
        return [180, 120, 60, a];
      case "CN": return [71, 62, 60, a];
      case "BR":
        path(shapes, b, "M29 120 180 24 331 120 180 216Z");
        return [180, 120, 60, c];
      case "NZ": {
        const corner = add(bands, "svg", { width: 180, height: 120, overflow: "hidden" });
        line(corner, c, 22, "M-9-6 189 126M-9 126 189-6");
        line(corner, b, 7, "M-9-1 90 65M90 55 189 121M-9 121 90 55M90 65 189-1");
        line(corner, c, 34, "M90 0V120M0 60H180");
        line(corner, b, 20, "M90 0V120M0 60H180");
        return [269, 119, 90, a];
      }
    }
  }

  function brightness(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
      const s = parseInt(pair, 16) / 255;
      return s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }

  // Bei ähnlicher Helligkeit die Form in einer gut sichtbaren Kontrastfarbe ausführen.
  function ink(background, preferred) {
    const a = brightness(background) + .05;
    const b = brightness(preferred) + .05;
    return Math.max(a / b, b / a) >= 4 ? preferred : a > .23 ? "#101832" : white;
  }

  function emblem(svg, id, [x, y, radius, background], original) {
    const g = place(layer(svg, "emblem"), x, y, radius / 50);
    const [a, b, c, d] = countries[id].colors;
    const pen = color => original ? color : ink(background, color);
    switch (id) {
      case "CA":
        path(g, pen(a), "M0-50 9-34 18-39 14-13 26-24 29-18 46-21 41-6 48-3 23 17 26 26 3 23 2 48H-2L-3 23-26 26-23 17-48-3-41-6-46-21-29-18-26-24-14-13-18-39-9-34Z");
        break;
      case "LB":
        path(g, pen(c), "M0-50Q-9-36-24-30L-14-29-32-17-20-18-42-5-27-7-49 10Q-36 15-24 9L-26 15-7 11Q-6 34-28 44L-8 41 0 49 9 41 29 44Q6 35 7 11L27 16 24 10Q38 16 49 10L27-7 43-5 20-18 32-17 14-29 24-30Q9-36 0-50Z");
        break;
      case "IN": {
        const color = pen(d);
        add(g, "circle", { cx: 0, cy: 0, r: 47, fill: "none", stroke: color, "stroke-width": 5 });
        for (let i = 0; i < 24; i++) {
          const spoke = place(g, 0, 0, 1, 15 * i);
          path(spoke, color, "M0-46 1.9-20 .8-5H-.8L-1.9-20Z");
          disc(spoke, color, 5.9, -44, 1.9);
        }
        disc(g, color, 0, 0, 9);
        break;
      }
      case "KR": {
        const swirl = place(g, 0, 0, 1, 33.69);
        disc(swirl, white, 0, 0, 50);
        disc(swirl, c, 0, 0, 46);
        path(swirl, b, "M-46 0A46 46 0 0 1 46 0A23 23 0 0 0 0 0A23 23 0 0 1-46 0Z");
        break;
      }
      case "CN": {
        const color = pen(b);
        star(g, color, -19, 0, 31);
        for (const [sx, sy] of [[14, -37], [35, -15], [35, 15], [14, 37]]) {
          star(g, color, sx, sy, 10.4, Math.atan2(-19 - sx, sy) * 180 / Math.PI);
        }
        break;
      }
      case "BR":
        disc(g, white, 0, 0, 50);
        disc(g, c, 0, 0, 47);
        path(g, d, "M-43-19Q13-18 47 5L44 16Q6-8-47-8Z");
        for (let i = 0; i < 14; i++) {
          const sx = -35 + i * 5.7;
          disc(g, a, sx, -13.1 + (sx + 43) ** 2 * .00285, 1.08);
        }
        for (const [sx, sy] of [[17,-22],[-37,1],[-32,15],[-25,12],[-26,21],[-19,27],[-14,20],
          [-19,15],[-17,6],[-8,4],[1,8],[-4,15],[0,20],[6,14],[1,39],[14,2],[20,12],[26,15],
          [35,18],[29,23],[21,21],[14,18],[11,24],[6,28],[19,31],[26,29],[17,36]]) {
          star(g, white, sx, sy, sx === 17 && sy < 0 ? 3.8 : 2);
        }
        break;
      case "NZ":
        // Im kleinen Emblem sind die Sterne kräftiger als in der vollständigen Vorlage.
        for (const [sx, sy, size] of [[0, -39, 9], [-31, -8, 9], [28, -16, 7.5], [0, 37, 10]]) {
          if (original) {
            star(g, c, sx, sy, size + 3.7);
            star(g, b, sx, sy, size);
          } else {
            star(g, a, sx * .9, sy * .8, size + 12);
            star(g, c, sx * .9, sy * .8, size + 8.5);
            star(g, b, sx * .9, sy * .8, size + 2.5);
          }
        }
        break;
      case "BB":
        path(g, pen(c), "M-8 49V-14L-19 2-36-16-47-45-24-29-24-42-10-12-5-25 0-48 5-25 10-12 24-42 24-29 47-45 36-16 19 2 8-14V49Z");
        break;
      case "MA": {
        const points = [0,2,4,1,3].map(i => {
          const angle = i*72*Math.PI/180;
          return [45*Math.sin(angle),-45*Math.cos(angle)].join(" ");
        });
        line(g, pen(b), 7, "M"+points.join("L")+"Z");
        break;
      }
      case "IL":
        line(g, pen(b), 7, "M0-48L41 24H-41ZM0 48L41-24H-41Z");
        break;
      case "AR":
        const sun = pen(c);
        const face = ink(sun,d);
        for(let i=0;i<32;i++) {
          const ray=place(g,0,0,1,i*11.25);
          path(ray,sun,i%2?"M-5-25Q7-36 0-50Q-9-37 5-25Z":"M-5-25L0-50 5-25Z");
        }
        disc(g,sun,0,0,26);
        line(g,face,2.4,"M-18-6q7-6 13 0m10 0q7-6 13 0M0-4l-3 10h6M-10 14q10 6 20 0");
        disc(g,face,-11,-4,2);disc(g,face,11,-4,2);
        break;
      case "MK":
        for(let i=0;i<8;i++) {
          const ray=place(g,0,0,1,i*45);
          path(ray,pen(b),"M-5-24L-16-50H16L5-24Z");
        }
        disc(g,pen(b),0,0,20);
        break;
      case "TR": {
        const color=pen(b);
        path(g,color,"M12-45A46 46 0 1 0 12 45A37 37 0 1 1 12-45Z");
        star(g,color,25,0,21,18);
        break;
      }
      case "KH":
        path(g,pen(c),"M-49 37H49V47H-49ZM-45 33V14H-37V0L-29-17-21 0V14H-13V-5H-8V-22L0-48 8-22V-5H13V14H21V0L29-17 37 0V14H45V33Z");
        line(g,background,3,"M-29 5V34M0-14V34M29 5V34M-45 23H45");
        break;
      case "KE":
        line(g,white,6,"M-39-45L39 45M39-45L-39 45");
        path(g,"#bb0000","M0-48Q-39-21-26 16Q-18 37 0 49Q18 37 26 16Q39-21 0-48Z");
        path(g,"#000000","M0-48Q-39-21-26 16Q-18 37 0 49Q-16 15 0-48ZM0-48Q39-21 26 16Q18 37 0 49Q16 15 0-48Z");
        line(g,white,3,"M0-46V47");
        disc(g,white,0,0,5);
        break;
      case "KZ":
        for(let i=0;i<32;i++) path(place(g,0,-12,1,i*11.25),pen(b),"M-2-22L0-32 2-22Z");
        disc(g,pen(b),0,-12,20);
        path(g,pen(b),"M-49 14Q-19 37 0 19Q19 37 49 14Q36 39 15 37L0 49-15 37Q-36 39-49 14Z");
        break;
      case "AO": {
        const color=pen(c);
        for(let i=0;i<7;i++) rect(place(g,0,0,1,i*26+18),color,-7,-45,14,12);
        line(g,color,9,"M0-38A38 38 0 0 1 0 38");
        path(g,color,"M-40 15L19-21Q43-32 44-21L-20 27-16 36-29 44-47 22Z");
        star(g,color,-12,-29,13);
        break;
      }
    }
  }

  function draw(svg, parts, detail = false) {
    svg.setAttribute("viewBox", "0 0 360 240");
    svg.replaceChildren();
    const [base] = parts;
    const palette = parts.length === 3 ? parts[1] : base;
    const position = fields(svg, base, countries[palette].colors);
    if (base === "GR" && parts.length > 1) {
      // Das Emblem sitzt in einem vergrößerten, eingefassten Feld.
      position.splice(0,4,247,120,44, countries[palette].colors[0]);
      disc(svg.querySelector('[data-layer="shapes"]'), position[3], 247,120,49);
    }
    if (position[4]) disc(svg.querySelector('[data-layer="shapes"]'), position[3], position[0],position[1],50);
    const symbol = parts.at(-1);
    if (geoQuiz.fusionData.emblems.includes(symbol)) emblem(svg, symbol, position, parts.length === 1);
    if (detail) {
      const [x, y, radius] = position;
      const edge = radius * 2.28;
      svg.setAttribute("viewBox", [x - edge / 2, y - edge / 2, edge, edge].join(" "));
    }
  }

  geoQuiz.fusionArt = { draw };
})();
