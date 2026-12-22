import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PORTFOLIO_DATA } from '../data/seedData';
import {
  createAchievementRecord,
  filterAchievements,
  filterProjectsByShowcaseGroup,
  getPopulatedShowcaseGroups,
  getShowcaseGroupForCategory,
} from './portfolioFilters';

test('showcase group filters map all real project categories cleanly and hide empty groups', () => {
  const all = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'all');
  assert.equal(all.length, 18);

  const populated = getPopulatedShowcaseGroups(INITIAL_PORTFOLIO_DATA.projects);
  assert.equal(populated.length, 7);

  const mathLessons = filterProjectsByShowcaseGroup(
    INITIAL_PORTFOLIO_DATA.projects,
    'math-lessons'
  );
  assert.equal(mathLessons.length, 3);
  assert.ok(mathLessons.every((p) => p.category === 'math-lessons'));

  const stemDiploma = filterProjectsByShowcaseGroup(
    INITIAL_PORTFOLIO_DATA.projects,
    'stem-diploma'
  );
  assert.equal(stemDiploma.length, 5);
  assert.ok(stemDiploma.every((p) => p.category === 'stem-diploma'));

  const research = filterProjectsByShowcaseGroup(
    INITIAL_PORTFOLIO_DATA.projects,
    'research'
  );
  assert.equal(research.length, 2);

  const aiTech = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'ai-tech');
  assert.equal(aiTech.length, 1);
  assert.equal(aiTech[0].category, 'google-ai-studio');

  const design = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'design');
  assert.equal(design.length, 5);
  assert.ok(design.every((p) => p.category === 'canva-designs'));

  assert.equal(getShowcaseGroupForCategory('presentations').id, 'presentations');
  assert.equal(getShowcaseGroupForCategory('research').id, 'research');
  assert.equal(getShowcaseGroupForCategory('math-lessons').id, 'math-lessons');
  assert.equal(getShowcaseGroupForCategory('stem-diploma').id, 'stem-diploma');
});

test('achievements seed data contains only the real verified ongoing STEM diploma milestone', () => {
  const list = INITIAL_PORTFOLIO_DATA.achievements;
  assert.equal(list.length, 1);
  const featured = list.find((a) => a.featured);
  assert.ok(featured);
  assert.equal(featured.id, 'ach-stem-diploma');
  assert.equal(featured.status, 'verified');

  const certs = filterAchievements(list, 'certificate');
  assert.equal(certs.length, 0);
});

test('createAchievementRecord sanitizes unsafe URLs and populates fallbacks cleanly', () => {
  const rec = createAchievementRecord({
    id: 'ach-test',
    category: 'certificate',
    year: '2026',
    titleEn: 'Verified Workshop',
    titleAr: '',
    orgEn: 'Local Academy',
    orgAr: '',
    summaryEn: 'Completed session',
    summaryAr: '',
    documentUrl: 'javascript:alert(1)',
  });
  assert.equal(rec.documentUrl, '');
  assert.equal(rec.title.ar, 'Verified Workshop');
  assert.equal(rec.status, 'verified');

  const safeRec = createAchievementRecord({
    id: 'ach-safe',
    category: 'milestone',
    year: '2026',
    titleEn: 'Real Record',
    titleAr: 'سجل حقيقي',
    orgEn: 'Institute',
    orgAr: 'معهد',
    summaryEn: 'Summary',
    summaryAr: 'ملخص',
    documentUrl: 'https://example.org/certificate.pdf',
  });
  assert.equal(safeRec.documentUrl, 'https://example.org/certificate.pdf');
});
