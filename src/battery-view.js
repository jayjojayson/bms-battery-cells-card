// Akku-Ansicht: Gehäuse mit Zellen in perspektivischer Darstellung.
// Kein echtes 3D (kein WebGL/Three.js): Alle Punkte werden einmal beim Rendern auf 2D projiziert
// und als SVG gezeichnet. Bei neuen Messwerten ändern sich nur Füllstände, Texte und CSS-Klassen.

const DEFAULT_CASE_COLOR = '#3b4754';
const SCALE = 60; // SVG-Einheiten pro Zellbreite

const SHAPES = {
    // Schrank: Zellen in Fächern übereinander, alle Vorderseiten frei sichtbar
    standing: { yaw: 20, pitch: 12, cell: { w: 1, h: 1.12, d: 0.6 }, gapX: 0.16, gapY: 0.26, gapZ: 0, base: 0.62 },
    // Truhe: Zellreihen hintereinander, Blick von schräg oben
    lying: { yaw: 9, pitch: 37, cell: { w: 1, h: 1.05, d: 0.55 }, gapX: 0.14, gapY: 0, gapZ: 0.85, base: 0.5 }
};

// Gleiche Abstufung wie der Hintergrund der Balken (_getCellBackground)
export const GRADIENT_STOPS = [['#d32f2f', 0], ['#ef5350', 7], ['#ffa726', 14.28], ['#ffd600', 28.57], ['#43a047', 42.85], ['#42a5f5', 57.14], ['#1565c0', 71.42], ['#ff7043', 85.71], ['#ff5722', 100]];

const f1 = (n) => Math.round(n * 10) / 10;
const pts = (list) => list.map(p => `${f1(p[0])},${f1(p[1])}`).join(' ');
const mix = (a, b, t) => a + (b - a) * t;

const parseHex = (value) => {
    let v = String(value || '').trim().replace('#', '');
    if (/^[0-9a-f]{3}$/i.test(v)) v = v.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(v)) return null;
    return [0, 2, 4].map(i => parseInt(v.slice(i, i + 2), 16));
};

// Farbe aufhellen (t > 0) oder abdunkeln (t < 0)
const shade = (rgb, t) => {
    const target = t > 0 ? 255 : 0;
    return `rgb(${rgb.map(c => Math.round(mix(c, target, Math.abs(t)))).join(',')})`;
};

export const batteryColumns = (count, shape, wanted) => {
    const n = Math.max(1, count);
    const w = Math.floor(Number(wanted));
    if (Number.isFinite(w) && w > 0) return Math.min(w, n);
    if (shape === 'lying') return n <= 5 ? n : Math.ceil(n / (n <= 16 ? 2 : n <= 24 ? 3 : 4));
    return n <= 2 ? 1 : n <= 8 ? 2 : n <= 15 ? 3 : n <= 32 ? 4 : Math.ceil(n / 8);
};

export class BatteryScene {
    constructor(count, shape, columns, caseColor) {
        this.shape = SHAPES[shape] ? shape : 'standing';
        this.s = SHAPES[this.shape];
        this.count = count;
        this.cols = batteryColumns(count, this.shape, columns);
        this.rows = Math.max(1, Math.ceil(count / this.cols));
        this.rgb = parseHex(caseColor) || parseHex(DEFAULT_CASE_COLOR);
        this._layout();
    }

    _layout() {
        const { cell, gapX, gapY, gapZ, base } = this.s;
        const pad = 0.24;
        const lying = this.shape === 'lying';
        const levels = lying ? 1 : this.rows;
        const depthRows = lying ? this.rows : 1;
        this.pad = pad;
        this.W = pad * 2 + this.cols * cell.w + (this.cols - 1) * gapX;
        this.H = base + (lying ? cell.h + 0.22 : pad * 0.5 + levels * (cell.h + gapY));
        this.padZ = lying ? pad : 0.1;
        this.D = this.padZ * 2 + depthRows * cell.d + (depthRows - 1) * gapZ;

        const rad = Math.PI / 180;
        this.cy = Math.cos(this.s.yaw * rad); this.sy = Math.sin(this.s.yaw * rad);
        this.cp = Math.cos(this.s.pitch * rad); this.sp = Math.sin(this.s.pitch * rad);
        this.dist = 3.4 * Math.max(this.W, this.H, this.D, 4);
        this.ox = 0; this.oy = 0;

        // Zeichenfläche an Gehäuse und Kabel anpassen
        const corners = this._shadow();
        [0, this.W].forEach(x => [0, this.H].forEach(y => [0, this.D].forEach(z => corners.push(this.p(x, y, z)))));
        const top = Math.min(...corners.map(c => c[1])) - 0.62 * SCALE;
        const left = Math.min(...corners.map(c => c[0])) - 8;
        const right = Math.max(...corners.map(c => c[0])) + 8;
        const bottom = Math.max(...corners.map(c => c[1])) + 14;
        this.ox = -left; this.oy = -top;
        this.width = Math.ceil(right - left);
        this.height = Math.ceil(bottom - top);
    }

