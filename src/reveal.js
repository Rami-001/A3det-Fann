// Fades in elements marked with data-reveal when they scroll into view.
// The page still shows everything if JavaScript or IntersectionObserver is missing.
export function startReveal() {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('reveal-ready');
  const seen = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-in');
      seen.unobserve(entry.target);
    }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  const watch = () => document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(el => seen.observe(el));
  watch();
  new MutationObserver(watch).observe(document.getElementById('root'), { childList: true, subtree: true });
}
