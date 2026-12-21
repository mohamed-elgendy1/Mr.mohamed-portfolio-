import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PORTFOLIO_DATA } from '../data/seedData';
import {
  createAchievementRecord,
  filterAchievements,
  filterProjectsByShowcaseGroup,
  getShowcaseGroupForCategory,
} from './portfolioFilters';

test('showcase group filters map all project categories cleanly', () => {
  const all = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'all');
  assert.equal(all.length, INITIAL_PORTFOLIO_DATA.projects.length);

  const mathLearning = filterProjectsByShowcaseGroup(
    INITIAL_PORTFOLIO_DATA.projects,
    'math-learning'
  );
  assert.ok(mathLearning.some((p) => p.category === 'nearpod'));
  assert.ok(mathLearning.some((p) => p.category === 'canva-games'));

  const aiTech = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'ai-tech');
  assert.ok(aiTech.some((p) => p.category === 'notebooklm'));
  assert.ok(aiTech.some((p) => p.category === 'google-ai-studio'));

  const design = filterProjectsByShowcaseGroup(INITIAL_PORTFOLIO_DATA.projects, 'design');
  assert.ok(design.every((p) => p.category === 'canva-designs'));

  assert.equal(getShowcaseGroupForCategory('presentations').id, 'presentations');
  assert.equal(getShowcaseGroupForCategory('pdf-resources').id, 'reports');
});

test('achievements seed data includes featured ongoing STEM diploma milestone and honest placeholders', () => {
  const list = INITIAL_PORTFOLIO_DATA.achievements;
  assert.ok(list.length >= 4);
  const featured = list.find((a) => a.featured);
  assert.ok(featured);
  assert.equal(featured.id, 'ach-stem-diploma');

  const certs = filterAchievements(list, 'certificate');
  assert.ok(certs.every((c) => c.category === 'certificate'));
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
