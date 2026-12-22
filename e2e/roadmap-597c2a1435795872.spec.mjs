import { expect, test } from '@playwright/test';

for (const { id, name, label, action } of [
  { id: 'stages', name: 'ステージ', label: '01 STAGES DIRECTORY', action: 'クリック' },
  { id: 'bosses', name: 'ボス', label: '02 BOSS MECHANICS', action: 'Enter' },
]) {
  test(`PC版の攻略カテゴリで${name}を${action}で選ぶとカード上部がヘッダーに隠れない`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/strategy/');
    await page.evaluate(() => document.fonts.ready);
    const shortcuts = page.getByRole('navigation', { name: '攻略カテゴリ' });
    const link = shortcuts.getByRole('link', { name: new RegExp(name) });

    // 即時スクロールでも完了イベントを取り逃さないよう、操作前に登録する。
    const scroll = await page.evaluateHandle(() => ({
      done: new Promise((resolve) =>
        document.addEventListener('scrollend', () => resolve(), { once: true }),
      ),
    }));
    if (action === 'クリック') await link.click();
    else await link.press('Enter');
    await expect(page).toHaveURL(`/strategy/#${id}`);
    await scroll.evaluate(({ done }) => done);

    const headerBottom = await page
      .locator('header')
      .evaluate((el) => el.getBoundingClientRect().bottom);
    const card = page.locator(`[data-strategy-view="desktop"] #${id}`);
    const top = await card.evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(headerBottom);
    expect(top).toBeLessThan(page.viewportSize().height);

    for (const text of [
      card.getByText(label, { exact: true }),
      card.getByRole('heading', { name: `${name}攻略` }),
    ]) {
      await expect(text).toBeVisible();
      await expect(text).toBeInViewport({ ratio: 1 });
      expect(await text.evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(
        headerBottom,
      );
    }
  });
}