    _shadow() {
        const { W, D } = this;
        return [this.p(-0.12, 0, -0.1), this.p(W + 0.12, 0, -0.1), this.p(W + 0.2, 0, D + 0.12), this.p(0, 0, D + 0.12)];
    }

    // 3D-Punkt (x rechts, y oben, z nach hinten) -> SVG-Koordinate
    p(x, y, z) {
        const X = x - this.W / 2, Y = y - this.H / 2, Z = z - this.D / 2;
        const x1 = X * this.cy + Z * this.sy;
        const z1 = -X * this.sy + Z * this.cy;
        const y1 = Y * this.cp + z1 * this.sp;
        const z2 = -Y * this.sp + z1 * this.cp;
        const k = SCALE * this.dist / (this.dist + z2);
        return [x1 * k + this.ox, -y1 * k + this.oy];
    }

    cellBox(i) {
        const { cell, gapX, gapY, gapZ, base } = this.s;
        const col = i % this.cols, row = Math.floor(i / this.cols);
        const x = this.pad + col * (cell.w + gapX);
        if (this.shape === 'lying') {
            // Reihe 1 liegt hinten -> gelesen wird wie gewohnt von oben links nach unten rechts
            return { x, y: base + 0.02, z: this.padZ + (this.rows - 1 - row) * (cell.d + gapZ), ...cell };
        }
        return { x, y: base + 0.06 + (this.rows - 1 - row) * (cell.h + gapY), z: this.padZ, ...cell };
    }

    // Hintere Zellen zuerst zeichnen, dann untere, dann linke
    drawOrder() {
        return Array.from({ length: this.count }, (_, i) => i).sort((a, b) => {
            const A = this.cellBox(a), B = this.cellBox(b);
            return (B.z - A.z) || (A.y - B.y) || (A.x - B.x);
        });
    }

    faces(b, y0 = b.y, y1 = b.y + b.h) {
        const { x, z, w, d } = b;
        return {
            front: [this.p(x, y1, z), this.p(x + w, y1, z), this.p(x + w, y0, z), this.p(x, y0, z)],
            side: [this.p(x + w, y1, z), this.p(x + w, y1, z + d), this.p(x + w, y0, z + d), this.p(x + w, y0, z)],
            top: [this.p(x, y1, z), this.p(x, y1, z + d), this.p(x + w, y1, z + d), this.p(x + w, y1, z)]
        };
    }

    // Matrix, die ein flaches 100er-Raster auf eine Zellfläche legt (für Text, Verlauf, Symbole)
    faceMatrix([a, r, , l], h) {
        const H = h * 100;
        return `matrix(${[(r[0] - a[0]) / 100, (r[1] - a[1]) / 100, (l[0] - a[0]) / H, (l[1] - a[1]) / H].map(n => n.toFixed(4)).join(' ')} ${f1(a[0])} ${f1(a[1])})`;
    }

    frontMatrix(b) {
        return this.faceMatrix(this.faces(b).front, b.h);
    }

    // Alle sichtbaren Kanten einer Zelle, jede als eigener Teilpfad (saubere Strichelung an den Ecken)
    edges(b) {
        const { front: [a, r, br, l], top: [, tl, tr], side: [, , sb] } = this.faces(b);
        return [[a, r], [r, br], [br, l], [l, a], [a, tl], [tl, tr], [tr, r], [tr, sb], [sb, br]]
            .map(([p, q]) => `M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}`).join('');
    }

