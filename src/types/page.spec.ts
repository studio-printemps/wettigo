import { describe, expectTypeOf, it } from 'vitest';
import type {
  AttendanceEntry,
  EventRegistration,
  Layout,
  Page,
  PageFamily,
  PageStatus,
  PageSubmission,
  PageTrend,
  PinnedPage,
  PublicEventRegistration,
  SurveyListStats,
  Stats,
} from './index';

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

  it('expose PinnedPage avec les 6 familles, Layout, PageStatus, et is_pinned requis sur Page', () => {
    expectTypeOf<Page['is_pinned']>().toEqualTypeOf<boolean>();
    expectTypeOf<PinnedPage['id']>().toEqualTypeOf<number>();
    expectTypeOf<PinnedPage['status']>().toEqualTypeOf<PageStatus>();
    expectTypeOf<PinnedPage['layout']>().toEqualTypeOf<Layout>();
    expectTypeOf<PinnedPage['family']>().toEqualTypeOf<PageFamily>();
    expectTypeOf<PinnedPage['title']>().toEqualTypeOf<string | null>();
    expectTypeOf<PinnedPage['pinned_at']>().toEqualTypeOf<string | null>();
    expectTypeOf<PageFamily>().toEqualTypeOf<
      'petition' | 'proposition' | 'candidate' | 'event' | 'survey' | 'form'
    >();
  });

  it('expose la jauge d’un événement, la liste d’attente et la liste de présence', () => {
    expectTypeOf<Page['registration']>().toEqualTypeOf<EventRegistration | null | undefined>();
    expectTypeOf<Page['event_starts_at']>().toEqualTypeOf<string | null | undefined>();
    expectTypeOf<EventRegistration['when_full']>().toEqualTypeOf<'close' | 'waitlist'>();
    expectTypeOf<keyof PublicEventRegistration>().toEqualTypeOf<'remaining' | 'is_full' | 'when_full'>();
    expectTypeOf<PageSubmission['waitlisted']>().toEqualTypeOf<boolean | undefined>();
    expectTypeOf<AttendanceEntry['waitlisted']>().toEqualTypeOf<boolean>();
  });

  it('expose l’échéance datée et la tendance de la liste', () => {
    expectTypeOf<Page['deadline_on']>().toEqualTypeOf<string | null | undefined>();
    expectTypeOf<Page['trend']>().toEqualTypeOf<PageTrend | undefined>();
    expectTypeOf<PageTrend['series']>().toEqualTypeOf<number[]>();
  });

  it('expose les chiffres d’une consultation', () => {
    expectTypeOf<Page['survey_stats']>().toEqualTypeOf<SurveyListStats | undefined>();
    expectTypeOf<SurveyListStats['completion_rate']>().toEqualTypeOf<number | null>();
    expectTypeOf<NonNullable<SurveyListStats['drop_off']>['position']>().toEqualTypeOf<number | null>();
  });
});
