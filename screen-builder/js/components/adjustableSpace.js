// Component registry module — see docs/component-module-migration.md
// adjustableSpace: blank spacer (.blankSpace, its height inline). Shows a dashed outline on hover
// so it's visible while editing. The outline is CSS (css/componentVariants.css), not an inline
// style set on mouseenter/leave: that style was part of the component's html, so every hover was
// saved and live-synced (peers rebuilt the spacer, which replayed its blue pulse — the "blinking
// spacer"). Inline outlines older builds saved are removed by screen-schema migration 3.
//
// Sizing — editor chrome on the spacer's bottom edge, shown on hover, rebuilt here on insert /
// load / duplicate / undo / live sync, never saved. The duplicate button sits centered on the
// bottom edge; the grip leaves a gap for it:
//   .space-handle     the grip: drag either half up / down. Snaps to STEP px; Shift = 1px steps.
//                     The screen's undo step is taken when the drag ends (body.sb-space-resizing
//                     holds history's commit, js/history.js). On it:
//     .space-actions  left of the duplicate button: the size pill (.space-size: "28" / "Fill") —
//                     a grip too (drag it); a click without dragging opens #space-pop: quick
//                     sizes (PRESETS) and a px field for any other height.
//     .space-fill-btn right of the duplicate button: Fill remaining space on / off.
//   .resize-handle    the bottom-right corner grip every resizable component has (same look,
//                     ux-mock-bldr.js Resizer), dragged by this file's code like the bar: snaps,
//                     zoom-corrected, one undo step, ends Fill.
// A plain click anywhere else on the spacer changes nothing (it used to land on a range slider).
// Only <button>s change on hover / refresh: the save observer ignores them (projectSys.js).
//
// Fill remaining space: data-space-fill on .blankSpace (saved html, no schema change). The spacer
// grows to take the screen's leftover height, pushing what's below it to the bottom; its height
// stays as the least it takes. CSS: "Fill remaining space" in css/componentVariants.css. Only for
// spacers directly on the screen (.canvas-content), not inside columns / cards.
window.Components = window.Components || {};

