// Copy buttons: <button class="copy" data-copy="value" data-done="Copied">Copy</button>
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // Older browsers, in-app browsers and pages opened without HTTPS.
        const area = document.createElement('textarea');
        area.value = text;
        area.readOnly = true;
        area.style.cssText = 'position:fixed;top:0;opacity:0';
        document.body.append(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
    }
}

const status = document.querySelector('[role="status"]');

for (const button of document.querySelectorAll('.copy')) {
    const label = button.textContent;
    let timer;
    button.addEventListener('click', async () => {
        if (!await copyText(button.dataset.copy)) return;
        button.focus();
        button.textContent = button.dataset.done;
        button.classList.add('done');
        status.textContent = button.dataset.done;
        clearTimeout(timer);
        timer = setTimeout(() => {
            button.textContent = label;
            button.classList.remove('done');
            status.textContent = '';
        }, 2000);
    });
}

// Language menu: close it on a click elsewhere or on Escape.
const menu = document.querySelector('.lang');
document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
});
