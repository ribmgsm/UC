document.querySelectorAll('.menu-toggle').forEach((button) => {
    const links = document.getElementById(button.getAttribute('aria-controls'));
    if (!links) return;

    const closeMenu = () => {
        button.setAttribute('aria-expanded', 'false');
        links.classList.remove('is-open');
    };

    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        links.classList.toggle('is-open', !isOpen);
    });

    links.addEventListener('click', (event) => {
        if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
});

document.querySelectorAll('[data-copy-address]').forEach((button) => {
    button.addEventListener('click', async () => {
        const address = button.dataset.copyAddress;
        if (!address) return;

        try {
            await navigator.clipboard.writeText(address);
            button.textContent = 'Copied!';
            showToast('Contract address copied.');
            window.setTimeout(() => {
                button.textContent = button.dataset.copyLabel || 'Copy address';
            }, 2000);
        } catch {
            showToast('Could not copy automatically. Please select and copy the address.');
        }
    });
});

function showToast(message) {
    document.querySelector('.site-toast')?.remove();

    const toast = document.createElement('div');
    toast.className = 'site-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.textContent = message;
    document.body.append(toast);
    window.setTimeout(() => toast.remove(), 2400);
}