(function () {
    const DEFAULT = 28, MIN = 4, MAX = 2000, STEP = 4;
    const PRESETS = [8, 16, 24, 32, 48];

    const spaceOf = root => !root ? null
        : root.classList?.contains('blankSpace') ? root
        : root.querySelector?.('.blankSpace');

    const heightOf = space => Math.round(parseFloat(space.style.height) || space.offsetHeight || DEFAULT);
    const isFill = space => space.hasAttribute('data-space-fill');
    // Fill needs the screen's flex column: only a spacer that is a screen-level component
    const canFill = space => !!space.closest('.component-container')?.parentElement?.classList.contains('canvas-content');

    function setHeight(space, px) {
        const h = Math.min(MAX, Math.max(MIN, Math.round(px)));
        const v = `${h}px`;
        if (space.style.height !== v) space.style.height = v;
        refresh(space);
        return h;
    }

    function setFill(space, on) {
        if (on) space.setAttribute('data-space-fill', '');
        else space.removeAttribute('data-space-fill');
        refresh(space);
    }

    // A fixed size (preset / typed / dragged) ends Fill
    function setSize(space, px) {
        if (isFill(space)) setFill(space, false);
        return setHeight(space, px);
    }

    // The insert pulse (css/componentVariants.css @keyframes pulse) again, after a size is picked
    // in the popover, so the new space shows before the popover's gone. A Web Animation: nothing
    // is written to the spacer, so nothing is saved, synced or undone.
    function pulse(space) {
        if (!space.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const color = getComputedStyle(space).getPropertyValue('--color-primary').trim() || '#076ace';
        space.animate([
            { backgroundColor: 'transparent' },
            { backgroundColor: color, opacity: 0.8, offset: 0.2 },
            { backgroundColor: 'transparent', opacity: 1 },
        ], { duration: 400, delay: 100, easing: 'ease-in-out' });
    }

    const toggleClass = (el, cls, on) => { if (el && el.classList.contains(cls) !== on) el.classList.toggle(cls, on); };

    function refresh(space) {
        const handle = space.querySelector(':scope > .space-handle');
        if (!handle) return;
        const fill = isFill(space), h = heightOf(space);
        const label = handle.querySelector('.space-size');
        const text = fill ? 'Fill' : String(h);
        if (label && label.textContent !== text) label.textContent = text;
        const fillBtn = handle.querySelector('.space-fill-btn');
        if (fillBtn) {
            toggleClass(fillBtn, 'active', fill);
            if (fillBtn.getAttribute('aria-pressed') !== String(fill)) fillBtn.setAttribute('aria-pressed', String(fill));
            const hide = !canFill(space);
            if (fillBtn.hidden !== hide) fillBtn.hidden = hide;
        }
    }

    function button(cls, html, title) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = cls;
        b.innerHTML = html;
        if (title) b.title = title;
        return b;
    }

    function buildHandle(space) {
        const handle = document.createElement('div');
        handle.className = 'space-handle';
        handle.title = 'Drag to change the space (Shift: 1px steps)';

        const actions = document.createElement('div');
        actions.className = 'space-actions';
        actions.append(button('space-size', '', 'Type a size'));

        const fill = button('space-fill-btn', '<i class="fa-solid fa-arrows-up-down"></i> Fill',
            'Fill remaining space: grows to push what\'s below it to the bottom of the screen');

        handle.append(actions, fill);
        space.append(handle);
        space.appendChild(buildCorner());
    }

    // The corner grip, as the Resizer builds it (same classes, so the same look and chrome entry);
    // no listeners of its own: the drag below handles it
    function buildCorner() {
        const corner = document.createElement('div');
        corner.className = 'resize-handle';
        corner.title = 'Drag to change the space (Shift: 1px steps)';
        const icon = document.createElement('div');
        icon.className = 'reszie-icon';
        corner.appendChild(icon);
        return corner;
    }

    // ---- drag (the grip) and clicks (its buttons) ---------------------------------------------
    let drag = null, swallowClick = false;
    const HANDLE = '.canvas .blankSpace > :is(.space-handle, .resize-handle)';
    const CONTROLS = '.canvas .blankSpace > :is(.space-handle, .resize-handle)';

    document.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        const ctrl = e.target.closest?.(CONTROLS);
        if (!ctrl) return;
        e.stopPropagation();      // not a component drag (Sortable), a pan or a selection
        const onSize = !!e.target.closest('.space-size');
        // A quick action: its click does it. The size pill drags like the bar (a click opens the field).
        if ((e.target.closest('button') && !onSize) || !ctrl.matches(HANDLE)) return;
        const space = ctrl.parentElement;
        // The bar shows the size while dragging (from the corner too): it takes .active
        const handle = space.querySelector(':scope > .space-handle') || ctrl;
        // Zoom is a transform: pointer px → the spacer's own px
        const scale = space.getBoundingClientRect().height / (space.offsetHeight || 1) || 1;
        drag = { space, handle, scale, pointerId: e.pointerId, y: e.clientY, h: heightOf(space), moved: false, onSize, grip: ctrl };
        ctrl.setPointerCapture(e.pointerId);
        e.preventDefault();       // no text selection / touch scroll
    }, true);

    document.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.pointerId) return;
        const dy = (e.clientY - drag.y) / drag.scale;
        if (!drag.moved) {
            if (Math.abs(e.clientY - drag.y) < 3) return;
            drag.moved = true;
            closePop();
            drag.handle.classList.add('active');
            document.body.classList.add('sb-space-resizing');
            // Dragging a filling spacer starts from the height it shows and gives it that size
            if (isFill(drag.space)) { drag.h = drag.space.offsetHeight; setFill(drag.space, false); }
        }
        let h = drag.h + dy;
        if (!e.shiftKey) h = Math.round(h / STEP) * STEP;
        setHeight(drag.space, h);
    }, true);

    function endDrag(e) {
        if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.pointerId)) return;
        const { space, handle, grip, moved, onSize } = drag;
        if (grip.hasPointerCapture?.(drag.pointerId)) grip.releasePointerCapture(drag.pointerId);
        handle.classList.remove('active');
        document.body.classList.remove('sb-space-resizing');
        drag = null;
        if (moved) {
            swallowClick = true;
            setTimeout(() => { swallowClick = false; }, 0);
        } else if (onSize && e?.type === 'pointerup') {
            pop && popSpace === space ? closePop() : openPop(space);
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
        const space = ctrl.parentElement;
        if (e.target.closest('.space-fill-btn')) { closePop(); setFill(space, !isFill(space)); }
        // (.space-size: opened on pointerup, when it wasn't dragged)
    }, true);

    // Whether Fill is offered depends on where the spacer is now (moved into a column…)
    document.addEventListener('pointerover', e => {
        const space = e.target.closest?.('.canvas .component-container[data-component-type="adjustableSpace"] .blankSpace');
        if (!space || e.target.closest('.space-handle, .resize-handle')) return;
        refresh(space);
    }, { passive: true });

    // ---- popover (#space-pop: quick sizes + a typed height; the .sb-pop look, dark in dark mode)
    let pop = null, popSpace = null;

    function closePop() {
        if (!pop) return;
        pop.remove();
        pop = null;
        popSpace?.querySelector(':scope > .space-handle')?.classList.remove('open');
        popSpace = null;
    }

    function openPop(space) {
        closePop();
        popSpace = space;
        pop = document.createElement('div');
        pop.id = 'space-pop';
        pop.className = 'sb-pop space-pop';
        pop.setAttribute('role', 'dialog');
        pop.setAttribute('aria-label', 'Space height');
        const fill = isFill(space), cur = heightOf(space);
        pop.innerHTML = /*html*/`
            <div class="sb-pop-row">
                <span class="sb-pop-label">Size</span>
                <div class="sb-pop-seg space-pop-presets" role="group" aria-label="Space sizes">
                    ${PRESETS.map(px => {
                        const on = !fill && px === cur;
                        return `<button type="button" class="sb-pop-btn space-preset${on ? ' active' : ''}" data-px="${px}" aria-pressed="${on}" title="${px}px">${px}</button>`;
                    }).join('')}
                </div>
            </div>
            <div class="sb-pop-row">
                <span class="sb-pop-label">Height</span>
                <input type="number" class="sb-pop-time space-pop-px" min="${MIN}" max="${MAX}" step="1" value="${heightOf(space)}" aria-label="Height in px">
                <span class="space-pop-unit">px</span>
            </div>`;
        document.body.appendChild(pop);
        space.querySelector(':scope > .space-handle')?.classList.add('open');

        const input = pop.querySelector('.space-pop-px');
        const apply = () => {
            const v = parseFloat(input.value);
            if (Number.isFinite(v)) input.value = setSize(space, v);
        };
        input.addEventListener('change', apply);
        pop.querySelectorAll('.space-preset').forEach(b => b.addEventListener('click', () => {
            setSize(space, +b.dataset.px);
            closePop();
            pulse(space);
        }));
        input.addEventListener('keydown', e => {
            if (e.key === 'Enter') { e.preventDefault(); apply(); closePop(); pulse(space); }
        });

        const anchor = space.querySelector(':scope > .space-handle .space-size') || space;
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
        if (pop && !pop.contains(e.target) && !e.target.closest?.('.blankSpace > .space-handle .space-size')) closePop();
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) closePop(); });
    // Fixed on the page: close when the screens move under it
    document.addEventListener('editorzoomchange', closePop);
    document.addEventListener('wheel', e => { if (pop && !pop.contains(e.target)) closePop(); }, { capture: true, passive: true });
    document.addEventListener('scroll', e => { if (pop && !pop.contains(e.target)) closePop(); }, { capture: true, passive: true });

    window.Components.adjustableSpace = {
        DEFAULT, MIN, STEP, PRESETS,
        // root: the component's container, its content, or the .blankSpace itself. Idempotent.
        setup(root) {
            const space = spaceOf(root);
            if (!space) return;
            // Older saves carry the number field + range slider (KEEP_ON_SAVE chrome until now);
            // older builds put the quick sizes on the spacer (now in #space-pop)
            space.querySelectorAll(':scope > :is(.height-display, .space-range, .space-presets)').forEach(el => el.remove());
            if (!space.style.height) space.style.height = `${DEFAULT}px`;
            // Its ↕ icon (shown by CSS while the spacer is hovered or empty-looking) is chrome too
            if (!space.querySelector(':scope > .empty-placeholder')) {
                const icon = document.createElement('div');
                icon.className = 'empty-placeholder fa-solid fa-arrows-alt-v';
                icon.setAttribute('aria-hidden', 'true');
                space.insertBefore(icon, space.firstChild);
            }
            if (!space.querySelector(':scope > .space-handle')) {
                space.querySelectorAll(':scope > .resize-handle').forEach(el => el.remove());
                buildHandle(space);
            } else if (!space.querySelector(':scope > .resize-handle')) {
                space.appendChild(buildCorner());
            }
            refresh(space);
        },
        setHeight, setFill, setSize, isFill
    };
})();
