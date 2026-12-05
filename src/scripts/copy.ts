/** Botones "Copiar" con confirmación visual y anuncio para lectores de pantalla. */
export function initCopy(): void {
  for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
    const text = btn.querySelector<HTMLElement>('[data-copy-text]');
    const status = btn.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
    const original = text?.textContent ?? '';
    let timer: number | undefined;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      } catch {
        return; // sin permiso de portapapeles: el enlace mailto sigue disponible
      }
      const copied = btn.dataset.labelCopied ?? '';
      btn.classList.add('is-copied');
      if (text) text.textContent = copied;
      if (status) status.textContent = copied;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove('is-copied');
        if (text) text.textContent = original;
        if (status) status.textContent = '';
      }, 2000);
    });
  }
}
