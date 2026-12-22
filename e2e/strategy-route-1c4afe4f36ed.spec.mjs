import { expect, test } from '@playwright/test';

test('攻略から一覧へ進み、戻って画面幅を変えても公開カードだけで遷移できる', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.locator('header nav').getByRole('link', { name: '攻略' }).click();
  await expect(page).toHaveURL('/strategy/');

  for (const view of ['desktop', 'mobile']) {
    if (view === 'mobile') {
      await page.setViewportSize({ width: 390, height: 844 });
    }
    const directory = page.locator(`[data-strategy-view="${view}"]`);
    await expect(directory).toBeVisible();

    for (const name of ['ステージ攻略', 'ボス攻略', 'アンロック攻略']) {
      const heading = page.getByRole('heading', { name });
      const target =
        view === 'desktop'
          ? directory.locator('section').filter({ has: heading }).getByText('準備中')
          : directory.locator(heading);
      // 無効な要素でも実際の座標をクリックし、背後のリンクへの誤遷移も検出する。
      await target.click({ force: true });
      await expect(page).toHaveURL('/strategy/');
    }

    await directory.getByRole('link', { name: 'キャラクター情報の一覧を見る' }).click();
    await expect(page).toHaveURL('/characters/');
    await expect(page.getByRole('heading', { name: 'キャラクター一覧' })).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL('/strategy/');
    await expect(directory.getByRole('heading', { name: '攻略ディレクトリ' })).toBeVisible();
  }

  await page.goBack();
  await expect(page).toHaveURL('/');
});