    // Füllstand 0-100 % der Zellhöhe, wie die Balkenhöhe in der Standardansicht
    liquid(i, pct) {
        const b = this.cellBox(i);
        const f = this.faces(b, b.y, b.y + b.h * Math.min(100, Math.max(0, pct)) / 100);
        return { front: pts(f.front), side: pts(f.side), top: pts(f.top), line: pts(f.front.slice(0, 2)) };
    }

    // Ankerpunkt für Balancing-Linien
    anchor(i) {
        const b = this.cellBox(i);
        return this.shape === 'lying'
            ? this.p(b.x + b.w / 2, b.y + b.h, b.z + b.d / 2)
            : this.p(b.x + b.w / 2, b.y + b.h * 0.96, b.z);
    }

    flowPath(from, to) {
        const a = this.anchor(from), b = this.anchor(to);
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const lift = 16 + Math.hypot(dx, dy) * 0.24;
        // Bei übereinander liegenden Zellen seitlich ausweichen, damit der Bogen sichtbar bleibt
        const bend = Math.abs(dx) < SCALE * 0.6 ? SCALE * 0.55 : 0;
        return `M${f1(a[0])} ${f1(a[1])} Q${f1(a[0] + dx / 2 + bend)} ${f1(Math.min(a[1], b[1]) + Math.abs(dy) * (bend ? 0.5 : 0) - (bend ? 0 : lift))} ${f1(b[0])} ${f1(b[1])}`;
    }

