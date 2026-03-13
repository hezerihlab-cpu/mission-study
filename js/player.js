/* ========================================
   プレイヤーデータ管理
   ======================================== */

const Player = {
  data: null,

  // 初期化（ロードまたは新規作成）
  init() {
    const saved = Storage.load('player');
    if (saved) {
      this.data = saved;
    } else {
      this.data = {
        name: 'パイロット',
        resources: 0,
        totalResources: 0,
        loginStreak: 0,
        lastLoginDate: null,
        lastBonusDate: null,
        totalMissions: 0,
        totalStudyMin: 0,
        createdAt: this._today()
      };
      this.save();
    }
  },

  save() {
    Storage.save('player', this.data);
  },

  // 資源を追加
  addResources(amount) {
    this.data.resources += amount;
    this.data.totalResources += amount;
    this.save();
  },

  // 資源を消費（足りなければfalse）
  spendResources(amount) {
    if (this.data.resources < amount) return false;
    this.data.resources -= amount;
    this.save();
    return true;
  },

  // 現在の階級を取得
  getRank() {
    let rank = RANKS[0].rank;
    for (const r of RANKS) {
      if (this.data.totalResources >= r.totalResources) {
        rank = r.rank;
      } else {
        break;
      }
    }
    return rank;
  },

  // 出撃記録を追加
  addMission(durationMin) {
    this.data.totalMissions++;
    this.data.totalStudyMin += durationMin;
    this.save();
  },

  // 今日の日付文字列
  _today() {
    return new Date().toISOString().split('T')[0];
  }
};
