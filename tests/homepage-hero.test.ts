import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dir, '..');
const page = readFileSync(join(root, 'src/pages/index.astro'), 'utf8');
const short = readFileSync(join(root, 'src/components/HeroShort.astro'), 'utf8');
const nextStep = readFileSync(join(root, 'src/components/NonMacNextStep.astro'), 'utf8');

describe('homepage hero', () => {
  test('leads the title and H1 with Skilly', () => {
    expect(page).toContain('title="Skilly: voice AI helper that points at the right button"');
    const h1 = page.slice(page.indexOf('<h1'), page.indexOf('</h1>'));
    expect(h1).toContain('Skilly');
    expect('Skilly: voice AI helper that points at the right button'.length).toBeLessThanOrEqual(60);
  });

  test('keeps one download CTA above the fold with the trial line and Mac note', () => {
    const hero = page.slice(page.indexOf('class="people-hero'), page.indexOf('id="how"'));

    expect(hero).toContain('data-ph-event="web_cta_download_clicked"');
    expect(hero).toContain('data-ph-prop-location="people_hero"');
    expect(hero).toContain("trackedDownloadUrl('home', 'people_hero', 'download')");
    expect(hero).not.toContain('href={DOWNLOAD_URL}');
    expect(hero).toContain('Download for Mac');
    expect(hero).toContain('15-minute trial, no card.');
    expect(hero).not.toContain('15-minute free trial');
    expect(hero).toContain('Mac only, macOS 14.2 or later');
    expect(hero).toContain('href="#get-skilly"');
    expect(hero).toContain('id="get-skilly"');
    expect(hero).toContain('location="people_hero_nonmac"');
    expect(hero).toContain('demoLocation="people_hero_nonmac_demo"');
    expect(hero).toContain('Want the full desktop app on Windows? Join the waitlist.');
    expect(hero.indexOf('demoLocation="people_hero_nonmac_demo"')).toBeLessThan(hero.indexOf('id="get-skilly"'));
    const pricing = page.slice(page.indexOf('id="pricing"'));
    expect(pricing).toContain('location="people_hero_nonmac"');
    expect(pricing).not.toContain('people_hero_nonmac_demo');
    expect(pricing).not.toContain('demoLocation');
    expect(page).toContain("trackedDownloadUrl('home', 'people_pricing_download', 'download')");
    expect(nextStep).toContain('Use Skilly in your browser now');
    expect(nextStep).toContain('data-ph-event="web_extension_store_clicked"');
    expect(nextStep).toContain('data-ph-prop-location={location}');
    expect(nextStep).toContain('data-ph-event="web_demo_clicked"');
    expect(nextStep).toContain('data-ph-prop-location={demoLocation}');
    expect(nextStep).toContain('Try the browser demo');
    expect(nextStep).toContain('href="/demo/"');
    expect(nextStep).toContain('No signup. No installation.');
    const mobile = nextStep.slice(nextStep.indexOf('data-nonmac-mobile'));
    expect(mobile).toContain('href="/demo/"');
    expect(mobile).toContain('Try Skilly in your browser');
    expect(mobile).not.toContain('data-ph-event');
    expect(mobile).not.toContain('web_demo_clicked');
    expect(hero).not.toContain('Watch demo');
    expect(hero).not.toContain('Watch the 90-second demo');
  });

  test('loads the YouTube short only after a click, from the nocookie host', () => {
    expect(page).toContain('<HeroShort />');
    expect(short).toContain('https://www.youtube-nocookie.com/embed/Bs4PAOwHotE');
    expect(short).toContain('aspect-ratio: 9 / 16');
    expect(short).toContain("iframe.loading = 'lazy'");
    expect(short).not.toContain('<img');
    expect(short).not.toContain('<iframe');
  });
});
