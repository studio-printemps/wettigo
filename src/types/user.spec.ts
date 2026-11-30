import { describe, expectTypeOf, it } from 'vitest';
import type { Invitation, Organization, User } from './index';

describe('contrat user', () => {
  it('rend email_verified_at nullable et organizations optionnel sur User', () => {
    expectTypeOf<User['email_verified_at']>().toEqualTypeOf<string | null>();
    expectTypeOf<User['organizations']>().toEqualTypeOf<Organization[] | undefined>();
  });

  it('exige id sur Invitation et expose sent_at optionnel', () => {
    expectTypeOf<Invitation['id']>().toEqualTypeOf<number>();
    expectTypeOf<Invitation['sent_at']>().toEqualTypeOf<string | null | undefined>();
  });
});
