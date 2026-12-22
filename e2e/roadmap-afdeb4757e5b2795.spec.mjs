import { expect, test } from '@playwright/test';

for (const width of [320, 390]) {
  test(`攻略一覧（${width}px）で未公開カードは準備中を欠けずに表示し、公開カードだけに矢印を示す`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/strategy/');
    await page.evaluate(() => document.fonts.ready);

    const directory = page.locator('[data-strategy-view="mobile"]');
    for (const name of ['ステージ攻略', 'ボス攻略', 'アンロック攻略']) {
      const card = directory.locator('a').filter({ has: page.getByRole('heading', { name }) });
      const label = card.getByText('準備中', { exact: true });
      await expect(label).toBeVisible();
      await expect(card.locator('svg')).toHaveCount(0);
      await label.scrollIntoViewIfNeeded();
      await expect(label).toBeInViewport({ ratio: 1 });
      // 要素自体が見えていても、文字が枠からはみ出していないか確認する。
      expect(
        await label.evaluate(
          (element) =>
            element.scrollWidth <= element.clientWidth &&
            element.scrollHeight <= element.clientHeight,
        ),
      ).toBe(true);
    }

    const characters = directory.getByRole('link', { name: 'キャラクター情報の一覧を見る' });
    await expect(characters.locator('svg')).toBeVisible();
    await expect(characters).not.toContainText('準備中');
  });
}
