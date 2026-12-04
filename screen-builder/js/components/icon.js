// Component registry module — see docs/component-module-migration.md
// icon: one Font Awesome icon (click it for the icon picker), with alignment arrows.
//
// Variants (owned here; setupVariants falls through to variants()) — the shape around the glyph:
//   0 Plain        <i> straight in .iconContainerClass, its color inline on the <i> (the original
//                  markup, so projects saved before shapes existed are this variant unchanged)
//   1 Soft badge   a tinted circle in the icon's color
//   2 Solid        a filled rounded square; the glyph is black / white (TextContrastAdjuster)
//   3 Ring         a circle outline in the icon's color
//   4 Halo         two soft rings around the glyph (success / confirmation screens)
// Shaped variants wrap the <i> in .icon-shape.icon-shape-<name>; the color lives on it, as
// --icon-color (solid: background-color), so the swatches find it. The shape is drawn from the
// glyph's own font-size (CSS em on the <i>), so the size is the <i>'s inline font-size in every
// variant. Switching variants keeps the glyph, size and alignment, and the color when it was
// changed from the left variant's own default (beforeVariantChange → afterVariantChange).
//
// Colors: the theme's primary / secondary / accent plus the text color (--color-text, defined on
// .iconContainerClass as the text color there, so it follows a screen background's tone).
//
// Size — editor chrome, rebuilt by setup(), never saved:
//   .resize-handle    the usual corner grip, on the glyph's / shape's bottom-right corner: drag
//                     it (snaps to STEP px, Shift: 1px). One undo step (body.sb-icon-resizing
//                     holds history's commit, js/history.js).
//   .icon-size-ctrls  the size pill ("24"), at the bottom-left of the component, half on its edge
//                     (the variant arrows keep the top, the swatches the bottom-right). Drag it up / down to resize; a click
//                     opens #icon-size-pop: quick sizes (SIZES) + a typed px — the spacer's
//                     size popover, same look (adjustableSpace.js).
//
// Options (js/component-options.js), both saved inside / on the glyph's <i>, so one place
// serves every variant; variant switches carry them:
//   Badge         .icon-badge: editable text on the glyph's / shape's top-right corner, a dot when empty
//   Fill on tap   data-tap-toggle: the glyph is drawn as its outline and, in Play, each tap fills
//                 it in / empties it (.tap-on, the player's copy only; a link on it still runs).
//                 CSS does the drawing, so it works in every icon style. Only for glyphs that have
//                 an outline twin (TAP_GLYPHS).
// Only <button>s change on hover / refresh: the save observer ignores them (projectSys.js).
window.Components = window.Components || {};

