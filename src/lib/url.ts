// Prefix a site path with the configured base (e.g. /astro_blog) so links work on GitHub Pages.
export function url(path = '/'): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return base + (path.startsWith('/') ? path : '/' + path);
}
