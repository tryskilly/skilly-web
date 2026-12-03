import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dir, '..');
const demoPage = readFileSync(join(root, 'src/pages/demo.astro'), 'utf8');
const layout = readFileSync(join(root, 'src/layouts/Layout.astro'), 'utf8');
const widget = readFileSync(join(root, 'src/components/SkillyWebWidget.astro'), 'utf8');

describe('public browser demo', () => {
  test('ships a no-install voice demo with concrete pointable tasks', () => {
    expect(demoPage).toContain('Try Skilly in your browser');
    expect(demoPage).not.toContain('SkillyWebWidget');
    expect(layout.match(/<SkillyWebWidget \/>/g)).toEqual(['<SkillyWebWidget />']);
    expect(demoPage).toContain("id: 'connect-data'");
    expect(demoPage).toContain("id: 'create-workspace'");
    expect(demoPage).toContain("id: 'invite-teammate'");
    expect(demoPage).toContain('data-skilly={step.id}');
    expect(demoPage).toContain('data-demo-start');
  });

  test('reserves space below the fixed marketing navigation', () => {
    expect(demoPage).toContain(
      '<main class="demo-page min-h-screen overflow-x-clip bg-[var(--marketing-canvas)] pt-16 text-[var(--marketing-text)]">',
    );
  });
  test('tracks the conversion funnel without sending conversation content', () => {
    expect(demoPage).toContain("capture('web_browser_demo_viewed')");
    expect(demoPage).toContain("capture('web_browser_demo_session_started')");
    expect(demoPage).toContain("capture('web_browser_demo_point_completed'");
    expect(demoPage).toContain("capture('web_browser_demo_session_completed')");
    expect(demoPage).toContain("capture('web_browser_demo_session_error')");
    expect(demoPage).toContain("We don’t send conversation text to analytics.");
    expect(demoPage).toContain('let demoSessionActive = false');
    expect(demoPage).toContain("setStartState(sessionWasActive ? 'Start another demo' : 'Start voice demo')");
    expect(demoPage).not.toContain('transcript:');
    expect(demoPage).not.toContain("window.Skilly.start(question);\n            setStartState('Stop voice demo')");
  });
});

describe('sitewide launcher label', () => {
  test('keeps the long label on desktop and the short label on phones', () => {
    expect(widget).toContain("script.dataset.skillyLauncher = 'Ask Skilly anything'");
    expect(widget).toContain("var SHORT_LABEL = 'Ask Skilly'");
    expect(widget).toContain("narrow ? SHORT_LABEL : LONG_LABEL");
    expect(widget).toContain('max-width: 480px');
    expect(widget).toContain('transform: translateX(-50%)');
    expect(widget).not.toContain('display: none');
  });
});
