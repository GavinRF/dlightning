// IMAGE component (variants.js 'image') + the shared component option toggles.
//
// Option toggles: a type lists the on / off options its current variant has with
// `window.Components.<type>.options(content)` → [{ key, icon, title, on, toggle() }]. The
// buttons (.opt-btn: editor chrome, EDITOR_CHROME.ALL) sit left of the duplicate button
// (ux-mock-bldr.css) and are synced to that list when the pointer enters or clicks a
// component, so loads, duplicates, variant switches and undo need no setup. An option's
// state lives in the component's saved html (an element or attribute), so it saves, syncs
// and undoes like any edit. Users: the image's Caption (below), the gallery strip's Circles /
// Labels (imgGallerySetup.js).
//
// Before / after (the image's 4th variant): .ui-image-compare holds both images; the after
// one is clipped right of the root's inline --split (CSS). In the editor the handle drags
// the split (saved); clicks elsewhere still pick each side's image. In Play a drag anywhere
// moves it (the player's copy only).
(function () {
    window.Components = window.Components || {};

    // ---- option toggles (editor) ------------------------------------------------------------

    const inDesign = (el) => !!el?.closest?.('#mockZone') && !el.closest('.proto-screen, .preview-component');

    function optionsOf(container) {
        const api = window.Components[container.getAttribute('data-component-type')];
        const content = container.querySelector(':scope > .component-content');
        if (!content || typeof api?.options !== 'function') return [];
        try { return api.options(content) || []; } catch (err) { console.warn('component options failed', err); return []; }
    }

    function renderOptions(container) {
        const opts = optionsOf(container);
        const sig = opts.map(o => `${o.key}:${o.on ? 1 : 0}`).join(',');
        const have = [...container.querySelectorAll(':scope > .opt-btn')];
        if (have.length === opts.length && have.map(b => b.dataset.sig).join(',') === sig) return;
        have.forEach(b => b.remove());
        const content = container.querySelector(':scope > .component-content');
        opts.forEach((o, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `opt-btn non-editable${o.on ? ' is-on' : ''}`;
            b.dataset.opt = o.key;
            b.dataset.sig = `${o.key}:${o.on ? 1 : 0}`;
            b.style.setProperty('--opt-i', i);
            b.title = o.title;
            b.setAttribute('aria-label', o.title);
            b.setAttribute('aria-pressed', String(!!o.on));
            b.innerHTML = `<i class="${o.icon}"></i>`;
            container.insertBefore(b, content);
        });
    }

    const containerOf = (el) => el?.closest?.('.component-container[data-component-type]');

    let hovered = null;
    document.addEventListener('mouseover', (e) => {
        const c = containerOf(e.target);
        if (c === hovered) return;
        hovered = c;
        if (c && inDesign(c)) { renderOptions(c); kbdHandles(c); }
    });

    document.addEventListener('click', (e) => {
        const btn = e.target.closest?.('.opt-btn');
        if (btn) {
            e.preventDefault();
            e.stopPropagation();
            const container = btn.parentElement;
            const opt = optionsOf(container).find(o => o.key === btn.dataset.opt);
            if (!opt) return;
            opt.toggle();
            const canvasId = container.closest('.canvas-wrapper')?.getAttribute('data-canvas-id');
            if (canvasId) window.projectManager?.addCanvasToChanged?.(canvasId, `Option ${opt.key} changed`);
            renderOptions(container);
            return;
        }
        // A click inside a component (variant arrows, deletes…) can change which options apply
        const c = containerOf(e.target);
        if (c && inDesign(c)) setTimeout(() => c.isConnected && renderOptions(c), 0);
    }, true);

    // ---- caption ---------------------------------------------------------------------------

    // Single, full-width and before / after images: a caption line under the picture
    const CAPTIONED = ':scope > .ui-image, :scope > .ui-image-full, :scope > .ui-image-compare';

    function captionHost(content) {
        const root = content.firstElementChild;
        if (!root?.matches('.fw') || root.matches('.ui-image-overlay') || !root.querySelector(CAPTIONED)) return null;
        return root;
    }

    // ---- before / after --------------------------------------------------------------------

    // Move the split to the pointer's x (kept 0–100%)
    function splitAt(compare, clientX) {
        const r = compare.getBoundingClientRect();
        if (!r.width) return;
        const pct = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
        compare.style.setProperty('--split', `${Math.round(pct * 10) / 10}%`);
    }

    // Drag the split from pointerdown on `el` until release. onEnd(moved) after.
    function dragSplit(compare, el, down, onEnd) {
        el.setPointerCapture?.(down.pointerId);
        document.body.classList.add('ui-compare-dragging');
        let moved = false;
        const move = (e) => {
            if (e.pointerId !== down.pointerId) return;
            moved = true;
            splitAt(compare, e.clientX);
        };
        const up = (e) => {
            if (e.pointerId !== down.pointerId) return;
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerup', up);
            el.removeEventListener('pointercancel', up);
            document.body.classList.remove('ui-compare-dragging');
            onEnd?.(moved);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
    }

    // Keyboard twin of the drag (docs/accessibility-audit.md Phase 5): ← → move the split by 1%
    // (⇧ 10%), Home / End to the edges. Returns true when it handled the key.
    function splitKey(compare, e) {
        const cur = parseFloat(compare.style.getPropertyValue('--split')) || 50;
        const step = e.shiftKey ? 10 : 1;
        const next = { ArrowLeft: cur - step, ArrowDown: cur - step, ArrowRight: cur + step, ArrowUp: cur + step, Home: 0, End: 100 }[e.key];
        if (next === undefined) return false;
        e.preventDefault();
        const pct = Math.max(0, Math.min(100, Math.round(next * 10) / 10));
        compare.style.setProperty('--split', `${pct}%`);
        return true;
    }
    const splitText = (compare) => `${Math.round(parseFloat(compare.style.getPropertyValue('--split')) || 50)}% before`;

    // Editor: the handle is a slider (session-only: EDITOR_CHROME.kbdStop, so it's never saved
    // or in Play), made when its component is hovered or gets keyboard focus (renderOptions)
    function kbdHandles(container) {
        container.querySelectorAll('.ui-image-compare-handle:not([data-sb-kbd])').forEach(h => {
            const compare = h.closest('.ui-image-compare');
            window.EDITOR_CHROME?.kbdStop(h, { role: 'slider', 'aria-label': 'Before / after split', 'aria-valuetext': splitText(compare) });
        });
    }
    document.addEventListener('keydown', (e) => {
        const handle = e.target.closest?.('.ui-image-compare-handle[data-sb-kbd]');
        if (!handle || !inDesign(handle) || e.metaKey || e.ctrlKey || e.altKey) return;
        const compare = handle.closest('.ui-image-compare');
        if (!compare || !splitKey(compare, e)) return;
        e.stopPropagation();   // not the selection's ↑ ↓ (component-selection.js)
        handle.setAttribute('aria-valuetext', splitText(compare));
        const canvasId = compare.closest('.canvas-wrapper')?.getAttribute('data-canvas-id');
        if (canvasId) window.projectManager?.addCanvasToChanged?.(canvasId, 'Before / after split moved');
    }, true);

    // Editor: the handle only. Capture phase, so the component's own drag / select never starts.
    document.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        const handle = e.target.closest?.('.ui-image-compare-handle');
        if (!handle || !inDesign(handle)) return;
        const compare = handle.closest('.ui-image-compare');
        if (!compare) return;
        e.preventDefault();
        e.stopPropagation();
        dragSplit(compare, handle, e, (moved) => {
            if (!moved) return;
            const canvasId = compare.closest('.canvas-wrapper')?.getAttribute('data-canvas-id');
            if (canvasId) window.projectManager?.addCanvasToChanged?.(canvasId, 'Before / after split moved');
        });
    }, true);
    // The click a handle drag ends with picks no image
    document.addEventListener('click', (e) => {
        if (e.target.closest?.('.ui-image-compare-handle') && inDesign(e.target)) e.stopPropagation();
    }, true);

    window.Components.image = Object.assign(window.Components.image || {}, {
        options(content) {
            const root = captionHost(content);
            if (!root) return [];
            const cap = root.querySelector(':scope > .img-caption');
            return [{
                key: 'caption',
                icon: 'fas fa-closed-captioning',
                title: cap ? 'Remove the caption' : 'Add a caption',
                on: !!cap,
                toggle() {
                    if (cap) return cap.remove();
                    const el = document.createElement('div');
                    el.className = 'img-caption';
                    el.innerHTML = '<p contenteditable="true" class="usa">Add a caption</p>';
                    root.appendChild(el);
                    const p = el.firstElementChild;
                    p.focus({ preventScroll: true });
                    getSelection()?.selectAllChildren(p);
                },
            }];
        },

        // Prototype player (on its copy of the screen): drag anywhere on a before / after
        play(container) {
            const compare = container.querySelector('.ui-image-compare');
            if (!compare || compare._playBound) return;
            compare._playBound = true;
            compare.style.cursor = 'ew-resize';
            compare.querySelectorAll('.card-image').forEach(el => { el.style.cursor = 'ew-resize'; });
            compare.addEventListener('pointerdown', (e) => {
                if (e.button !== 0 || e.target.closest('[data-proto-action]')) return;
                e.preventDefault();
                splitAt(compare, e.clientX);
                dragSplit(compare, compare, e);
            });
            // Keyboard: a slider (the player's onKey calls _protoKey: keys don't reach the stage)
            compare.setAttribute('tabindex', '0');
            compare.setAttribute('role', 'slider');
            compare.setAttribute('aria-label', 'Before / after');
            compare.setAttribute('aria-valuetext', splitText(compare));
            compare._protoKey = (e) => {
                if (e.metaKey || e.ctrlKey || e.altKey || !splitKey(compare, e)) return false;
                compare.setAttribute('aria-valuetext', splitText(compare));
                return true;
            };
        },
    });
})();
