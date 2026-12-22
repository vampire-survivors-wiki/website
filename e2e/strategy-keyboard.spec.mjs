import { expect, test } from '@playwright/test';

for (const { name, view, width, height } of [
  { name: 'PC', view: 'desktop', width: 1280, height: 900 },
  { name: 'スマートフォン', view: 'mobile', width: 390, height: 844 },
]) {
  test(`${name}版の攻略入口で未公開カードを飛ばし、キーボードでキャラクター一覧を開ける`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/strategy/');

    const directory = page.locator(`[data-strategy-view="${view}"]`);
    const breadcrumb = directory.getByRole('navigation', { name: 'パンくずリスト' });
    const characters = directory.getByRole('link', { name: 'キャラクター情報の一覧を見る' });

    // ヘッダーのリンク数に依存せず、本文に入った最初のフォーカスを確認する。
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press('Tab');
      if (await directory.locator(':focus').count()) break;
    }
    await expect(breadcrumb.getByRole('link', { name: 'ホーム' })).toBeFocused();

    if (view === 'desktop') {
      const shortcuts = directory.getByRole('navigation', { name: '攻略カテゴリ' });
      const links = shortcuts.getByRole('link');
      await expect(links).toHaveCount(4);
      for (const link of await links.all()) {
        await page.keyboard.press('Tab');
        await expect(link).toBeFocused();
      }
    }

    // 一覧リンクの前に未公開カードが2件、後ろに1件ある。
    await page.keyboard.press('Tab');
    await expect(characters).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.locator('footer').getByRole('link', { name: 'ホーム' })).toBeFocused();

    await page.keyboard.press('Shift+Tab');
    await expect(characters).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/characters/');
    await expect(page).toHaveTitle(/キャラクター一覧/);
  });
}
