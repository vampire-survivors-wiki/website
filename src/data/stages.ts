export interface Stage {
  id: string;
  name: string;
  nameEn: string;
  feature: string;
  tip: string;
}

// 本編の通常ステージ。機種・バージョン別の差異は未検証。
// 01–03 https://dengekionline.com/articles/130932/
export const stages: Stage[] = [
  {
    id: 'mad-forest',
    name: '狂乱の森',
    nameEn: 'Mad Forest',
    feature: 'コウモリが群れる森。花の輪が退路をふさぐ。',
    tip: '序盤にニンニクを強化しよう。花に囲まれても、近づくコウモリをまとめて倒せる。',
  },
  {
    id: 'inlaid-library',
    name: '象眼の図書館',
    nameEn: 'Inlaid Library',
    feature: '上下を壁に挟まれ、机や本棚が並ぶ横長の通路。',
    tip: '開始地点の左上で緑の経験値石を拾おう。そのまま左へ進むと「空白の書」も手に入る。',
  },
  {
    id: 'dairy-plant',
    name: '酪農場',
    nameEn: 'Dairy Plant',
    feature: '障害物の多い工場内に、線路とトロッコが点在する。',
    tip: '敵の群れを線路に誘い込んでから、トロッコを攻撃しよう。線路上の敵に大ダメージを与えられる。',
  },
  // https://gamerch.com/vampiresurvivors/344084
  {
    id: 'gallo-tower',
    name: 'ガロの塔',
    nameEn: 'Gallo Tower',
    feature: '縦長の塔。赤いスイッチを踏むと敵が出現する。',
    tip: '上下から挟まれたら、赤い床を避けて横に逃げよう。敵を増やさずに反撃の余地を作れる。',
  },
  // https://gamerch.com/vampiresurvivors/362664
  {
    id: 'cappella-magna',
    name: 'マグナ礼拝堂',
    nameEn: 'Cappella Magna',
    feature: '「黄の印」入手後から「大いなる福音」を取るまでは、道中で死神が次々に現れる。',
    tip: '床のロザリオを残して近くで戦おう。青い死神が現れたら、水に追い詰められる前に拾って倒そう。',
  },
];
