// gallery.js — header controls shared by the read-only galleries (components.html, templates.html).
// Each page renders its tiles first, then calls initGalleryControls(). Markup it expects:
// #darkModeToggle, [data-color-var] inputs in .g-swatch + #gColorReset, #gIconStyle buttons,
// #gScale + #gScaleOut, #gSearch + #gSearchClear, #gEmpty, and .g-category > .g-component blocks.
//
// Filter: a block with data-search is shown or hidden whole; a block without one is filtered
// tile by tile (.g-tile[data-search]) and hidden once none of its tiles match.
window.initGalleryControls = function initGalleryControls({ defaultScale = 0.85, scaleKey = 'galleryScale' } = {}) {
    const main = document.getElementById('gMain');
    const empty = document.getElementById('gEmpty');

    // Dark mode: same body class + localStorage key as the builder, so the setting is shared.
    const dark = document.getElementById('darkModeToggle');
    const applyDark = (on) => { document.body.classList.toggle('dark-mode', on); dark.checked = on; };
    applyDark(localStorage.getItem('darkMode') === 'true');
    dark.addEventListener('change', () => { localStorage.setItem('darkMode', dark.checked); applyDark(dark.checked); });

    // Text contrast: same rule as the builder's TextContrastAdjuster (ux-mock-bldr.js, not
    // loaded here) — anything with an inline background gets black or white text by luminance.
    // All reads first, then all writes: interleaving them makes every read restyle the whole
    // page, which on the template gallery (~160 full screens) took seconds per pass, so text
    // swapped in some places and not (yet) in others.
    const runContrast = () => {
        const updates = [];
        main.querySelectorAll('.g-frame [style*="background-color"], .g-frame [style*="background: var(--color"]').forEach(el => {
            const bg = getComputedStyle(el).backgroundColor;
            const rgb = bg && bg !== 'transparent' && bg.match(/\d+(\.\d+)?/g);
            if (!rgb || (rgb.length > 3 && +rgb[3] === 0)) return;
            updates.push([el, (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255 > 0.5 ? '#000000' : '#FFFFFF']);
        });
        main.querySelectorAll('.g-frame').forEach(frame => window.accentContrast?.updateAll(frame));
        updates.forEach(([el, color]) => {
            el.style.color = color;
            el.setAttribute('data-g-contrast', '');   // its text inherits this (css/gallery.css)
            if (el.classList.contains('data-table-header-bg')) {
                const thead = el.parentElement?.querySelector('.data-table-main > thead');
                if (thead) thead.style.color = color;
            }
        });
    };
    // At most one pass per frame while a color picker is being dragged
    let contrastFrame = 0;
    const updateContrast = () => {
        if (contrastFrame) return;
        contrastFrame = requestAnimationFrame(() => { contrastFrame = 0; runContrast(); });
    };

    // Theme colors: inline CSS vars on <html>, as the builder's Theme tab sets them. Gallery-only
    // preference (localStorage, shared by both galleries) — the builder keeps colors per project.
    const colorInputs = document.querySelectorAll('[data-color-var]');
    const rootStyle = document.documentElement.style;
    const COLOR_KEY = 'galleryColors';
    const defaults = {};
    colorInputs.forEach(inp => { defaults[inp.dataset.colorVar] = getComputedStyle(document.documentElement).getPropertyValue(inp.dataset.colorVar).trim(); });
    const applyColors = (colors) => {
        colorInputs.forEach(inp => {
            const v = inp.dataset.colorVar;
            if (colors[v]) rootStyle.setProperty(v, colors[v]); else rootStyle.removeProperty(v);
            inp.value = colors[v] || defaults[v];
            inp.closest('.g-swatch').style.background = inp.value;
        });
        updateContrast();
    };
    let savedColors = {};
    try { savedColors = JSON.parse(localStorage.getItem(COLOR_KEY)) || {}; } catch (e) { /* ignore bad data */ }
    applyColors(savedColors);
    const setColor = (v, hex) => {
        savedColors[v] = hex;
        localStorage.setItem(COLOR_KEY, JSON.stringify(savedColors));
        applyColors(savedColors);
    };
    const colorPop = initColorPopover(colorInputs, setColor);
    // No iro (CDN didn't load): the browser's own picker in each swatch
    if (!colorPop) colorInputs.forEach(inp => inp.addEventListener('input', () => setColor(inp.dataset.colorVar, inp.value)));
    document.getElementById('gColorReset').addEventListener('click', () => {
        savedColors = {};
        localStorage.removeItem(COLOR_KEY);
        applyColors(savedColors);
        colorPop?.sync();
    });
    dark.addEventListener('change', updateContrast);

    // Icon style: same <html data-icon-style> hook the builder's Theme tab sets (css/icon-styles.css).
    // Gallery-only preference — the builder keeps it per project.
    const iconBtns = document.querySelectorAll('#gIconStyle button');
    const applyIconStyle = (style) => {
        if (!['ph-regular', 'ph-fill', 'ph-duotone'].includes(style)) style = '';
        if (style) document.documentElement.setAttribute('data-icon-style', style);
        else document.documentElement.removeAttribute('data-icon-style');
        iconBtns.forEach(b => {
            const on = b.dataset.iconStyle === style;
            b.classList.toggle('active', on);
            b.setAttribute('aria-checked', on ? 'true' : 'false');
        });
    };
    applyIconStyle(localStorage.getItem('galleryIconStyle') || '');
    iconBtns.forEach(b => b.addEventListener('click', () => {
        applyIconStyle(b.dataset.iconStyle);
        localStorage.setItem('galleryIconStyle', b.dataset.iconStyle);
    }));

    // Scale (per page: whole screens want a smaller default than single components)
    const scale = document.getElementById('gScale');
    const scaleOut = document.getElementById('gScaleOut');
    const applyScale = (s) => {
        document.body.style.setProperty('--scale', s);
        scaleOut.textContent = Math.round(s * 100) + '%';
        scale.value = s;
    };
    applyScale(parseFloat(localStorage.getItem(scaleKey)) || defaultScale);
    scale.addEventListener('input', () => { applyScale(scale.value); localStorage.setItem(scaleKey, scale.value); });

    // Filter: every word of the query must appear
    const search = document.getElementById('gSearch');
    const clearBtn = document.getElementById('gSearchClear');
    const clearSearch = () => {
        search.value = '';
        search.dispatchEvent(new Event('input'));
        search.focus();
    };
    clearBtn.addEventListener('click', clearSearch);
    search.addEventListener('keydown', (e) => { if (e.key === 'Escape' && search.value) { e.preventDefault(); clearSearch(); } });
    search.addEventListener('input', () => {
        clearBtn.hidden = !search.value;
        const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const hit = (el) => words.every(w => el.dataset.search.includes(w));
        let shown = 0;
        document.querySelectorAll('.g-category').forEach(section => {
            let any = false;
            section.querySelectorAll('.g-component').forEach(block => {
                let show;
                if (block.dataset.search != null) {
                    show = hit(block);
                } else {
                    show = false;
                    block.querySelectorAll('.g-tile[data-search]').forEach(tile => {
                        tile.hidden = !hit(tile);
                        if (!tile.hidden) show = true;
                    });
                }
                block.hidden = !show;
                if (show) { any = true; shown++; }
            });
            section.hidden = !any;
        });
        empty.style.display = shown ? 'none' : 'block';
    });
};

// Theme colors popover: one iro wheel with all three colors on it (primary / secondary / accent),
// same settings as the builder's Theme tab picker (index.html #theme-color-picker). A header
// swatch opens it with its color active; the strip under the wheel picks the active one, the hex
// field types it. The swatches' <input type=color> stay as the fallback when iro didn't load
// (returns null then). Returns { sync() } to redraw the wheel after the colors change elsewhere.
function initColorPopover(colorInputs, setColor) {
    if (typeof iro === 'undefined' || !iro.ColorPicker || !colorInputs.length) return null;
    const inputs = [...colorInputs];
    const NAMES = { '--color-primary': 'Primary', '--color-secondary': 'Secondary', '--color-accent': 'Accent' };
    const HEX = /^#[0-9a-f]{6}$/i;
    const hexOf = (inp) => inp.value.toLowerCase();

    const pop = document.createElement('div');
    pop.className = 'g-color-pop';
    pop.id = 'gColorPop';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Theme colors');
    pop.innerHTML = '<div class="g-color-wheel"></div><ul class="g-color-list"></ul>'
        + '<label class="g-color-hex"><span></span><input type="text" maxlength="7" spellcheck="false" aria-label="Hex color"></label>';
    document.body.appendChild(pop);
    const list = pop.querySelector('.g-color-list');
    const hexLabel = pop.querySelector('.g-color-hex span');
    const hex = pop.querySelector('.g-color-hex input');

    const picker = new iro.ColorPicker(pop.querySelector('.g-color-wheel'), {
        width: 190,
        colors: inputs.map(hexOf),
        handleRadius: 7, borderWidth: 1, activeHandleRadius: 11,
        borderColor: '#fff', wheelAngle: 90, sliderSize: 22,
    });

    list.innerHTML = inputs.map((inp, i) => `<li><button type="button" data-index="${i}" title="${NAMES[inp.dataset.colorVar] || ''} color">`
        + `<span class="g-color-chip"></span><span class="g-color-code"></span></button></li>`).join('');
    const redraw = () => {
        const active = picker.color.index;
        picker.colors.forEach((c, i) => {
            const b = list.children[i]?.firstElementChild;
            if (!b) return;
            b.querySelector('.g-color-chip').style.background = c.hexString;
            b.querySelector('.g-color-code').textContent = c.hexString;
            b.classList.toggle('active', i === active);
            b.setAttribute('aria-pressed', i === active ? 'true' : 'false');
        });
        hexLabel.textContent = NAMES[inputs[active].dataset.colorVar] || '';
        if (document.activeElement !== hex) hex.value = picker.color.hexString;
        inputs.forEach((inp, i) => inp.closest('.g-swatch').classList.toggle('g-swatch-active', !pop.hidden && i === active));
    };
    picker.on('input:change', c => { setColor(inputs[c.index].dataset.colorVar, c.hexString); redraw(); });
    picker.on('color:setActive', redraw);
    list.addEventListener('click', e => {
        const b = e.target.closest('button[data-index]');
        if (b) picker.setActiveColor(+b.dataset.index);
    });
    hex.addEventListener('change', () => {
        let v = hex.value.trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + v.slice(1).split('').map(ch => ch + ch).join('');
        if (!HEX.test(v)) { hex.value = picker.color.hexString; return; }
        picker.color.hexString = v;
        setColor(inputs[picker.color.index].dataset.colorVar, picker.color.hexString);
        redraw();
    });
    hex.addEventListener('keydown', e => { if (e.key === 'Enter') hex.blur(); });

    const sync = () => {
        inputs.forEach((inp, i) => { if (picker.colors[i] && picker.colors[i].hexString !== hexOf(inp)) picker.colors[i].hexString = hexOf(inp); });
        redraw();
    };
    const place = () => {
        const r = inputs[0].closest('.g-colors').getBoundingClientRect();
        const w = pop.offsetWidth;
        pop.style.top = (r.bottom + 8) + 'px';
        pop.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    };
    const open = (index) => {
        pop.hidden = false;
        sync();
        picker.setActiveColor(index);
        place();
        redraw();
    };
    const close = () => {
        if (pop.hidden) return;
        pop.hidden = true;
        redraw();
    };

    inputs.forEach((inp, i) => {
        const sw = inp.closest('.g-swatch');
        // The swatch becomes a button: its native input is only the no-iro fallback
        inp.disabled = true;
        inp.tabIndex = -1;
        sw.tabIndex = 0;
        sw.setAttribute('role', 'button');
        sw.setAttribute('aria-haspopup', 'dialog');
        sw.classList.add('g-swatch-iro');
        const toggle = (e) => {
            e.preventDefault();
            if (!pop.hidden && picker.color.index === i) close(); else open(i);
        };
        sw.addEventListener('click', toggle);
        sw.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggle(e); });
    });
    document.addEventListener('pointerdown', e => {
        if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.g-swatch')) close();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { close(); inputs[picker.color.index].closest('.g-swatch').focus(); } });
    addEventListener('resize', () => { if (!pop.hidden) place(); });
    return { sync };
}
