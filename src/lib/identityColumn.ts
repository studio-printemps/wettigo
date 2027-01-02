import type { IdentityFieldType, SemanticField } from '../types';

/** Les cinq types de champ d'identité, dans l'ordre où les formulaires les proposent. */
export const IDENTITY_FIELD_TYPES: readonly IdentityFieldType[] = [
  'first_name',
  'last_name',
  'email',
  'phone',
  'postal_code',
];

/** Vrai si `type` est l'un des cinq types d'identité. */
export function isIdentityFieldType(type: unknown): type is IdentityFieldType {
  return typeof type === 'string' && (IDENTITY_FIELD_TYPES as readonly string[]).includes(type);
}

/**
 * La colonne de la soumission (ou de la fiche de contact) qu'un champ remplit, ou `null` pour un champ
 * ordinaire. Le **type** d'abord ; à défaut, l'ancien `maps_to`, lu le temps de la transition (des formulaires
 * publiés et des clients non migrés l'emploient encore). Logique miroir d'eastmain, de nemiscau et d'ungava :
 * un seul endroit pour la règle.
 */
export function columnOf(field: { type: string; maps_to?: SemanticField | string | null }): SemanticField | null {
  if (isIdentityFieldType(field.type)) return field.type;

  const legacy = field.maps_to;
  return isIdentityFieldType(legacy) ? legacy : null;
}
