import { describe, expectTypeOf, it } from 'vitest';
import type {
  ConditionRule,
  Form,
  FormField,
  FormSchema,
  IdentityField,
  IdentityFieldType,
  PetitionAction,
  QuestionElement,
  TiptapDocument,
} from './index';

describe('contrat form', () => {
  it('tranche ConditionRule.value à string | boolean | undefined', () => {
    expectTypeOf<ConditionRule['value']>().toEqualTypeOf<string | boolean | undefined>();
    expectTypeOf<string[]>().not.toExtend<ConditionRule['value']>();
  });

  it('tranche confirmation_message à TiptapDocument et QuestionElement.description à string | TiptapDocument', () => {
    expectTypeOf<FormSchema['language']>().toEqualTypeOf<'fr' | 'en'>();
    expectTypeOf<FormSchema['confirmation_message']>().toEqualTypeOf<
      TiptapDocument | null | undefined
    >();
    expectTypeOf<QuestionElement['description']>().toEqualTypeOf<
      string | TiptapDocument | null | undefined
    >();
    expectTypeOf<NonNullable<PetitionAction['recipients']>['fixed_assembly']>().toEqualTypeOf<
      { name: string } | null | undefined
    >();
    expectTypeOf<Form['prefab_form_id']>().toEqualTypeOf<number | null | undefined>();
  });

  it('les cinq types d’identité sont dans l’union des champs, sans format ni maps_to', () => {
    expectTypeOf<IdentityFieldType>().toEqualTypeOf<
      'first_name' | 'last_name' | 'email' | 'phone' | 'postal_code'
    >();
    expectTypeOf<IdentityField>().toExtend<FormField>();
    expectTypeOf<IdentityField>().not.toHaveProperty('format');
    expectTypeOf<IdentityField>().not.toHaveProperty('maps_to');
    const nom: FormField = { id: 'a', type: 'last_name', label: 'Nom', required: true, width: 'half' };
    expectTypeOf(nom).toExtend<FormField>();
  });
});
