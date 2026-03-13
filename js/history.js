/* ========================================
   戦歴画面
   ======================================== */

const History = {
  currentYear: new Date().getFullYear(),
  currentMonth: new Date().getMonth(), // 0-indexed

  // 画面を更新
  updateUI() {
    this._updateProfile();
    this._renderCalendar();
    this._renderCollection();
  },

  // プロフィール部分の更新
  _updateProfile() {
    document.getElementById('history-rank').textContent = Player.getRank();
    document.getElementById('history-missions').textContent = Player.data.totalMissions + '回';

    const hours = Math.floor(Player.data.totalStudyMin / 60);
    const mins = Player.data.totalStudyMin % 60;
    document.getElementById('history-time').textContent =
      hours > 0 ? `${hours}時間${mins}分` : `${mins}分`;
  },

  // カレンダー表示
  _renderCalendar() {
    const year = this.currentYear;
    const month = this.currentMonth;

    document.getElementById('cal-month').textContent =
      `${year}年${month + 1}月`;

    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    // 曜日ヘッダー
    const dayNames = ['月', '火', '水', '木', '金', '土', '日'];
    dayNames.forEach(name => {
      const el = document.createElement('div');
      el.className = 'cal-day-header';
      el.textContent = name;
      grid.appendChild(el);
    });

    // 月の最初の日の曜日（月曜始まり）
    const firstDay = new Date(year, month, 1);
    let startDow = firstDay.getDay(); // 0=日曜
    startDow = startDow === 0 ? 6 : startDow - 1; // 月曜=0に変換

    // 月の日数
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // 今日
    const today = new Date().toISOString().split('T')[0];

    // アクティビティログ
    const logs = Storage.load('activity_logs') || [];
    const logMap = {};
    logs.forEach(l => { logMap[l.date] = l; });

    // 空白セル
    for (let i = 0; i < startDow; i++) {
      const el = document.createElement('div');
      el.className = 'cal-day empty';
      grid.appendChild(el);
    }

    // 日付セル
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const el = document.createElement('div');
      el.className = 'cal-day';
      const log = logMap[dateStr];

      if (log) {
        el.classList.add('has-mission');
        if (log.hasChallenge) {
          el.classList.add('has-challenge');
        }
      }
      if (dateStr === today) {
        el.classList.add('today');
      }

      el.textContent = d;
      grid.appendChild(el);
    }
  },

  // コレクション表示
  _renderCollection() {
    const owned = Storage.load('player_weapons') || [];

    // ユニークな兵器IDを抽出
    const uniqueWeaponIds = [...new Set(owned.map(w => w.weaponId))];

    document.getElementById('collection-count').textContent =
      `${uniqueWeaponIds.length}/${WEAPONS.length}`;

    const grid = document.getElementById('collection-grid');
    grid.innerHTML = '';

    // 所持している兵器を表示（レア度降順）
    const ownedWeapons = uniqueWeaponIds
      .map(id => WEAPONS.find(w => w.id === id))
      .filter(Boolean)
      .sort((a, b) => b.rarity - a.rarity);

    ownedWeapons.forEach(weapon => {
      const typeInfo = WEAPON_TYPES[weapon.type];
      const stars = '★'.repeat(weapon.rarity);
      const starsClass = 'stars-' + weapon.rarity;

      const el = document.createElement('div');
      el.className = `collection-item rarity-${weapon.rarity}`;
      el.innerHTML = `
        <div class="weapon-icon">${typeInfo.icon}</div>
        <div class="weapon-stars ${starsClass}">${stars}</div>
        <div class="weapon-name">${weapon.name}</div>
      `;
      grid.appendChild(el);
    });

    // 兵器がない場合
    if (ownedWeapons.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-sub);font-size:16px;">開発ラボで兵器を開発しよう！</p>';
    }
  },

  // 前月
  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 0) {
      this.currentMonth = 11;
      this.currentYear--;
    }
    this._renderCalendar();
  },

  // 次月
  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 11) {
      this.currentMonth = 0;
      this.currentYear++;
    }
    this._renderCalendar();
  }
};
