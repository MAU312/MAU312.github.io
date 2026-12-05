/** Alterna entre tema oscuro (por defecto) y claro, y lo recuerda en el navegador. */
type Theme = 'dark' | 'light';

const THEME_COLORS: Record<Theme, string> = { dark: '#0e0f11', light: '#f6f3ee' };

function apply(theme: Theme, buttons: HTMLButtonElement[]): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  for (const btn of buttons) {
    const label = theme === 'dark' ? btn.dataset.labelLight : btn.dataset.labelDark;
    if (label) btn.setAttribute('aria-label', label);
  }
}

export function initTheme(): void {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')];
  const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  apply(current(), buttons);

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const next: Theme = current() === 'dark' ? 'light' : 'dark';
      apply(next, buttons);
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* almacenamiento no disponible: el cambio dura solo esta visita */
      }
    });
  }
}
