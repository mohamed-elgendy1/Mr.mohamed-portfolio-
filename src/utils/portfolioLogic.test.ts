import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeQuadraticPoints,
  countProjectsByCategory,
  createDraftProject,
  filterProjects,
  formatQuadraticEquation,
  parseLines,
  parseToolsList,
  pickText,
  sanitizeExternalUrl,
} from './portfolioLogic';
import { INITIAL_PORTFOLIO_DATA } from '../data/seedData';
import { PROJECT_CATEGORIES, SCENE_OBJECTS } from '../data/sceneObjects';

test('seed data includes all 7 scene objects, 12 project categories, 18 real projects, and 6 library PDFs', () => {
  assert.equal(SCENE_OBJECTS.length, 7);
  assert.equal(PROJECT_CATEGORIES.length, 12);
  assert.equal(INITIAL_PORTFOLIO_DATA.projects.length, 18);
  assert.equal(INITIAL_PORTFOLIO_DATA.resources.length, 6);

  // Every project link, media URL, and library resource URL must pass sanitization
  for (const project of INITIAL_PORTFOLIO_DATA.projects) {
    assert.equal(project.status, 'published');
    for (const link of project.externalLinks) {
      assert.ok(sanitizeExternalUrl(link.url), `Invalid link on ${project.id}: ${link.url}`);
    }
    for (const media of project.mediaEvidence) {
      assert.ok(sanitizeExternalUrl(media.url), `Invalid media on ${project.id}: ${media.url}`);
    }
  }
  for (const resource of INITIAL_PORTFOLIO_DATA.resources) {
    assert.ok(sanitizeExternalUrl(resource.url), `Invalid resource URL: ${resource.url}`);
  }
});

test('filterProjects filters accurately by category and bilingual search query', () => {
  const all = INITIAL_PORTFOLIO_DATA.projects;
  assert.equal(filterProjects(all, 'all', '', 'en').length, 18);
  assert.equal(filterProjects(all, 'math-lessons', '', 'en').length, 3);
  assert.equal(filterProjects(all, 'stem-diploma', '', 'en').length, 5);
  assert.equal(filterProjects(all, 'research', '', 'en').length, 2);
  assert.equal(filterProjects(all, 'presentations', '', 'en').length, 2);
  assert.equal(filterProjects(all, 'canva-designs', '', 'en').length, 5);
  assert.equal(filterProjects(all, 'google-ai-studio', '', 'en').length, 1);
  assert.equal(filterProjects(all, 'all', 'MA.1.06', 'en').length, 1);
  assert.equal(filterProjects(all, 'all', 'TITANS', 'ar').length, 3);
  assert.equal(filterProjects(all, 'math-lessons', 'TITANS', 'en').length, 0);
});

test('countProjectsByCategory counts every category accurately', () => {
  const counts = countProjectsByCategory(INITIAL_PORTFOLIO_DATA.projects);
  assert.equal(counts.all, 18);
  assert.equal(counts['google-ai-studio'], 1);
  assert.equal(counts['math-lessons'], 3);
  assert.equal(counts['stem-diploma'], 5);
  assert.equal(counts['research'], 2);
  assert.equal(counts['presentations'], 2);
  assert.equal(counts['canva-designs'], 5);
});

test('sanitizeExternalUrl blocks unsafe protocols and traversal, accepts http/https and safe /assets/ paths', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>'), null);
  assert.equal(sanitizeExternalUrl('//evil.com/x.png'), null);
  assert.equal(sanitizeExternalUrl('/assets/../secret.txt'), null);
  assert.equal(sanitizeExternalUrl(''), null);
  assert.equal(sanitizeExternalUrl('https://example.edu/lesson'), 'https://example.edu/lesson');
  assert.equal(
    sanitizeExternalUrl('/assets/aistudio/Math_Glossary_Grades_1-6__2__a57163c4.pdf'),
    '/assets/aistudio/Math_Glossary_Grades_1-6__2__a57163c4.pdf'
  );
});

test('createDraftProject creates clean bilingual draft with empty external links', () => {
  const draft = createDraftProject('d1', 'nearpod', 'Linear Functions', '', '2026-12-18');
  assert.equal(draft.status, 'draft');
  assert.equal(draft.title.en, 'Linear Functions');
  assert.equal(draft.title.ar, 'Linear Functions');
  assert.equal(draft.externalLinks.length, 0);
});

test('quadratic math sandbox helpers compute and format equations correctly', () => {
  assert.equal(formatQuadraticEquation(1, 0, -1), 'f(x) = x² - 1');
  assert.equal(formatQuadraticEquation(-1, 2, 3), 'f(x) = -x² + 2x + 3');
  assert.equal(formatQuadraticEquation(0, 0, 0), 'f(x) = 0');
  const pts = computeQuadraticPoints(1, 0, 0, 10);
  assert.equal(pts.length, 11);
  assert.equal(pts[5].x, 0);
  assert.equal(pts[5].y, 0);
});

test('text parsing helpers trim and filter empty entries', () => {
  assert.deepEqual(parseLines('  Step 1 \n\n Step 2  '), ['Step 1', 'Step 2']);
  assert.deepEqual(parseToolsList('Nearpod, Canva , , PDF'), ['Nearpod', 'Canva', 'PDF']);
  assert.equal(pickText({ en: 'Hello', ar: 'مرحبا' }, 'ar'), 'مرحبا');
});
