const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path) {
  return path.startsWith('/') ? base + path : path;
}

export function bookingPath(name) {
  return sitePath('/booking') + (name ? '?' + new URLSearchParams({ workshop: name }) : '');
}

export const currentPage = (location.pathname.slice(base.length).replace(/\/$/, '') || '/');
