// Component registry module — see docs/component-module-migration.md
// divider (sidebar type `hzDivider`): horizontal rule with a hover toolbar for
// solid / dotted / double style + a thickness range. Owns its variants
// (window.Components.hzDivider.variants — setupVariants falls through to it).
//
// Every variant is just a .hzRule wrapping lines (.divider-line) plus optional text or
// an icon between them; the toolbar is injected by setup() when missing, and its
// style/thickness apply to ALL lines in the divider (the labeled variants have two).
window.Components = window.Components || {};

window.Components.divider = (() => {
    const line = () => '<div class="divider-line" style="border-color: var(--color-transparent-blk);"></div>';

    const VARIANTS = [
        // 1 — Classic line
        `<div class="hzRule"><div class="hzRule-container">${line()}</div></div>`,

        // 2 — Text in the middle ("OR")
        /*html*/
        `<div class="hzRule"><div class="hzRule-container">${line()}<span class="hzRule-text usa" contenteditable="true">OR</span>${line()}</div></div>`,

        // 3 — Section label on the left
        /*html*/
        `<div class="hzRule"><div class="hzRule-container"><span class="hzRule-text hzRule-label usa" contenteditable="true">Section</span>${line()}</div></div>`,

        // 4 — Icon in the middle
        /*html*/
        `<div class="hzRule"><div class="hzRule-container">${line()}<div class="icon-container hzRule-icon"><i class="fas fa-star"></i></div>${line()}</div></div>`
    ];

    const STYLE_BUTTONS = [
        { icon: 'minus', title: 'Solid', style: 'solid' },
        { icon: 'ellipsis-h', title: 'Dotted', style: 'dotted' },
        { icon: 'grip-lines', title: 'Double', style: 'double' }
    ];

    const findRule = (root) =>
        root?.classList?.contains('hzRule') ? root : root?.querySelector?.('.hzRule');

    // Toolbar (editor chrome, never saved): built fresh on every setup, a saved / cloned copy
    // dropped first. Same classes / look as the original factory's.
    const buildControls = (rule) => {
        rule.querySelectorAll(':scope > .hzRuleControls').forEach(el => el.remove());
        const controls = document.createElement('div');
        controls.className = 'hzRuleControls';
        const wrap = document.createElement('div');
        wrap.className = 'hzRule-controls-container';
        const btns = document.createElement('div');
        btns.className = 'hzRule-btns-container';
        btns.setAttribute('role', 'group');
        btns.setAttribute('aria-label', 'Line style');
        const current = rule.querySelector('.divider-line')?.style.borderStyle || 'solid';
        STYLE_BUTTONS.forEach(({ icon, title, style }) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'hzRule-control-btn';
            b.dataset.style = style;
            b.title = title;
            b.setAttribute('aria-label', title);
            b.setAttribute('aria-pressed', String(style === current));
            b.innerHTML = `<i class="fas fa-${icon}" aria-hidden="true"></i>`;
            btns.appendChild(b);
        });
        const range = document.createElement('input');
        range.type = 'range';
        range.title = 'Thickness';
        range.setAttribute('aria-label', 'Line thickness');
        range.className = 'hzRule-thickness-control';
        range.min = '1';
        range.max = '8';
        range.value = '2';
        const rangeWrap = document.createElement('div');
        rangeWrap.className = 'hzRule-thickness-container';
        rangeWrap.appendChild(range);
        wrap.append(btns, rangeWrap);
        controls.appendChild(wrap);
        rule.insertBefore(controls, rule.firstChild);
        return controls;
    };

    const lines = (rule) => rule.querySelectorAll('.divider-line');

    return {
        variants() {
            return VARIANTS.slice();
        },

        create() {
            const temp = document.createElement('div');
            temp.innerHTML = VARIANTS[0];
            const rule = temp.firstElementChild;
            this.setup(rule);
            return rule;
        },

        afterVariantChange(content) {
            this.setup(content);
        },

        // Safe to call repeatedly (flags don't survive cloneNode, so duplicates rebind).
        setup(root) {
            const rule = findRule(root);
            if (!rule) return;
            const controls = buildControls(rule);
            const range = controls.querySelector('input[type="range"]');

            // Reflect the current thickness in the range (input values aren't saved)
            const first = rule.querySelector('.divider-line');
            const width = first && parseInt(first.style.borderTopWidth, 10);
            if (range && width) range.value = String(width);

            controls.addEventListener('click', (e) => {
                const btn = e.target.closest('.hzRule-control-btn');
                if (!btn) return;
                const def = STYLE_BUTTONS.find(s => s.style === btn.dataset.style) || STYLE_BUTTONS[0];
                controls.querySelectorAll('.hzRule-control-btn').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                lines(rule).forEach(l => {
                    l.style.borderStyle = def.style;
                    l.style.borderWidth = `${range?.value || 2}px 0 0 0`;
                    l.style.background = 'none';
                    l.style.height = '0';
                    if (!l.style.borderColor) l.style.borderColor = 'var(--color-transparent-blk)';
                });
            });

            range?.addEventListener('input', (e) => {
                lines(rule).forEach(l => { l.style.borderWidth = `${e.target.value}px 0 0 0`; });
            });
        }
    };
})();

// The sidebar/registry type is `hzDivider`; same module.
window.Components.hzDivider = window.Components.divider;
