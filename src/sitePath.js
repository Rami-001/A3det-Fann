const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path) {
  return path.startsWith('/') ? base + path : path;
}

export const currentPage = (location.pathname.slice(base.length).replace(/\/$/, '') || '/');
