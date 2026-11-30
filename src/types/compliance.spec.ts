import { describe, expectTypeOf, it } from 'vitest';
import type { GenericCompliance, PrivacyPolicyDocument, RetentionAnchor } from './index';

describe('contrat compliance', () => {
  it('utilise submission_created sur RetentionAnchor', () => {
    expectTypeOf<RetentionAnchor>().toEqualTypeOf<
      'submission_created' | 'page_archived' | 'manual'
    >();
  });

  it('expose data_purposes et retention_schedule sur GenericCompliance', () => {
    expectTypeOf<GenericCompliance>().toHaveProperty('data_purposes');
    expectTypeOf<GenericCompliance>().toHaveProperty('retention_schedule');
  });

  it('exige organization sur PrivacyPolicyDocument', () => {
    expectTypeOf<PrivacyPolicyDocument['organization']>().toEqualTypeOf<string>();
  });
});
