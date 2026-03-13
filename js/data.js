/* ========================================
   マスターデータ
   ======================================== */

// 階級テーブル
// 1日1回出撃(100pts) + ログインボーナス(平均150pts/日) ≒ 250pts/日
// がんばりボーナスありなら280pts/日
// 約1週間で1昇進、全制覇に約6ヶ月が目安
const RANKS = [
  { rank: '二等兵',   totalResources: 0 },
  { rank: '一等兵',   totalResources: 500 },     // 約2日
  { rank: '上等兵',   totalResources: 1500 },    // 約1週間
  { rank: '伍長',     totalResources: 3000 },    // 約2週間
  { rank: '軍曹',     totalResources: 5000 },    // 約3週間
  { rank: '曹長',     totalResources: 8000 },    // 約1ヶ月
  { rank: '少尉',     totalResources: 12000 },   // 約1.5ヶ月
  { rank: '中尉',     totalResources: 18000 },   // 約2ヶ月
  { rank: '大尉',     totalResources: 25000 },   // 約3ヶ月
  { rank: '少佐',     totalResources: 35000 },   // 約4ヶ月
  { rank: '中佐',     totalResources: 50000 },   // 約5ヶ月
  { rank: '大佐',     totalResources: 70000 },   // 約7ヶ月
  { rank: '准将',     totalResources: 100000 },  // 約10ヶ月
  { rank: '大将',     totalResources: 150000 },  // 約1年3ヶ月
  { rank: '元帥',     totalResources: 200000 },  // 約1年8ヶ月
];

const LOGIN_REWARDS = [50, 50, 100, 100, 150, 200, 500];

const GACHA_COST = {
  single: 100,
  triple: 270
};

const GACHA_RATES = [
  { rarity: 1, rate: 0.25 },
  { rarity: 2, rate: 0.35 },
  { rarity: 3, rate: 0.25 },
  { rarity: 4, rate: 0.12 },
  { rarity: 5, rate: 0.03 },
];

const WEAPON_TYPES = {
  fighter:    { label: '戦闘機', icon: '✈' },
  bomber:     { label: '爆撃機', icon: '🛩' },
  battleship: { label: '戦艦',   icon: '🚢' },
  submarine:  { label: '潜水艦', icon: '🛥' },
  mecha:      { label: '機動兵器', icon: '🤖' },
  tank:       { label: '戦車',   icon: '🏗' },
};

const WEAPONS = [
  // ★1
  { id: 'wp_001', name: '九五式軽戦車',     type: 'tank',       rarity: 1, attack: 20,  hp: 40,  speed: 60 },
  { id: 'wp_002', name: '偵察艇',           type: 'submarine',  rarity: 1, attack: 15,  hp: 30,  speed: 80 },
  { id: 'wp_003', name: '練習機',           type: 'fighter',    rarity: 1, attack: 25,  hp: 20,  speed: 90 },
  { id: 'wp_004', name: '輸送船',           type: 'battleship', rarity: 1, attack: 10,  hp: 60,  speed: 30 },
  { id: 'wp_005', name: '旧式バトルポッド',  type: 'mecha',      rarity: 1, attack: 30,  hp: 35,  speed: 50 },

  // ★2
  { id: 'wp_006', name: '九七式中戦車',     type: 'tank',       rarity: 2, attack: 45,  hp: 70,  speed: 55 },
  { id: 'wp_007', name: '伊号潜水艦',       type: 'submarine',  rarity: 2, attack: 40,  hp: 50,  speed: 70 },
  { id: 'wp_008', name: '九六式艦戦',       type: 'fighter',    rarity: 2, attack: 50,  hp: 35,  speed: 100 },
  { id: 'wp_009', name: '軽巡洋艦',         type: 'battleship', rarity: 2, attack: 55,  hp: 80,  speed: 50 },
  { id: 'wp_010', name: '陸戦型ワーカー',    type: 'mecha',      rarity: 2, attack: 60,  hp: 55,  speed: 65 },
  { id: 'wp_011', name: '九九式爆撃機',     type: 'bomber',     rarity: 2, attack: 65,  hp: 40,  speed: 60 },

  // ★3
  { id: 'wp_012', name: '零式戦闘機',       type: 'fighter',    rarity: 3, attack: 80,  hp: 50,  speed: 130 },
  { id: 'wp_013', name: '重巡洋艦',         type: 'battleship', rarity: 3, attack: 85,  hp: 120, speed: 45 },
  { id: 'wp_014', name: '三式中戦車',       type: 'tank',       rarity: 3, attack: 75,  hp: 100, speed: 50 },
  { id: 'wp_015', name: '一式陸攻',         type: 'bomber',     rarity: 3, attack: 90,  hp: 60,  speed: 80 },
  { id: 'wp_016', name: '量産型アーマー',    type: 'mecha',      rarity: 3, attack: 85,  hp: 80,  speed: 75 },
  { id: 'wp_017', name: '海龍型潜水艦',     type: 'submarine',  rarity: 3, attack: 70,  hp: 70,  speed: 90 },

  // ★4
  { id: 'wp_018', name: '紫電改',           type: 'fighter',    rarity: 4, attack: 120, hp: 70,  speed: 150 },
  { id: 'wp_019', name: '大和型戦艦',       type: 'battleship', rarity: 4, attack: 150, hp: 200, speed: 30 },
  { id: 'wp_020', name: '飛龍型空母',       type: 'battleship', rarity: 4, attack: 130, hp: 160, speed: 40 },
  { id: 'wp_021', name: '試作型ガンアーマー', type: 'mecha',      rarity: 4, attack: 140, hp: 120, speed: 90 },
  { id: 'wp_022', name: '銀河爆撃機',       type: 'bomber',     rarity: 4, attack: 145, hp: 80,  speed: 100 },

  // ★5
  { id: 'wp_023', name: 'スーパーゼロ',      type: 'fighter',    rarity: 5, attack: 180, hp: 100, speed: 200 },
  { id: 'wp_024', name: '超弩級戦艦ムサシ',  type: 'battleship', rarity: 5, attack: 200, hp: 300, speed: 25 },
  { id: 'wp_025', name: 'ガンアーマーMk-II', type: 'mecha',      rarity: 5, attack: 190, hp: 180, speed: 120 },
];

// 報酬設計
// 「やった」という事実に対して固定報酬。長さで差をつけない。
// 理由：LDの子にとって学習時間が長い＝頑張った ではない。
//       やりたくないことに向き合った事実自体が価値。
const MISSION_REWARD = 100;            // 1回の出撃で固定100pts
const CHALLENGE_BONUS = 30;            // がんばりボーナス

// 科目リスト
const SUBJECTS = ['算数', '国語', '理科', '英語'];

// リザルトメッセージ（ランダムで表示、やった事実を肯定する）
const RESULT_MESSAGES = [
  '今日もやったね！',
  'よくがんばった！',
  'おつかれさま！',
  'すごい！出撃完了！',
  'ナイスファイト！',
  '任務完了！カッコいい！',
  'さすがだね！',
];
