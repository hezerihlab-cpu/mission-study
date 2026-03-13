/* ========================================
   ログインボーナス
   ======================================== */

const LoginBonus = {
  // ログインボーナスをチェック・表示
  check() {
    const today = Player.data.lastLoginDate;
    const now = this._today();

    if (today === now) {
      // 今日はすでにログイン済み
      return false;
    }

    // 連続ログインの判定
    if (today) {
      const lastDate = new Date(today);
      const nowDate = new Date(now);
      const diffDays = Math.floor((nowDate - lastDate) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // 連続
        Player.data.loginStreak++;
      } else {
        // 途切れた
        Player.data.loginStreak = 1;
      }
    } else {
      // 初回
      Player.data.loginStreak = 1;
    }

    Player.data.lastLoginDate = now;
    Player.save();

    return true;
  },

  // ボーナスポップアップを表示
  show() {
    const overlay = document.getElementById('login-bonus-overlay');
    const container = document.getElementById('bonus-days');
    container.innerHTML = '';

    const currentDay = ((Player.data.loginStreak - 1) % 7);

    for (let i = 0; i < 7; i++) {
      const dayEl = document.createElement('div');
      dayEl.className = 'bonus-day';

      if (i < currentDay) {
        dayEl.classList.add('claimed');
      } else if (i === currentDay) {
        dayEl.classList.add('today');
      } else {
        dayEl.classList.add('future');
      }

      dayEl.innerHTML = `
        <div class="day-label">Day ${i + 1}</div>
        <div class="day-reward">${LOGIN_REWARDS[i]}</div>
      `;
      container.appendChild(dayEl);
    }

    overlay.classList.remove('hidden');
  },

  // ボーナスを受け取る
  claim() {
    const dayIndex = ((Player.data.loginStreak - 1) % 7);
    const reward = LOGIN_REWARDS[dayIndex];

    Player.addResources(reward);
    Player.data.lastBonusDate = this._today();
    Player.save();

    document.getElementById('login-bonus-overlay').classList.add('hidden');
    App.updateHomeUI();
  },

  _today() {
    return new Date().toISOString().split('T')[0];
  }
};
