import { describe, expectTypeOf, it } from 'vitest';
import type { EditableOrganization, Organization, OrganizationUser } from './index';

describe('contrat organization', () => {
  it('exclut theming d’Organization et type user_id en number sur OrganizationUser', () => {
    expectTypeOf<'theming'>().not.toExtend<keyof Organization>();
    expectTypeOf<OrganizationUser['user_id']>().toEqualTypeOf<number>();
  });

  it('exige security sur EditableOrganization', () => {
    expectTypeOf<EditableOrganization['security']>().not.toBeNullable();
  });
});
