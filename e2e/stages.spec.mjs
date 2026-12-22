import { expect, test } from '@playwright/test';
import { stages } from '../src/data/stages.ts';

for (const viewport of [
  { width: 1280, height: 900 },
  { width: 390, height: 844 },
]) {
  const mobile = viewport.width < 768;
  test.describe('ステージ攻略 ' + viewport.width, () => {
    test.use({ viewport, hasTouch: mobile });
    test('ホームとナビから通常ステージ全件に到達できる', async ({ page }) => {
      const activate = (locator) => (mobile ? locator.tap() : locator.click());
      await page.goto('/');
      await activate(page.locator('main a[href="/stages/"]:visible'));
      await expect(page).toHaveURL('/stages/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('ステージ攻略一覧');
      const cards = page.locator('main article:visible');
      await expect(cards.locator('h3')).toHaveText(stages.map((stage) => stage.name));
      for (const [index, stage] of stages.entries()) {
        const card = cards.nth(index);
        await expect(card).toHaveAttribute('id', stage.id);
        await expect(card).toContainText(stage.feature);
        await expect(card).toContainText(stage.tip);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      await expect(page.locator('footer:visible a[href="/stages/"]')).toHaveText('ステージ攻略');
      const nav = page.locator((mobile ? '#drawer-panel' : 'header') + ' a[href="/stages/"]');
      if (mobile) await activate(page.locator('#hamburger-btn'));
      await expect(nav).toHaveAttribute('aria-current', 'page');
      await page.goto('/characters/');
      if (mobile) await activate(page.locator('#hamburger-btn'));
      await activate(nav);
      await expect(page).toHaveURL('/stages/');
    });
  });
}
