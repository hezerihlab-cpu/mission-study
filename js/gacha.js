/* ========================================
   工廠（ガチャ）
   ======================================== */

const Gacha = {
  // ガチャを引く（1回）
  pull() {
    if (!Player.spendResources(GACHA_COST.single)) {
      alert('資源が足りません！出撃して資源を集めよう！');
      return;
    }

    const weapon = this._rollWeapon();
    this._saveWeapon(weapon);
    this._displaySingle(weapon);
    this.updateUI();
    App.updateHomeUI();
  },

  // ガチャを引く（3回）
  pullTriple() {
    if (!Player.spendResources(GACHA_COST.triple)) {
      alert('資源が足りません！出撃して資源を集めよう！');
      return;
    }

    const weapons = [this._rollWeapon(), this._rollWeapon(), this._rollWeapon()];
    weapons.forEach(w => this._saveWeapon(w));
    this._displayMultiple(weapons);
    this.updateUI();
    App.updateHomeUI();
  },

  // レアリティを抽選してランダムな兵器を返す
  _rollWeapon() {
    const rand = Math.random();
    let cumulative = 0;
    let rarity = 1;

    for (const rate of GACHA_RATES) {
      cumulative += rate.rate;
      if (rand <= cumulative) {
        rarity = rate.rarity;
        break;
      }
    }

    const candidates = WEAPONS.filter(w => w.rarity === rarity);
    const weapon = candidates[Math.floor(Math.random() * candidates.length)];
    return weapon;
  },

  // 兵器を所持リストに保存
  _saveWeapon(weapon) {
    const owned = Storage.load('player_weapons') || [];
    const isNew = !owned.some(w => w.weaponId === weapon.id);

    owned.push({
      id: 'pw_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      weaponId: weapon.id,
      acquiredAt: new Date().toISOString().split('T')[0],
      isNew: isNew
    });

    Storage.save('player_weapons', owned);

    // ガチャ履歴に保存
    const history = Storage.load('gacha_history') || [];
    history.unshift({
      weaponId: weapon.id,
      name: weapon.name,
      rarity: weapon.rarity,
      timestamp: Date.now(),
      isNew: isNew
    });
    // 直近20件まで保持
    if (history.length > 20) history.length = 20;
    Storage.save('gacha_history', history);
  },

  // 単発結果表示
  _displaySingle(weapon) {
    const area = document.getElementById('gacha-result-area');
    const typeInfo = WEAPON_TYPES[weapon.type];
    const stars = '★'.repeat(weapon.rarity);
    const starsClass = 'stars-' + weapon.rarity;
    const owned = Storage.load('player_weapons') || [];
    const count = owned.filter(w => w.weaponId === weapon.id).length;
    const isNew = count === 1;

    area.innerHTML = `
      <div class="gacha-result-display slide-up">
        <div class="gacha-weapon-icon">${typeInfo.icon}</div>
        <div class="gacha-weapon-stars ${starsClass}">${stars}</div>
        <div class="gacha-weapon-name">${weapon.name}</div>
        <div class="gacha-weapon-type">${typeInfo.label}</div>
        ${isNew ? '<span class="gacha-new-badge">NEW!</span>' : ''}
      </div>
    `;
  },

  // 3連結果表示
  _displayMultiple(weapons) {
    const area = document.getElementById('gacha-result-area');
    const owned = Storage.load('player_weapons') || [];

    const items = weapons.map(weapon => {
      const typeInfo = WEAPON_TYPES[weapon.type];
      const stars = '★'.repeat(weapon.rarity);
      const starsClass = 'stars-' + weapon.rarity;
      // 3連の中で最初の1つだけNEW判定
      const countBefore = owned.filter(w => w.weaponId === weapon.id).length;

      return `
        <div class="gacha-multi-item slide-up">
          <div class="gacha-weapon-icon">${typeInfo.icon}</div>
          <div class="gacha-weapon-stars ${starsClass}">${stars}</div>
          <div class="gacha-weapon-name">${weapon.name}</div>
        </div>
      `;
    }).join('');

    area.innerHTML = `<div class="gacha-multi-results">${items}</div>`;
  },

  // UI更新
  updateUI() {
    document.getElementById('gacha-resources').textContent = `資源: ${Player.data.resources} pts`;

    // ボタンの有効/無効
    document.getElementById('gacha-single-btn').disabled = Player.data.resources < GACHA_COST.single;
    document.getElementById('gacha-triple-btn').disabled = Player.data.resources < GACHA_COST.triple;

    // 履歴表示
    const history = Storage.load('gacha_history') || [];
    const list = document.getElementById('gacha-history-list');
    list.innerHTML = history.slice(0, 5).map(item => {
      const starsClass = 'stars-' + item.rarity;
      return `
        <div class="gacha-history-item">
          <span class="${starsClass}">${'★'.repeat(item.rarity)}</span>
          <span>${item.name}</span>
        </div>
      `;
    }).join('');
  }
};
