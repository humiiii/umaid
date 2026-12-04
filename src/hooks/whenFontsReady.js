// Resolves once Amiamie is loaded, so text doesn't reflow mid-animation.
// The timeout keeps the page usable if a font fails to load.
export function whenFontsReady(timeout = 2500) {
  const fonts = Promise.all([
    document.fonts.load('400 1em "Amiamie"'),
    document.fonts.load('300 1em "Amiamie"'),
  ]).catch(() => {});
  return Promise.race([
    fonts,
    new Promise((resolve) => setTimeout(resolve, timeout)),
  ]);
}
