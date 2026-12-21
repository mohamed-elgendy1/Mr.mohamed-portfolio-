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

test('seed data includes all 7 scene objects and all 9 project categories', () => {
  assert.equal(SCENE_OBJECTS.length, 7);
  assert.equal(PROJECT_CATEGORIES.length, 9);
  assert.equal(INITIAL_PORTFOLIO_DATA.projects.length, 9);
  // Ensure zero fabricated external links exist in seed templates
  for (const project of INITIAL_PORTFOLIO_DATA.projects) {
    assert.equal(project.externalLinks.length, 0);
  }
  for (const resource of INITIAL_PORTFOLIO_DATA.resources) {
    assert.equal(resource.url, '');
  }
});

test('filterProjects filters accurately by category and bilingual search query', () => {
  const all = INITIAL_PORTFOLIO_DATA.projects;
  assert.equal(filterProjects(all, 'all', '', 'en').length, 9);
  assert.equal(filterProjects(all, 'canva-games', '', 'en').length, 1);
  assert.equal(filterProjects(all, 'all', 'NotebookLM', 'ar').length, 1);
  assert.equal(filterProjects(all, 'nearpod', 'Canva', 'en').length, 0);
});

test('countProjectsByCategory counts every category accurately', () => {
  const counts = countProjectsByCategory(INITIAL_PORTFOLIO_DATA.projects);
  assert.equal(counts.all, 9);
  assert.equal(counts['google-ai-studio'], 1);
  assert.equal(counts['pdf-resources'], 1);
});

test('sanitizeExternalUrl blocks unsafe protocols and accepts http/https', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>'), null);
  assert.equal(sanitizeExternalUrl(''), null);
  assert.equal(sanitizeExternalUrl('https://example.edu/lesson'), 'https://example.edu/lesson');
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