    svg(cells, opts) {
        const { esc, showValues, showSoc, showIcon, label } = opts;
        const { W, H, D, rgb } = this;
        const base = this.s.base;
        const lying = this.shape === 'lying';
        const poly = (list, fill, extra = '') => `<polygon points="${pts(list)}" fill="${fill}" ${extra}/>`;
        const P = (x, y, z) => this.p(x, y, z);
        const edge = shade(rgb, 0.35);
        const out = [];

        // --- Schatten, Innenraum ---
        out.push(poly(this._shadow(), 'rgba(0,0,0,0.28)', 'class="bat-shadow"'));
        out.push(poly([P(0, H, D), P(W, H, D), P(W, base, D), P(0, base, D)], 'url(#bat-back)'));
        out.push(poly([P(0, H, 0), P(0, H, D), P(0, base, D), P(0, base, 0)], shade(rgb, -0.5)));
        out.push(poly([P(0, base, 0), P(0, base, D), P(W, base, D), P(W, base, 0)], shade(rgb, -0.42)));
        if (!lying) {
            // Fachböden
            const t = 0.05;
            for (let r = 1; r < this.rows; r++) {
                const y = this.cellBox(r * this.cols - 1).y - 0.06;
                out.push(poly([P(0, y, 0), P(0, y, D), P(W, y, D), P(W, y, 0)], shade(rgb, -0.3)));
                out.push(poly([P(0, y, 0), P(W, y, 0), P(W, y - t, 0), P(0, y - t, 0)], shade(rgb, 0.08)));
            }
        }

        // --- Kabel und Pole (hinten oben) ---
        const cable = (x, color, id) => {
            const z = lying ? D : D * 0.5;
            const a = P(x, H, z);
            const up = 0.5 * SCALE;
            const d = `M${f1(a[0])} ${f1(a[1])} C${f1(a[0])} ${f1(a[1] - up)} ${f1(a[0] + 10)} ${f1(a[1] - up * 0.5)} ${f1(a[0] + 14)} ${f1(a[1] - up * 1.15)}`;
            return `<path d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/><path class="bat-current" id="bat-current-${id}" d="${d}"/>`;
        };
        const cables = cable(W * 0.72, '#8e2424', 'pos') + cable(W * 0.86, '#56636f', 'neg');
        if (lying) out.push(cables);

        // --- Zellen ---
        const labels = [];
        this.drawOrder().forEach(i => {
            const cell = cells[i];
            const b = this.cellBox(i);
            const f = this.faces(b);
            const h = b.h * 100;
            const full = String(cell.name || (i + 1));
            const name = full.length > 6 ? full.slice(0, 5) + '…' : full;
            const l = this.liquid(i, 0);
            const terminal = (tx, color) => {
                const c = P(b.x + b.w * tx, b.y + b.h, b.z + b.d / 2);
                return `<ellipse cx="${f1(c[0])}" cy="${f1(c[1])}" rx="5.4" ry="${lying ? 3.4 : 1.9}" fill="${shade(parseHex(color), -0.35)}"/><ellipse cx="${f1(c[0])}" cy="${f1(c[1] - 2.6)}" rx="5.4" ry="${lying ? 3.4 : 1.9}" fill="${color}"/>`;
            };
            out.push(`<g class="bat-cell" id="bat-cell-${i}" data-entity="${esc(cell.entity || '')}"><title id="bat-title-${i}">${esc(full)}</title>`
                + poly(f.front, 'rgba(8,12,17,0.72)') + poly(f.side, 'rgba(4,7,10,0.8)')
                + [f.front, f.side].map(face => `<g transform="${this.faceMatrix(face, b.h)}"><rect class="bat-track" width="100" height="${f1(h)}"/></g>`).join('')
                + `<g class="bat-liquid" id="bat-liquid-${i}"><polygon class="lq-side" points="${l.side}"/><polygon class="lq-shade" points="${l.side}"/><polygon class="lq-front" points="${l.front}"/><polygon class="lq-top" points="${l.top}"/><polygon class="lq-gloss" points="${l.top}"/><polyline class="lq-line" points="${l.line}"/></g>`
                + `<g transform="${this.frontMatrix(b)}"><rect class="bat-glow" width="100" height="${f1(h)}"/></g>`
                + `<clipPath id="bat-clip-${i}"><polygon id="bat-clip-poly-${i}" points="${l.front}"/></clipPath>`
                + `<g clip-path="url(#bat-clip-${i})"><g transform="${this.frontMatrix(b)}"><rect class="bat-shimmer" x="-5" y="0" width="110" height="${f1(h)}" fill="url(#bat-shimmer)"/></g></g>`
                + poly(f.top, 'rgba(255,255,255,0.13)', 'class="bat-glass"') + poly(f.side, 'rgba(255,255,255,0.05)', 'class="bat-glass"') + poly(f.front, 'url(#bat-glass)', 'class="bat-glass"')
                + terminal(0.27, '#e57373') + terminal(0.73, '#90a4ae')
                + `<path class="bat-edges" d="${this.edges(b)}"/>`
                + `<g class="bat-heat" transform="translate(${this.anchor(i).map(f1).join(' ')})"><path d="M-9 -4 q-4 -5 0 -10 t0 -10"/><path d="M0 -4 q-4 -5 0 -10 t0 -10"/><path d="M9 -4 q-4 -5 0 -10 t0 -10"/></g></g>`);
            labels.push(`<g class="bat-label" id="bat-label-${i}" transform="${this.frontMatrix(b)}"><text class="bat-name" x="9" y="24">${esc(name)}</text>`
                + (showIcon ? `<path class="bat-bolt" d="M84 5 L70 25 H79 L75 39 L92 18 H82 L88 5 Z"/>` : '')
                + (showValues ? `<rect class="bat-badge" x="7" y="${f1(h * 0.5 - 17)}" width="86" height="34" rx="10"/><text class="bat-val" id="bat-val-${i}" x="50" y="${f1(h * 0.5 + 9.5)}">-</text>` : '')
                + '</g>');
        });

        // --- Gehäuse außen ---
        const glassEdge = `stroke="${edge}" stroke-width="2.2" stroke-linejoin="round"`;
        if (lying) {
            out.push(poly([P(W, H, 0), P(W, H, D), P(W, base, D), P(W, base, 0)], 'rgba(190,220,255,0.07)', `${glassEdge} pointer-events="none"`));
            out.push(poly([P(0, H, 0), P(W, H, 0), P(W, base, 0), P(0, base, 0)], 'rgba(190,220,255,0.05)', `${glassEdge} pointer-events="none"`));
            out.push(poly([P(0, H, 0), P(0, H, D), P(W, H, D), P(W, H, 0)], 'none', `${glassEdge} pointer-events="none"`));
            out.push(poly([P(W, base, 0), P(W, base, D), P(W, 0, D), P(W, 0, 0)], shade(rgb, -0.35)));
        } else {
            out.push(poly([P(W, H, 0), P(W, H, D), P(W, 0, D), P(W, 0, 0)], 'url(#bat-side)'));
            out.push(poly([P(0, H, 0), P(0, H, D), P(W, H, D), P(W, H, 0)], shade(rgb, 0.22)));
            out.push(poly([P(0, H, 0), P(W, H, 0), P(W, base, 0), P(0, base, 0)], 'none', `stroke="${shade(rgb, 0.12)}" stroke-width="4" stroke-linejoin="round" pointer-events="none"`));
            out.push(cables);
        }
        out.push(poly([P(0, base, 0), P(W, base, 0), P(W, 0, 0), P(0, 0, 0)], 'url(#bat-front)'));

        // --- Sockel: Ladestand als LED-Leiste ---
        const y0 = base * 0.36, y1 = base * 0.62;
        if (showSoc) {
            const n = 10, x0 = this.pad, span = Math.min(W - this.pad * 2 - 0.3, Math.max(2, W * 0.62)), step = span / n;
            for (let k = 0; k < n; k++) {
                const xa = x0 + k * step, xb = xa + step * 0.72;
                out.push(poly([P(xa, y1, 0), P(xb, y1, 0), P(xb, y0, 0), P(xa, y0, 0)], 'rgba(0,0,0,0.45)', `class="bat-led" id="bat-led-${k}"`));
            }
        }
        const led = P(W - this.pad, (y0 + y1) / 2, 0);
        out.push(`<circle class="bat-status" id="bat-status" cx="${f1(led[0])}" cy="${f1(led[1])}" r="5"/>`);
        // --- Balancing-Linien (werden bei Bedarf gefüllt), darüber die Beschriftung ---
        out.push(`<g id="bat-flows"></g><g class="bat-labels">${labels.join('')}</g>`);

        return `<svg class="battery-svg ${this.shape}" viewBox="0 0 ${this.width} ${this.height}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet">
            <defs>
                <linearGradient id="bat-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(rgb, 0.16)}"/><stop offset="1" stop-color="${shade(rgb, -0.12)}"/></linearGradient>
                <linearGradient id="bat-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${shade(rgb, -0.2)}"/><stop offset="1" stop-color="${shade(rgb, -0.42)}"/></linearGradient>
                <linearGradient id="bat-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(rgb, -0.6)}"/><stop offset="1" stop-color="${shade(rgb, -0.74)}"/></linearGradient>
                <linearGradient id="bat-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.1"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.02"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
                <linearGradient id="bat-range" x1="0" y1="1" x2="0" y2="0">${GRADIENT_STOPS.map(([c, o]) => `<stop offset="${o}%" stop-color="${c}"/>`).join('')}</linearGradient>
                ${[['max', '#f44336'], ['min', '#2196f3']].map(([k, c]) => `<radialGradient id="bat-glow-${k}" cx="0.5" cy="0.5" r="0.72"><stop offset="0.52" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="0.85"/></radialGradient>`).join('')}
                <linearGradient id="bat-shimmer" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.42"/><stop offset="0.8" stop-color="#fff" stop-opacity="0"/></linearGradient>
            </defs>${out.join('')}</svg>`;
    }

