import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { appBuyerPages, planLines } from '../src/data/appBuyer.ts';

const root = new URL('../', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), 'utf8');
const clicky = read('src/pages/vs/clicky.astro');
const appLanding = read('src/components/AppLanding.astro');

describe('buyer-intent app landers', () => {
  test('keeps titles and metas inside the snippet limits', () => {
    expect(appBuyerPages.map((page) => page.slug)).toEqual([
      'blender',
      'premiere-pro',
      'davinci-resolve',
      'after-effects',
      'figma',
    ]);

    for (const page of appBuyerPages) {
      expect(page.pageTitle.length, page.slug).toBeLessThanOrEqual(60);
      expect(page.description.length, page.slug).toBeGreaterThanOrEqual(50);
      expect(page.description.length, page.slug).toBeLessThanOrEqual(160);
      expect(page.h1.length, page.slug).toBeGreaterThan(12);
      expect(page.stages.length, page.slug).toBe(7);
    }
  });

  test('uses the pricing.md phrases and does not call Skilly free', () => {
    expect(planLines).toContain('15-minute trial, no card.');
    expect(planLines).toContain('Bring your own OpenAI key: $5/month plus your OpenAI usage.');
    expect(planLines).toContain('Skilly for People Beta — $19/month.');
    expect(planLines.join(' ')).toContain('Houdini is coming soon and not bundled in the app yet.');

    const blob = JSON.stringify(appBuyerPages) + planLines.join('\n');
    expect(blob.toLowerCase()).not.toContain('free');
    expect(blob).not.toMatch(/xcode|photoshop|vs code|vscode|lifetime|founder/i);
    expect(blob).toContain('It never clicks, and it never moves your cursor.');
    expect(blob).not.toMatch(/cursor flies|clicks for you/i);
  });

  test('puts the buyer keywords on the right page', () => {
    const blender = appBuyerPages[0];
    expect(blender.pageTitle.toLowerCase()).toContain('blender ai assistant');
    expect(blender.description.toLowerCase()).toContain('ai for blender');
    expect(blender.tutorHeading).toBe('An AI tutor for Blender');

    const premiere = appBuyerPages[1];
    expect(premiere.pageTitle.toLowerCase()).toContain('ai for premiere pro');
    expect(premiere.tutorHeading).toBe('An AI assistant for Premiere Pro');

    const davinci = appBuyerPages[2];
    expect(davinci.pageTitle.toLowerCase()).toContain('ai for davinci resolve');
    expect(davinci.tutorHeading).toBe('An AI assistant for DaVinci Resolve');

    const afterEffects = appBuyerPages[3];
    expect(afterEffects.pageTitle.toLowerCase()).toContain('ai for after effects');
    expect(afterEffects.description.toLowerCase()).toContain('ai for after effects');
    expect(afterEffects.tutorHeading).toBe('An AI assistant for After Effects');
    expect(afterEffects.skillFileHref).toContain('skills/after-effects-basics/SKILL.md');

    const figma = appBuyerPages[4];
    expect(figma.pageTitle.toLowerCase()).toContain('figma ai assistant');
    expect(figma.h1.toLowerCase()).toContain('figma ai assistant');
    expect(figma.description.toLowerCase()).toContain('ai for figma');
    expect(figma.intro.toLowerCase()).toContain('ai for figma');
    expect(figma.skillFileHref).toContain('skills/figma-basics/SKILL.md');
  });
});

describe('clicky alternative page', () => {
  test('retitles around Clicky alternative and stays inside the snippet limits', () => {
    const title = clicky.match(/const title = '([^']+)';/)?.[1] ?? '';
    const description = clicky.match(/const description =\n\s+'([^']+)';/)?.[1] ?? '';
    expect(title).toContain('Clicky alternative');
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(clicky).toMatch(/<h1[^>]*>\s*Clicky alternative for Mac\s*<\/h1>/);
  });

  test('links the allowed sources and the creative-app landers', () => {
    for (const url of [
      'https://github.com/tryskilly/skilly/blob/main/LICENSE',
      'https://github.com/farzaa/clicky',
      'https://www.heyclicky.com/',
      'https://www.heyclicky.com/for-mac',
      '/privacy-first/',
      '/pricing/',
      '/blender/',
      '/premiere-pro/',
      '/davinci-resolve/',
      '/after-effects/',
      '/figma/',
    ]) {
      expect(clicky, url).toContain(url);
    }
  });

  test('drops unsourced Clicky claims and does not call Skilly free', () => {
    expect(clicky).not.toMatch(/cursor flies|push-to-talk only|3-stack|three-stack|33 hours|5 days|20\+|15 minutes free|15 min free/i);
    expect(clicky).not.toMatch(/lifetime|founder/i);
    expect(clicky).toContain('15-minute trial, no card');
    expect(clicky).toContain('Bring your own OpenAI key: $5/month plus your OpenAI usage.');
    expect(clicky).toContain('It never clicks, and it never moves your cursor.');
  });

  test('puts the Mac download above the fold and after the answer', () => {
    const topAt = clicky.indexOf('data-ph-prop-location="vs_clicky_top"');
    const answerAt = clicky.indexOf('What happens when you ask');
    const midAt = clicky.indexOf('data-ph-prop-location="vs_clicky_mid"');
    expect(topAt).toBeGreaterThan(-1);
    expect(answerAt).toBeGreaterThan(topAt);
    expect(midAt).toBeGreaterThan(answerAt);
    expect(clicky).toContain("trackedDownloadUrl('buyer', 'vs-clicky', 'top')");
    expect(clicky).toContain("trackedDownloadUrl('buyer', 'vs-clicky', 'mid')");
    expect(clicky).toContain('Mac only, macOS 14.2 or later.');
    expect(clicky.match(/location="vs_clicky_nonmac"/g)).toHaveLength(2);
    expect(clicky).toContain('<NonMacNextStep');
    expect(clicky).toContain('id="get-skilly"');
    expect(clicky.indexOf('15-minute trial, no card.')).toBeGreaterThan(topAt);
  });
});

