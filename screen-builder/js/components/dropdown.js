// Component registry module — see docs/component-module-migration.md
// dropdown: collapsible select with editable, add/removable options.
window.Components = window.Components || {};

window.Components.dropdown = {
    // Prototype player (js/prototype.js): open, pick an option (closes), no add/delete.
    play(root) {
        const header = root.querySelector('.dropdown-header');
        const options = root.querySelector('.options-container');
        if (!header || !options || header._playBound) return;
        header._playBound = true;
        const chevron = header.querySelector('.fa-chevron-down, .fa-chevron-up');
        const setOpen = (open) => {
            options.classList.toggle('active', open);
            chevron?.classList.toggle('fa-chevron-up', open);
            chevron?.classList.toggle('fa-chevron-down', !open);
        };
        header.addEventListener('click', () => setOpen(!options.classList.contains('active')));
        options.addEventListener('click', (e) => {
            const option = e.target.closest('.option');
            if (!option) return;
            const selected = root.querySelector('.selected-text');
            if (selected) selected.textContent = option.textContent;
            setOpen(false);
        });
    },

    // Editing controls (each option's ×, "Add option") are chrome: never saved, rebuilt here on
    // every setup — a saved / cloned copy is dropped first, so old saves get the current buttons.
    setup(container) {
        const header = container.querySelector('.dropdown-header');
        const selectedText = container.querySelector('.selected-text');
        const chevron = container.querySelector('.fa-chevron-down, .fa-chevron-up');
        const optionsContainer = container.querySelector('.options-container');
        if (!header || !optionsContainer) return;

        // The header opens the list: a button for the keyboard and screen readers too (design
        // markup, so it's saved and works for testers in Play)
        const setOpen = (open) => {
            optionsContainer.classList.toggle('active', open);
            chevron?.classList.toggle('fa-chevron-up', open);
            chevron?.classList.toggle('fa-chevron-down', !open);
            header.setAttribute('aria-expanded', String(open));
        };
        if (!header.hasAttribute('role')) header.setAttribute('role', 'button');
        if (!header.hasAttribute('tabindex')) header.setAttribute('tabindex', '0');
        if (header.getAttribute('aria-expanded') !== String(optionsContainer.classList.contains('active'))) {
            header.setAttribute('aria-expanded', String(optionsContainer.classList.contains('active')));
        }
        if (!header._dropdownBound) {
            header._dropdownBound = true;
            header.addEventListener('click', () => setOpen(!optionsContainer.classList.contains('active')));
            header.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                setOpen(!optionsContainer.classList.contains('active'));
            });
            optionsContainer.addEventListener('click', (e) => {
                const option = e.target.closest('.option');
                if (option && selectedText) selectedText.textContent = option.textContent;
            });
        }

        optionsContainer.querySelectorAll('.delete-button, .add-option-wrapper').forEach(el => el.remove());
        const addDelete = (optionWrapper) => {
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'delete-button';
            del.setAttribute('aria-label', 'Delete option');
            del.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
            del.addEventListener('click', (e) => {
                e.stopPropagation();
                optionWrapper.remove();
            });
            optionWrapper.appendChild(del);
        };
        optionsContainer.querySelectorAll(':scope > .option-wrapper').forEach(addDelete);

        const addOptionWrapper = document.createElement('div');
        addOptionWrapper.className = 'add-option-wrapper';
        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.className = 'add-button';
        addButton.innerHTML = '<i class="fas fa-plus" aria-hidden="true"></i> Add Option';
        addOptionWrapper.appendChild(addButton);
        optionsContainer.appendChild(addOptionWrapper);

        addButton.addEventListener('click', () => {
            const optionWrapper = document.createElement('div');
            optionWrapper.className = 'option-wrapper';
            const option = document.createElement('div');
            option.className = 'option usa';
            option.setAttribute('contenteditable', 'true');
            option.textContent = 'New Option';
            optionWrapper.appendChild(option);
            addDelete(optionWrapper);
            optionsContainer.insertBefore(optionWrapper, addOptionWrapper);
            option.focus();
        });
    }
};
