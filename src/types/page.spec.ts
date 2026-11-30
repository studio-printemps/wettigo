import { describe, expectTypeOf, it } from 'vitest';
import type { Page, PageSubmission, Stats } from './index';

describe('contrat page', () => {
  it('exclut banner_image de Page et rend theme_name/form_name optionnels', () => {
    expectTypeOf<'banner_image'>().not.toExtend<keyof Page>();
    expectTypeOf<Page['theme_name']>().toEqualTypeOf<string | undefined>();
    expectTypeOf<Page['form_name']>().toEqualTypeOf<string | undefined>();
  });

  it('expose expires_at sur PageSubmission et avg_time_on_page nullable sur Stats', () => {
    expectTypeOf<PageSubmission['expires_at']>().toEqualTypeOf<string | null | undefined>();
    expectTypeOf<Stats['totals']['avg_time_on_page']>().toEqualTypeOf<number | null>();
  });
});