    css({ barOpacity, trackColor, trackOpacity }) {
        const num = (v, fallback) => (Number.isFinite(Number(v)) ? Math.min(1, Math.max(0, Number(v))) : fallback);
        // Stehende Gehäuse in breiten Karten nicht riesig werden lassen
        const maxH = this.shape === 'standing' ? Math.min(900, 170 + this.rows * 88) : Math.min(560, 200 + this.cols * 70);
        return `
            .battery-view { width: 100%; display: flex; justify-content: center; }
            .battery-svg { width: 100%; height: auto; max-height: ${maxH}px; display: block; overflow: visible; }
            .bat-cell { cursor: pointer; }
            .bat-liquid polygon { fill: var(--lq, #43a047); }
            .bat-liquid { opacity: ${num(barOpacity, 0.6)}; }
            .bat-liquid .lq-line { fill: none; stroke: rgba(255,255,255,0.6); stroke-width: 1.4; }
            .bat-track { fill: ${trackColor === 'gradient' ? 'url(#bat-range)' : (trackColor || 'transparent')}; opacity: ${num(trackOpacity, 0.25)}; }
            .bat-glow { fill: none; }
            .bat-cell.max-cell .bat-glow { fill: url(#bat-glow-max); }
            .bat-cell.min-cell .bat-glow { fill: url(#bat-glow-min); }
            .bat-liquid .lq-shade { fill: rgba(0,0,0,0.38); }
            .bat-liquid .lq-gloss { fill: rgba(255,255,255,0.32); }
            .bat-glass { stroke: rgba(255,255,255,0.3); stroke-width: 0.9; stroke-linejoin: round; }
            .bat-cell:hover .bat-glass { stroke: rgba(255,255,255,0.75); }
            .bat-name { font: 700 20px sans-serif; fill: #fff; opacity: 0.85; }
            .bat-badge { fill: rgba(0,0,0,0.55); }
            .bat-val { font: 700 27px sans-serif; fill: #fff; text-anchor: middle; }
            .bat-edges { fill: none; stroke: none; stroke-width: 2.8; stroke-linecap: round; stroke-dasharray: 5 6; pointer-events: none; }
            .bat-cell.balancing .bat-edges { stroke: #ff9800; }
            .bat-cell.receiving .bat-edges { stroke: #40b4ff; }
            .bat-cell.balancing .bat-glass, .bat-cell.receiving .bat-glass { stroke: none; }
            .bat-bolt { display: none; fill: #ffb300; stroke: rgba(0,0,0,0.65); stroke-width: 2; paint-order: stroke; }
            .bat-labels { pointer-events: none; }
            .bat-label.balancing .bat-bolt { display: inline; }
            .bat-shimmer, .bat-heat { display: none; }
            .bat-heat path { fill: none; stroke: #ff9800; stroke-width: 2.4; stroke-linecap: round; }
            .bat-cell.heating .bat-heat { display: inline; pointer-events: none; }
            .bat-flow { fill: none; pointer-events: none; stroke-linecap: round; }
            .bat-flow.track { stroke: rgba(255,152,0,0.38); stroke-width: 2.5; }
            .bat-flow.dots { stroke: #ffc107; stroke-width: 5; stroke-dasharray: 0.1 16; }
            .bat-current { fill: none; stroke: none; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 0.1 11; }
            .battery-view.charging .bat-current { stroke: #69f0ae; }
            .battery-view.discharging .bat-current { stroke: #64b5f6; }
            .bat-led.on { fill: var(--soc-color, #66bb6a); }
            .bat-status { fill: rgba(0,0,0,0.45); }
            .battery-view.charging .bat-status { fill: #00e676; }
            .battery-view.discharging .bat-status { fill: #42a5f5; }
            .battery-view.is-balancing .bat-status { fill: #ff9800; }
            .battery-view.animated .bat-flow.dots { animation: bat-dash 0.9s linear infinite; }
            .battery-view.animated.charging .bat-current { animation: bat-current 0.8s linear infinite; }
            .battery-view.animated.discharging .bat-current { animation: bat-current 0.8s linear infinite reverse; }
            .battery-view.animated.charging .bat-shimmer, .battery-view.animated.discharging .bat-shimmer { display: inline; animation: bat-shimmer 2.2s linear infinite; }
            .battery-view.animated.discharging .bat-shimmer { animation-direction: reverse; }
            .battery-view.animated .bat-label.balancing .bat-bolt { animation: bat-pulse 1.4s ease-in-out infinite; }
            .battery-view.animated .bat-edges { animation: bat-edges 1.1s linear infinite; }
            .battery-view.animated .bat-heat path { animation: bat-heat 1.6s ease-out infinite; }
            .battery-view.animated .bat-heat path:nth-child(2) { animation-delay: -0.55s; }
            .battery-view.animated .bat-heat path:nth-child(3) { animation-delay: -1.1s; }
            @keyframes bat-dash { to { stroke-dashoffset: -16.1; } }
            @keyframes bat-edges { to { stroke-dashoffset: -11; } }
            @keyframes bat-current { to { stroke-dashoffset: 11.1; } }
            @keyframes bat-shimmer { from { transform: translateY(100%); } to { transform: translateY(-100%); } }
            @keyframes bat-pulse { 50% { opacity: 0.4; } }
            @keyframes bat-heat { 0% { transform: translateY(6px); opacity: 0; } 35% { opacity: 1; } 100% { transform: translateY(-9px); opacity: 0; } }
            .bat-shimmer { transform-box: fill-box; }
            @media (prefers-reduced-motion: reduce) {
                .battery-view.animated * { animation: none !important; }
                .battery-view.animated .bat-shimmer { display: none !important; }
            }
        `;
    }
}
