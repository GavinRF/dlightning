// Component registry module — see docs/component-module-migration.md
// bulletedList: sortable bullet list with per-item indent/outdent/delete controls and an add button.
window.Components = window.Components || {};

window.Components.bulletedList = {
    // Editor chrome — "Add Item" and each item's indent / outdent / × — is never saved: rebuilt
    // here on every setup (a saved / cloned copy is dropped first, so old saves get the buttons).
    setup(listContainer) {
        if (!listContainer) return;
        listContainer.querySelectorAll('.bullet-list-add-btn, .bullet-list-item-controls').forEach(el => el.remove());

        // Ensure bulleted-list-container exists
        let bulletListContainer = listContainer.querySelector('.bulleted-list-container');
        if (!bulletListContainer) {
            bulletListContainer = document.createElement('div');
            bulletListContainer.className = 'bulleted-list-container';
            bulletListContainer.style.cssText = 'display: flex; flex-direction: column; gap: 5px; width: 100%;';
            // Move existing bullet list items to the new container
            listContainer.querySelectorAll('.bullet-list-item').forEach(item => bulletListContainer.appendChild(item));
            listContainer.appendChild(bulletListContainer);
        }

        // Initialize Sortable for the bullet list container
        if (bulletListContainer._sortable) {
            bulletListContainer._sortable.destroy();
        }

        bulletListContainer._sortable = new Sortable(bulletListContainer, {
            animation: 150,
            handle: '.bullet-list-item',
            ghostClass: 'bullet-list-ghost',
            chosenClass: 'bullet-list-chosen',
            dragClass: 'bullet-list-drag',
            group: 'bulletList', // This ensures it's its own sortable group
            onStart: function(evt) {
                const item = evt.item;
                item.classList.add('pulse-drag');
                item.style.zIndex = '1000';

                // Hide controls during drag
                const controls = item.querySelector('.bullet-list-item-controls');
                if (controls) {
                    controls.style.display = 'none';
                }
            },
            onEnd: function(evt) {
                const item = evt.item;
                item.classList.remove('pulse-drag');
                item.style.zIndex = '';

                // Add success animation if dropped in a new location
                if (evt.oldIndex !== evt.newIndex) {
                    item.classList.add('success-drop');
                    setTimeout(() => {
                        item.classList.remove('success-drop');
                    }, 300);
                }
            }
        });

        const MAX_ITEMS = 20;
        const addButton = document.createElement('button');
        addButton.type = 'button';
        addButton.className = 'bullet-list-add-btn';
        addButton.innerHTML = '<i class="fas fa-plus add-bullet-icon" aria-hidden="true"></i><span class="add-bullet-text">Add\u00A0Item</span>';
        listContainer.appendChild(addButton);
        const updateAdd = () => {
            const full = bulletListContainer.children.length > MAX_ITEMS;
            addButton.disabled = full;
            addButton.style.opacity = full ? '.45' : '';
        };

        const button = (cls, icon, label, onClick) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = cls;
            b.setAttribute('aria-label', label);
            b.innerHTML = `<i class="fas fa-${icon}" aria-hidden="true"></i>`;
            b.addEventListener('click', onClick);
            return b;
        };
        const indentBy = (item, dx) => {
            const margin = parseInt(item.style.marginLeft || '0', 10) + dx;
            if (margin >= 0 && margin <= 160 + 36 - 1) item.style.marginLeft = margin ? `${margin}px` : '';
        };

        const attachEventsToListItem = (item) => {
            const controls = document.createElement('div');
            controls.className = 'bullet-list-item-controls';
            controls.append(
                button('bullet-list-indent-btn', 'indent', 'Indent', () => indentBy(item, 36)),
                button('bullet-list-outdent-btn', 'outdent', 'Outdent', () => indentBy(item, -36)),
                button('bullet-list-delete-btn', 'times', 'Delete item', () => {
                    item.remove();
                    updateAdd();
                })
            );
            item.appendChild(controls);

            // Shown while the item is hovered (or holds keyboard focus: component-selection.js)
            if (item._bulletHoverBound) return;
            item._bulletHoverBound = true;
            item.addEventListener('mouseenter', () => {
                const c = item.querySelector('.bullet-list-item-controls');
                if (c) c.style.display = 'flex';
            });
            item.addEventListener('mouseleave', () => {
                const c = item.querySelector('.bullet-list-item-controls');
                if (c) c.style.display = 'none';
            });
        };

        bulletListContainer.querySelectorAll('.bullet-list-item').forEach(attachEventsToListItem);
        updateAdd();

        addButton.addEventListener('click', () => {
            if (bulletListContainer.children.length > MAX_ITEMS) return;
            const newItem = document.createElement('div');
            newItem.className = 'bullet-list-item';
            newItem.innerHTML = `
                <div class="bullet-icon icon-container">
                    <i class="fas fa-circle" style="margin-top: 1px;"></i>
                </div>
                <div class="bullet-list-item-text usa" contenteditable="true">New item</div>
            `;

            // Find icon-container and add click event to show icon picker
            const iconContainer = newItem.querySelector('.icon-container');
            const iconElement = iconContainer.querySelector('i');
            iconContainer.addEventListener('click', () => {
                showIconPicker(iconElement);
            });
            window.EDITOR_CHROME?.kbdClick(iconElement, 'Bullet icon: Enter to change');

            bulletListContainer.appendChild(newItem);
            attachEventsToListItem(newItem);
            updateAdd();
        });

        // Add some styling for the sortable list
        const styleId = 'bullet-list-sortable-styles';
        if (!document.getElementById(styleId)) {
            const style = document.createElement('style');
            style.id = styleId;
            style.textContent = `
                .bullet-list-ghost {
                    opacity: 0.5;
                    background: var(--neutral-gray);
                }
                .bullet-list-chosen {
                    background: var(--neutral-gray);
                }
                .bullet-list-drag {
                    cursor: grabbing;
                }
                .success-drop {
                    animation: success-animation 0.3s ease-out;
                }
                @keyframes success-animation {
                    0% { background-color: rgba(52, 152, 219, 0.2); }
                    100% { background-color: transparent; }
                }
            `;
            document.head.appendChild(style);
        }
    }
};