(function () {
    const DEFAULT = 24, MIN = 10, MAX = 200, STEP = 2;
    const SIZES = [['S', 16], ['M', 24], ['L', 40], ['XL', 64]];
    const GLYPH = 'fa-solid fa-bolt-lightning';

    // [shape class (null = plain), name, color property, default color]. The shape classes are
    // built as `icon-shape-${shape}`: icon-shape-soft, icon-shape-solid, icon-shape-ring,
    // icon-shape-halo (css/componentVariants.css ICON, marked keep:)
    const SHAPES = [
        [null, 'Plain', 'color', 'var(--color-accent)'],
        ['soft', 'Soft badge', '--icon-color', 'var(--color-primary)'],
        ['solid', 'Solid', 'background-color', 'var(--color-primary)'],
        ['ring', 'Ring', '--icon-color', 'var(--color-primary)'],
        ['halo', 'Halo', '--icon-color', 'var(--color-primary)'],
    ];

    // Every glyph Font Awesome Free (6.7) has both as solid and as outline, plus the picker's aliases
    const TAP_GLYPHS = new Set(`
        address-book address-card bell bell-slash bookmark building calendar calendar-check
        calendar-days calendar-minus calendar-plus calendar-xmark chart-bar chess-bishop chess-king
        chess-knight chess-pawn chess-queen chess-rook circle circle-check circle-dot circle-down
        circle-left circle-pause circle-play circle-question circle-right circle-stop circle-up
        circle-user circle-xmark clipboard clock clone closed-captioning comment comment-dots comments
        compass copy copyright credit-card envelope envelope-open eye eye-slash face-angry face-dizzy
        face-flushed face-frown face-frown-open face-grimace face-grin face-grin-beam
        face-grin-beam-sweat face-grin-hearts face-grin-squint face-grin-squint-tears face-grin-stars
        face-grin-tears face-grin-tongue face-grin-tongue-squint face-grin-tongue-wink face-grin-wide
        face-grin-wink face-kiss face-kiss-beam face-kiss-wink-heart face-laugh face-laugh-beam
        face-laugh-squint face-laugh-wink face-meh face-meh-blank face-rolling-eyes face-sad-cry
        face-sad-tear face-smile face-smile-beam face-smile-wink face-surprise face-tired file
        file-audio file-code file-excel file-image file-lines file-pdf file-powerpoint file-video
        file-word file-zipper flag floppy-disk folder folder-closed folder-open font-awesome futbol gem
        hand hand-back-fist hand-lizard hand-peace hand-point-down hand-point-left hand-point-right
        hand-point-up hand-pointer hand-scissors hand-spock handshake hard-drive heart hospital
        hourglass hourglass-half id-badge id-card image images keyboard lemon life-ring lightbulb map
        message money-bill-1 moon newspaper note-sticky object-group object-ungroup paper-plane paste
        pen-to-square rectangle-list rectangle-xmark registered share-from-square snowflake square
        square-caret-down square-caret-left square-caret-right square-caret-up square-check square-full
        square-minus square-plus star star-half star-half-stroke sun thumbs-down thumbs-up trash-can
        user window-maximize window-minimize window-restore edit question-circle
    `.trim().split(/\s+/).map(n => `fa-${n}`));
    const canTap = glyph => [...glyph.classList].some(c => TAP_GLYPHS.has(c));
    const BADGE_MAX = 4;

    // Markup of one variant. glyph / size / color default to the variant's own.
    function markup(variant = 0, { glyph = GLYPH, size = DEFAULT, color } = {}) {
        const [shape, , prop, fallback] = SHAPES[variant] || SHAPES[0];
        const c = color || fallback;
        if (!shape) {
            return `<div class="iconContainerClass align-content"><i class="${glyph} icon-container" style="color: ${c}; font-size: ${size}px;"></i></div>`;
        }
        return `<div class="iconContainerClass align-content"><div class="icon-shape icon-shape-${shape}" style="${prop}: ${c};"><i class="${glyph}" style="font-size: ${size}px;"></i></div></div>`;
    }

    // ---- reading / writing an icon ---------------------------------------------------------
    const rootOf = el => !el ? null
        : el.classList?.contains('iconContainerClass') ? el
        : el.querySelector?.('.iconContainerClass');
    const shapeOf = root => root?.querySelector(':scope > .icon-shape') || null;
    const glyphOf = root => root?.querySelector(':scope > i:not(.alignment-arrow), :scope > .icon-shape > i') || null;
    // The element the corner grip sits on: the shape, or the plain glyph
    const boxOf = root => shapeOf(root) || glyphOf(root);
    const variantOf = root => {
        const shape = shapeOf(root);
        if (!shape) return 0;
        const i = SHAPES.findIndex(([s]) => s && shape.classList.contains(`icon-shape-${s}`));
        return i < 0 ? 0 : i;
    };
    const sizeOf = root => {
        const glyph = glyphOf(root);
        return Math.round(parseFloat(glyph?.style.fontSize) || parseFloat(glyph && getComputedStyle(glyph).fontSize) || DEFAULT);
    };
    // [element, property] holding the icon's color
    function colorSlot(root) {
        const v = variantOf(root);
        const el = v ? shapeOf(root) : glyphOf(root);
        return [el, SHAPES[v][2]];
    }
    function colorOf(root) {
        const [el, prop] = colorSlot(root);
        return el?.style.getPropertyValue(prop).trim() || '';
    }

    function setSize(root, px) {
        const glyph = glyphOf(root);
        if (!glyph) return DEFAULT;
        const size = Math.min(MAX, Math.max(MIN, Math.round(px)));
        const v = `${size}px`;
        if (glyph.style.fontSize !== v) glyph.style.fontSize = v;
        refresh(root);
        return size;
    }

    function setColor(root, value) {
        const [el, prop] = colorSlot(root);
        if (!el || !value) return;
        el.style.setProperty(prop, value);
        if (prop === 'background-color') window.TextContrastAdjuster?.updateElementContrast(el);
    }

    // Glyph classes (Font Awesome / Phosphor), without the plain variant's own hook class
    const glyphClasses = glyph => [...glyph.classList].filter(c => c !== 'icon-container').join(' ');

    function setGlyph(root, classes) {
        const glyph = glyphOf(root);
        if (!glyph || !classes) return;
        glyph.className = variantOf(root) ? classes : `${classes} icon-container`;
        checkTap(glyph);
    }

    // ---- options: badge, fill on tap ----------------------------------------------------------
    const badgeOf = glyph => glyph?.querySelector(':scope > .icon-badge') || null;

    // text: the badge's text ('' = a dot), null = no badge
    function setBadge(root, text) {
        const glyph = glyphOf(root);
        if (!glyph) return;
        badgeOf(glyph)?.remove();
        if (text == null) return;
        const badge = document.createElement('span');
        badge.className = 'icon-badge usa';
        badge.setAttribute('contenteditable', 'true');
        badge.setAttribute('spellcheck', 'false');
        badge.textContent = text;
        glyph.appendChild(badge);
    }

    // A new glyph with no outline twin can't fill in on tap (also called by the icon picker)
    function checkTap(glyph) {
        if (glyph.hasAttribute('data-tap-toggle') && !canTap(glyph)) glyph.removeAttribute('data-tap-toggle');
    }

    const editedBadge = e => e.target.closest?.('#mockZone .icon-badge');
    document.addEventListener('keydown', e => {
        if (e.key === 'Enter' && editedBadge(e)) { e.preventDefault(); e.target.blur(); }
    });
    document.addEventListener('input', e => {
        const badge = editedBadge(e);
        if (!badge || badge.textContent.length <= BADGE_MAX) return;
        badge.textContent = badge.textContent.slice(0, BADGE_MAX);
        const sel = getSelection();
        sel.selectAllChildren(badge);
        sel.collapseToEnd();
    });
    // Emptied: drop the <br> browsers leave, so it's :empty (a dot)
    document.addEventListener('focusout', e => {
        const badge = editedBadge(e);
        if (badge && !badge.textContent.trim()) badge.textContent = '';
    });

    // Templates: { glyph, size, color, badge } on an icon (or anything containing one)
    function set(el, { glyph, size, color, badge } = {}) {
        const root = rootOf(el);
        if (!root) return;
        if (glyph) setGlyph(root, glyph);
        if (size) setSize(root, size);
        if (color) setColor(root, color);
        if (badge !== undefined) setBadge(root, badge);
    }

    // ---- chrome ------------------------------------------------------------------------------
    function button(cls, html, title) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `${cls} non-editable`;
        b.innerHTML = html;
        if (title) b.title = title;
        return b;
    }

    function buildCorner() {
        const corner = document.createElement('div');
        corner.className = 'resize-handle icon-resize-handle';
        corner.title = 'Drag to resize (Shift: 1px steps)';
        const icon = document.createElement('div');
        icon.className = 'reszie-icon';
        corner.appendChild(icon);
        return corner;
    }

    function buildSizeCtrls() {
        const group = document.createElement('div');
        group.className = 'icon-size-ctrls';
        group.appendChild(button('icon-size-px', '', 'Icon size: drag up / down, or click for quick sizes'));
        return group;
    }

    // The size pill's text
    function refresh(root) {
        const pill = root?.querySelector(':scope > .icon-size-ctrls .icon-size-px');
        const text = String(sizeOf(root));
        if (pill && pill.textContent !== text) pill.textContent = text;
    }

    // ---- drag (the corner) and clicks (quick sizes, the pill) -------------------------------
    const CONTROLS = '.iconContainerClass :is(.icon-size-ctrls, .icon-resize-handle)';
    let drag = null, swallowClick = false;

    document.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        const ctrl = e.target.closest?.(CONTROLS);
        if (!ctrl || !ctrl.closest('.canvas')) return;
        e.stopPropagation();      // not a component drag (Sortable), a pan or the icon picker
        // The corner (diagonal) or the size pill (up / down, like the spacer's; a plain click opens its popover)
        const pill = e.target.closest('.icon-size-px');
        const grip = pill || ctrl;
        if (!pill && !ctrl.classList.contains('icon-resize-handle')) return;
        const root = ctrl.closest('.iconContainerClass');
        const box = boxOf(root);
        if (!box) return;
        // Zoom is a transform: pointer px → the icon's own px
        const scale = box.getBoundingClientRect().width / (box.offsetWidth || 1) || 1;
        drag = { root, grip, pill, scale, pointerId: e.pointerId, x: e.clientX, y: e.clientY,
                 size: sizeOf(root), box: box.offsetWidth || sizeOf(root), moved: false };
        grip.setPointerCapture(e.pointerId);
        e.preventDefault();
    }, true);

    document.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.pointerId) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (!drag.moved) {
            if (Math.hypot(dx, dy) < 3) return;
            drag.moved = true;
            closePop();
            document.body.classList.add('sb-icon-resizing');
            if (drag.pill) {
                document.body.classList.add('sb-icon-resizing-ns');
                drag.pill.parentElement.classList.add('open');   // stays shown while dragged
            }
        }
        // The box's new width, from the mean of both axes (pill: down = bigger); the glyph scales with it
        const box = drag.box + (drag.pill ? dy : (dx + dy) / 2) / drag.scale;
        let size = drag.size * box / drag.box;
        if (!e.shiftKey) size = Math.round(size / STEP) * STEP;
        setSize(drag.root, size);
    }, true);

    function endDrag(e) {
        if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;
        const { grip, pill, moved } = drag;
        if (grip.hasPointerCapture?.(drag.pointerId)) grip.releasePointerCapture(drag.pointerId);
        document.body.classList.remove('sb-icon-resizing', 'sb-icon-resizing-ns');
        if (moved) pill?.parentElement.classList.remove('open');
        drag = null;
        if (moved) {
            swallowClick = true;
            setTimeout(() => { swallowClick = false; }, 0);
        }
    }
    document.addEventListener('pointerup', endDrag, true);
    document.addEventListener('pointercancel', endDrag, true);
    window.addEventListener('blur', () => endDrag());

    document.addEventListener('click', e => {
        const ctrl = e.target.closest?.(CONTROLS);
        if (!swallowClick && !ctrl) return;
        e.stopPropagation();
        e.preventDefault();
        if (swallowClick) { swallowClick = false; return; }   // the click after a drag
        const root = ctrl.closest('.iconContainerClass');
        if (e.target.closest('.icon-size-px')) pop && popRoot === root ? closePop() : openPop(root);
    }, true);

    // The pill follows edits made elsewhere (undo, live sync, templates)
    document.addEventListener('pointerover', e => {
        const root = e.target.closest?.('.canvas .component-container[data-component-type="icon"] .iconContainerClass');
        if (root && !e.target.closest('.icon-size-ctrls')) refresh(root);
    }, { passive: true });

    // ---- popover (#icon-size-pop: quick sizes + a typed size; #space-pop's look) -------------
    let pop = null, popRoot = null;

    function closePop() {
        if (!pop) return;
        pop.remove();
        pop = null;
        popRoot?.querySelector(':scope > .icon-size-ctrls')?.classList.remove('open');
        popRoot = null;
    }

    function openPop(root) {
        closePop();
        popRoot = root;
        pop = document.createElement('div');
        pop.id = 'icon-size-pop';
        pop.className = 'sb-pop space-pop icon-size-pop';
        pop.setAttribute('role', 'dialog');
        pop.setAttribute('aria-label', 'Icon size');
        const cur = sizeOf(root);
        pop.innerHTML = /*html*/`
            <div class="sb-pop-row">
                <span class="sb-pop-label">Size</span>
                <div class="sb-pop-seg space-pop-presets" role="group" aria-label="Quick sizes">
                    ${SIZES.map(([label, px]) => {
                        const on = px === cur;
                        return `<button type="button" class="sb-pop-btn icon-size-preset${on ? ' active' : ''}" data-px="${px}" aria-pressed="${on}" title="${px}px">${label}</button>`;
                    }).join('')}
                </div>
            </div>
            <div class="sb-pop-row">
                <span class="sb-pop-label">Custom</span>
                <input type="number" class="sb-pop-time space-pop-px" min="${MIN}" max="${MAX}" step="1" value="${cur}" aria-label="Size in px">
                <span class="space-pop-unit">px</span>
            </div>`;
        document.body.appendChild(pop);
        root.querySelector(':scope > .icon-size-ctrls')?.classList.add('open');

        const input = pop.querySelector('.space-pop-px');
        const apply = () => {
            const v = parseFloat(input.value);
            if (Number.isFinite(v)) input.value = setSize(root, v);
        };
        input.addEventListener('change', apply);
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); apply(); closePop(); }
        });
        pop.querySelectorAll('.icon-size-preset').forEach(b => b.addEventListener('click', () => {
            setSize(root, +b.dataset.px);
            closePop();
        }));

        const anchor = root.querySelector(':scope > .icon-size-ctrls .icon-size-px') || root;
        const r = anchor.getBoundingClientRect();
        const w = pop.offsetWidth, h = pop.offsetHeight;
        const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
        let top = r.bottom + 8;
        if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 8);
        pop.style.left = `${left}px`;
        pop.style.top = `${top}px`;
        input.focus();
        input.select();
    }

    document.addEventListener('pointerdown', e => {
        if (pop && !pop.contains(e.target) && !e.target.closest?.('.icon-size-ctrls .icon-size-px')) closePop();
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) closePop(); });
    document.addEventListener('editorzoomchange', closePop);
    document.addEventListener('wheel', e => { if (pop && !pop.contains(e.target)) closePop(); }, { capture: true, passive: true });
    document.addEventListener('scroll', e => { if (pop && !pop.contains(e.target)) closePop(); }, { capture: true, passive: true });

    // ---- the module ---------------------------------------------------------------------------
    window.Components.icon = {
        DEFAULT, MIN, MAX, SIZES, SHAPES,
        variants() { return SHAPES.map((_, i) => markup(i)); },
        markup,

        // A fresh icon (variant 0), or a working copy of a saved / duplicated one
        create(original) {
            let root;
            if (original) {
                root = original.cloneNode(true);
            } else {
                const temp = document.createElement('div');
                temp.innerHTML = markup(0);
                root = temp.firstElementChild;
            }
            this.setup(root);
            return root;
        },

        // What the next variant keeps (see the header)
        beforeVariantChange(content) {
            const root = rootOf(content);
            const glyph = glyphOf(root);
            if (!glyph) return null;
            const color = colorOf(root);
            return {
                glyph: glyphClasses(glyph),
                size: sizeOf(root),
                color: color && color !== SHAPES[variantOf(root)][3] ? color : null,
                align: root.style.justifyContent || '',
                alignment: root.getAttribute('data-alignment'),
                badge: badgeOf(glyph),
                tap: glyph.hasAttribute('data-tap-toggle'),
            };
        },

        afterVariantChange(content, container, kept) {
            const root = rootOf(content);
            if (!root) return;
            if (kept) {
                setGlyph(root, kept.glyph);
                const glyph = glyphOf(root);
                if (glyph) {
                    glyph.style.fontSize = `${kept.size}px`;
                    glyph.toggleAttribute('data-tap-toggle', kept.tap);
                    // the badge itself moves over (a variant seen before may bring an old one)
                    badgeOf(glyph)?.remove();
                    if (kept.badge) glyph.appendChild(kept.badge);
                }
                if (kept.color) setColor(root, kept.color);
                if (kept.align) root.style.justifyContent = kept.align;
                if (kept.alignment) root.setAttribute('data-alignment', kept.alignment);
            }
            const shape = shapeOf(root);
            if (shape?.style.backgroundColor) {
                requestAnimationFrame(() => window.TextContrastAdjuster?.updateElementContrast(shape));
            }
            const controls = this.setup(root);
            controls?.setAlignment?.(root.style.justifyContent || 'center');
            controls?.hideArrows?.();
        },

        // Editor wiring. Accepts the .iconContainerClass, the component's content or container.
        // Safe to call repeatedly (insert, load, duplicate, undo, live sync, variant switch).
        // Returns the alignment controls.
        setup(el) {
            const root = rootOf(el);
            const glyph = glyphOf(root);
            if (!glyph) return null;

            // The number field older builds made (chrome, never saved, but a live element
            // duplicated mid-session can still carry one)
            root.querySelectorAll(':scope > input.iconControls').forEach(n => n.remove());
            if (!glyph.style.fontSize) glyph.style.fontSize = `${sizeOf(root)}px`;

            const box = boxOf(root);
            root.querySelectorAll('.icon-resize-handle').forEach(n => { if (n.parentElement !== box) n.remove(); });
            if (!box.querySelector(':scope > .icon-resize-handle')) box.appendChild(buildCorner());
            if (!root.querySelector(':scope > .icon-size-ctrls')) root.appendChild(buildSizeCtrls());

            // Guard with a JS property, not an attribute: attributes survive cloneNode,
            // so a duplicated icon looked "already bound" while having no listener.
            if (!glyph._iconPickerBound) {
                glyph.addEventListener('click', (e) => {
                    if (e.target !== glyph) return;   // its corner grip
                    e.preventDefault();
                    showIconPicker(glyph);
                });
                glyph._iconPickerBound = true;
            }
            window.EDITOR_CHROME?.kbdClick(glyph, 'Icon: Enter to change');

            refresh(root);
            // Arrows that came in with rebuilt html (undo / live sync serialize a built icon):
            // createAlignmentControls only removes the ones it made on this element
            root.querySelectorAll(':scope > .alignment-arrow').forEach(a => a.remove());
            return createAlignmentControls(root);
        },

        // Option toggles (js/component-options.js)
        options(content) {
            const root = rootOf(content);
            const glyph = glyphOf(root);
            if (!glyph) return [];
            const badge = badgeOf(glyph);
            const tap = glyph.hasAttribute('data-tap-toggle');
            return [
                { key: 'badge', icon: 'fas fa-bell', title: badge ? 'Remove the badge' : 'Add a badge',
                  on: !!badge, toggle() {
                      if (badge) return setBadge(root, null);
                      setBadge(root, '3');
                      const added = badgeOf(glyph);   // selected: type to replace, Delete for a dot
                      added.focus({ preventScroll: true });
                      getSelection()?.selectAllChildren(added);
                  } },
                canTap(glyph)
                    ? { key: 'tap', icon: 'fas fa-circle-dot', title: tap ? 'Don\u2019t fill in when tapped' : 'Outline, fills in when tapped (in Play)',
                        on: tap, toggle: () => glyph.toggleAttribute('data-tap-toggle', !tap) }
                    : { key: 'tap', icon: 'fas fa-circle-dot', title: 'Fill in when tapped: needs an icon with an outline (heart, star, bell\u2026)',
                        disabled: true },
            ];
        },

        // Prototype player (on its copy of the screen): a tap fills the glyph in / empties it. With
        // a link on the icon or around it, the player calls tap() before running the link.
        play(container) {
            const root = rootOf(container);
            const glyph = glyphOf(root);
            if (!glyph?.hasAttribute('data-tap-toggle') || glyph._playBound) return;
            glyph._playBound = true;
            if (glyph.closest('[data-proto-action], [data-proto-message]')) return;
            const box = boxOf(root);
            box.classList.add('proto-tap');
            box.setAttribute('aria-pressed', 'false');
            box.addEventListener('click', () => {
                this.tap(box);
                box.setAttribute('aria-pressed', String(glyph.classList.contains('tap-on')));
            });
        },
        tap(el) {
            const glyph = el.closest?.('.iconContainerClass')?.querySelector('i[data-tap-toggle]');
            if (!glyph) return;
            glyph.classList.toggle('tap-on');
            glyph.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 180 });
        },

        checkTap,
        set, setSize, setColor, sizeOf: el => sizeOf(rootOf(el)),
    };
})();