describe('premiere pro buyer CTAs', () => {
  test('puts a distinguishable top and mid download on the Premiere page only', () => {
    const topAt = appLanding.indexOf('data-ph-prop-location="app_premiere-pro_top"');
    const momentAt = appLanding.indexOf('{buyer.moment}');
    const midAt = appLanding.indexOf('data-ph-prop-location="app_premiere-pro_mid"');
    expect(topAt).toBeGreaterThan(-1);
    expect(momentAt).toBeGreaterThan(topAt);
    expect(midAt).toBeGreaterThan(momentAt);
    expect(appLanding).toContain("trackedDownloadUrl('buyer', 'premiere-pro', 'top')");
    expect(appLanding).toContain("trackedDownloadUrl('buyer', 'premiere-pro', 'mid')");
    expect(appLanding).toContain('Mac only, macOS 14.2 or later.');
    expect(appLanding.match(/location="app_premiere-pro_nonmac"/g)).toHaveLength(2);
    expect(appLanding).toContain('slug === \'premiere-pro\'');
    expect(appLanding).toContain('{!premiereCtas && (');
  });
});

describe('buyer page internal links', () => {
  test('links each buyer page once from the three guides', () => {
    const guides = [
      'src/content/learn/chatgpt-screen-sharing-mac.md',
      'src/content/learn/ai-tutor-that-sees-your-screen.md',
      'src/content/learn/how-to-add-bevel-modifier-blender.md',
    ];
    for (const guide of guides) {
      const source = read(guide);
      expect(source.match(/\]\(\/premiere-pro\/\)/g), guide).toHaveLength(1);
      expect(source.match(/\]\(\/vs\/clicky\/\)/g), guide).toHaveLength(1);
    }
    const bevel = read('src/content/learn/how-to-add-bevel-modifier-blender.md');
    expect(bevel).toContain('[AI help inside Premiere Pro](/premiere-pro/)');
    expect(bevel).toContain('[a Clicky alternative](/vs/clicky/)');
    expect(bevel).toContain('title: "Blender bevel modifier: how to add it (4.x and 5.x)"');
    expect(bevel.toLowerCase()).toContain('blender bevel modifier');
  });

  test('links blender lessons to the blender buyer page once', () => {
    const lessons = [
      'src/content/learn/blender-tutorial-for-beginners.md',
      'src/content/learn/blender-3d-viewport-navigation.md',
      'src/content/learn/blender-object-mode-and-the-scene-hierarchy.md',
      'src/content/learn/blender-edit-mode-and-mesh-geometry.md',
      'src/content/learn/blender-core-mesh-editing-tools.md',
      'src/content/learn/blender-modifiers.md',
      'src/content/learn/blender-materials-and-shading.md',
      'src/content/learn/blender-lighting-and-rendering.md',
      'src/content/learn/how-to-add-subdivision-surface-modifier-blender.md',
    ];
    for (const lesson of lessons) {
      const source = read(lesson);
      expect(source.match(/\]\(\/blender\/\)/g), lesson).toHaveLength(1);
      expect(source, lesson).toContain('an AI assistant for Blender](/blender/)');
    }
  });

  test('links general screen-tutor guides to the clicky comparison once', () => {
    const guides = [
      'src/content/learn/enable-screen-recording-permission-macos.md',
      'src/content/learn/houdini-karma-rendering.md',
      'src/content/learn/is-it-safe-to-let-ai-see-your-screen.md',
      'src/content/learn/best-voice-ai-assistant-mac-2026.md',
    ];
    for (const guide of guides) {
      expect(read(guide).match(/\]\(\/vs\/clicky\/\)/g), guide).toHaveLength(1);
    }
    expect(read('src/content/learn/enable-screen-recording-permission-macos.md')).toContain('[Skilly](/)');
    expect(read('src/content/learn/houdini-karma-rendering.md')).toContain('coming soon');
    expect(read('src/content/learn/best-voice-ai-assistant-mac-2026.md')).toContain('[Skilly vs Clicky](/vs/clicky/)');
    expect(read('src/content/learn/best-voice-ai-assistant-mac-2026.md')).not.toMatch(/xcode/i);
  });
});
