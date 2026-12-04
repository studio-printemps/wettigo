/**
 * Calculs de cadrage (point focal) et de zoom des bannières, partagés entre
 * l'éditeur (`nemiscau`) et le rendu public (`ungava`).
 */

export const BANNER_ZOOM_MIN = 100;
export const BANNER_ZOOM_MAX = 300;
export const BANNER_ZOOM_STEP = 10;

export type BannerImageStyleInput = {
  focalX?: number | string | null;
  focalY?: number | string | null;
  zoom?: number | string | null;
};

/**
 * Filet de sécurité contre les nombres sérialisés en chaînes. L'API a déjà
 * renvoyé `"150"` au lieu de `150` (sauvegarde multipart sans cast Eloquent), et
 * un `typeof === 'number'` strict faisait alors retomber le cadrage au défaut
 * juste après la sauvegarde. On accepte donc toute valeur finie.
 */
function toFiniteNumber(value?: number | string | null): number | null {
  if (value === null || value === undefined || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value);

  return Number.isFinite(parsed) ? parsed : null;
}

export function normalizeFocal(
  x?: number | string | null,
  y?: number | string | null
): { x: number; y: number } {
  return {
    x: toFiniteNumber(x) ?? 50,
    y: toFiniteNumber(y) ?? 50,
  };
}

/** 100 = valeur de base (1×) ; borné entre 100 et 300. */
export function normalizeZoom(zoom?: number | string | null): number {
  const parsed = toFiniteNumber(zoom);
  if (parsed === null) {
    return BANNER_ZOOM_MIN;
  }

  return Math.min(BANNER_ZOOM_MAX, Math.max(BANNER_ZOOM_MIN, Math.round(parsed)));
}

/**
 * Convertit un point focal (pourcentages 0–100, ou null) en valeur CSS
 * `object-position` / `background-position`. `null`/`undefined` ⇒ centré (50 %).
 */
export function focalPosition(x?: number | string | null, y?: number | string | null): string {
  const { x: cx, y: cy } = normalizeFocal(x, y);

  return `${cx}% ${cy}%`;
}

/** Styles inline pour une image bannière en `object-fit: cover`. */
export function bannerImageStyle(input: BannerImageStyleInput = {}): Record<string, string> {
  const { x, y } = normalizeFocal(input.focalX, input.focalY);
  const scale = normalizeZoom(input.zoom) / 100;
  const style: Record<string, string> = {
    objectPosition: `${x}% ${y}%`,
    transformOrigin: `${x}% ${y}%`,
  };

  if (scale !== 1) {
    style.transform = `scale(${scale})`;
  }

  return style;
}

export function getMovableOverflow(
  containerW: number,
  containerH: number,
  imgNaturalW: number,
  imgNaturalH: number,
  zoom: number = 100
): { x: number; y: number } {
  if (!containerW || !containerH || !imgNaturalW || !imgNaturalH) {
    return { x: 0, y: 0 };
  }

  const containerAspect = containerW / containerH;
  const imgAspect = imgNaturalW / imgNaturalH;
  const scale = normalizeZoom(zoom) / 100;

  let renderedW: number;
  let renderedH: number;

  if (containerAspect > imgAspect) {
    renderedW = containerW;
    renderedH = containerW / imgAspect;
  } else {
    renderedH = containerH;
    renderedW = containerH * imgAspect;
  }

  return {
    x: Math.max(0, (renderedW * scale - containerW) / 2),
    y: Math.max(0, (renderedH * scale - containerH) / 2),
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function stepBannerZoom(delta: number, current?: number | string | null): number {
  const base = normalizeZoom(current);
  const next = base + delta;

  return clamp(next, BANNER_ZOOM_MIN, BANNER_ZOOM_MAX);
}
