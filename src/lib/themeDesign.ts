/**
 * Le contrat du style d'un thème (`design`), en valeurs : les styles et les réglages permis, et le
 * validateur qui suit la règle d'eastmain (`App\Rules\ThemeDesign`).
 *
 * Les types `ThemeStyle` et `ThemeDesignOptions` (`../types/theme`) sont dérivés de ces constantes :
 * ajouter un style ou une valeur ici les ajoute aux types, et le fichier de cas
 * (`../contract/theme-design-cases.json`) doit suivre, sans quoi le test de couverture rougit.
 *
 * Les valeurs vivent ici et non dans `./types`, qui reste sans code exécutable.
 */

import type { ThemeDesign } from '../types/theme';

/** Les styles qu'ungava sait dessiner (`App\Enums\ThemeStyle`). */
export const THEME_STYLES = [
  'tapage',
  'talon',
  'tete-affiche',
  'plein-cadre',
  'courtepointe',
  'decompte',
  'registre',
  'ralliement',
  'intercalaire',
  'terminus',
  'affiche-entiere',
  'classique',
  'depliant',
  'manchette',
  'isoloir',
  'marquise',
  'babillard',
  'macaron',
  'accroche-porte',
  'surimpression',
] as const;

/** La seule version du contrat (`App\Rules\ThemeDesign::VERSION`). */
export const THEME_DESIGN_VERSION = 1 as const;

/** Les réglages connus et les valeurs de chacun (`App\Rules\ThemeDesign::OPTIONS`). */
export const THEME_DESIGN_OPTIONS = {
  hero: ['background', 'primary', 'accent'],
  titleSize: ['calm', 'strong', 'xl'],
  form: ['card', 'open', 'block'],
  border: ['thin', 'thick'],
} as const;

/** Les clés que le style peut porter, et rien d'autre. */
const DESIGN_KEYS: readonly string[] = ['version', 'style', 'options'];

/** Ce que dit eastmain d'un style refusé (`theme.design.*`), dans l'ordre où il le vérifie. */
export type ThemeDesignError = 'invalid' | 'version' | 'style' | 'option';

export type ThemeDesignCheck = { valid: true } | { valid: false; error: ThemeDesignError };

/** Un cas du fichier partagé : un style tel que le JSON le porte, et ce que le validateur doit en dire. */
export type ThemeDesignCase =
  | { name: string; valid: true; design: unknown }
  | { name: string; valid: false; error: ThemeDesignError; reason: string; design: unknown };

/** Un objet JSON ou une liste : eastmain (PHP) ne distingue pas `{}` de `[]`, ni une liste d'un objet à clés entières. */
function isContainer(value: unknown): value is Record<string, unknown> | unknown[] {
  return typeof value === 'object' && value !== null;
}

/** Les clés d'un conteneur, comme `array_keys` : les rangs pour une liste. */
function keysOf(value: Record<string, unknown> | unknown[]): string[] {
  return Array.isArray(value) ? value.map((_, index) => String(index)) : Object.keys(value);
}

/** Un `options` vide (`{}` ou `[]`) ou absent n'a rien à vérifier. */
function checkOptions(options: unknown): boolean {
  if (options === undefined || options === null) {
    return true;
  }

  if (!isContainer(options)) {
    return false;
  }

  const entries = Array.isArray(options)
    ? options.map((choice, index) => [String(index), choice] as const)
    : Object.entries(options);

  return entries.every(([name, choice]) => {
    const allowed: readonly unknown[] | undefined = Object.hasOwn(THEME_DESIGN_OPTIONS, name)
      ? THEME_DESIGN_OPTIONS[name as keyof typeof THEME_DESIGN_OPTIONS]
      : undefined;

    return allowed !== undefined && allowed.includes(choice);
  });
}

/**
 * Valide un style de thème, valeur par valeur, comme la règle d'eastmain :
 * - rien d'autre que `version`, `style` et `options` ;
 * - `version` vaut 1 ;
 * - `style` est l'un des styles connus ;
 * - `options`, facultatif (absent, `null` et vide sont acceptés), ne porte que des réglages connus, chacun avec une
 *   valeur de sa liste. Un réglage que le style n'offre pas (`border` sur `tapage`) est accepté : ungava prend alors
 *   le défaut, et le choix revient si l'on retourne au style d'avant.
 *
 * **`null` et l'absence ne passent pas ici** : un thème sans style est valide, mais c'est à l'appelant de le dire
 * (`design == null`) avant d'appeler. `checkThemeDesign(null)` répond `invalid`.
 *
 * Seul le premier refus est rendu, dans l'ordre d'eastmain (forme, version, style, réglages). JSON ne distingue pas
 * `1` de `1.0`, qu'eastmain refuse : ce cas n'est pas dans le fichier partagé.
 */
export function checkThemeDesign(value: unknown): ThemeDesignCheck {
  if (!isContainer(value) || keysOf(value).some((key) => !DESIGN_KEYS.includes(key))) {
    return { valid: false, error: 'invalid' };
  }

  // Une liste vide se comporte comme `{}` : elle passe la forme et échoue sur la version.
  const design: Record<string, unknown> = Array.isArray(value) ? {} : value;

  if (design.version !== THEME_DESIGN_VERSION) {
    return { valid: false, error: 'version' };
  }

  const known: readonly unknown[] = THEME_STYLES;

  if (typeof design.style !== 'string' || !known.includes(design.style)) {
    return { valid: false, error: 'style' };
  }

  return checkOptions(design.options) ? { valid: true } : { valid: false, error: 'option' };
}

/** Le style est-il valide ? Pour affiner un `unknown` en `ThemeDesign`. */
export function isThemeDesign(value: unknown): value is ThemeDesign {
  return checkThemeDesign(value).valid;
}
