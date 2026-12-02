// Centralised image assets for the PizzariaTop feature.
// Adjust the relative paths if you have real images under `src/assets/`.
const LOGO_PIZZARIOTOP_IMG = require('../../assets/icon.png');
export const LOGO_PIZZARIOTOP = LOGO_PIZZARIOTOP_IMG;
export const LOGO_PIZZARIATOP = LOGO_PIZZARIOTOP_IMG;






/**
 * Mapping of pizza size identifiers to image assets. Populate with real images if
 * available; otherwise the map stays empty and the helper falls back to the logo.
 */
export const PIZZA_TAMANHOS_IMG: Record<string, any> = {
  // Example: 'Média': require('../assets/pizza_media.png'),
};

/**
 * Returns an image source for a given pizza name or size.
 * The original code sometimes passes two arguments (name, url). We accept any
 * number of arguments for compatibility and try to resolve the most specific
 * image possible.
 */
export function getPizzaImageSource(...args: any[]): any {
  // Prefer a direct URL if provided.
  const url = args.find((a) => typeof a === 'string' && a.startsWith('http'));
  if (url) return { uri: url };
  // Fall back to size map.
  const sizeKey = args.find((a) => typeof a === 'string' && PIZZA_TAMANHOS_IMG[a]);
  if (sizeKey) return PIZZA_TAMANHOS_IMG[sizeKey];
  // Default placeholder logo.
  return LOGO_PIZZARIOTOP;
}

/**
 * Generates a rich description for a pizza. The original implementation used
 * several fields from the API; for now we compose a simple string.
 */
export function getPizzaRichDescription(name: string, description?: string | null | undefined): string {
  return description ? `${name}: ${description}` : name;
}

export function normalizePizzaText(text: any): string {
  return (text || '').toString().toLowerCase().replace(/\s+/g, ' ').trim();
}
