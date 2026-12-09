import { describe, expectTypeOf, it } from 'vitest';
import type {
  EditableOrganization,
  LogoFit,
  Organization,
  OrganizationBrand,
  OrganizationUser,
} from './index';

describe('contrat organization', () => {
  it('exclut theming d’Organization et type user_id en number sur OrganizationUser', () => {
    expectTypeOf<'theming'>().not.toExtend<keyof Organization>();
    expectTypeOf<OrganizationUser['user_id']>().toEqualTypeOf<number>();
  });

  it('type le cadrage du logo, facultatif, sur Organization et sur le bloc brand (MAS-334)', () => {
    expectTypeOf<LogoFit>().toEqualTypeOf<'contain' | 'cover'>();
    expectTypeOf<Organization['logo_fit']>().toEqualTypeOf<LogoFit | undefined>();
    expectTypeOf<OrganizationBrand['logo_fit']>().toEqualTypeOf<LogoFit | undefined>();
  });

  it('exige security sur EditableOrganization', () => {
    expectTypeOf<EditableOrganization['security']>().not.toBeNullable();
  });
});
