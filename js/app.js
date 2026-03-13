/* ========================================
   アプリ初期化・画面切替
   ======================================== */

const App = {
  currentScreen: 'splash',

  init() {
    // プレイヤーデータ初期化
    Player.init();

    // イベントリスナー登録
    this._bindEvents();

    // スプラッシュ画面: 1.5秒後にスタートボタンを表示
    setTimeout(() => {
      document.querySelector('.splash-loading').style.display = 'none';
      document.getElementById('splash-start-btn').classList.remove('hidden');
    }, 1500);
  },

  // スプラッシュからホームへ遷移
  startFromSplash() {
    this.navigateTo('home');

    // ログインボーナスチェック
    if (LoginBonus.check()) {
      LoginBonus.show();
    }

    this.updateHomeUI();
  },

  // 画面切替
  navigateTo(screenId) {
    // 全画面を非表示
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    // 対象画面を表示
    const screen = document.getElementById('screen-' + screenId);
    if (screen) {
      screen.classList.add('active');
      this.currentScreen = screenId;
    }

    // 画面ごとの初期化
    switch (screenId) {
      case 'home':
        this.updateHomeUI();
        break;
      case 'mission':
        Mission.reset();
        break;
      case 'gacha':
        Gacha.updateUI();
        break;
      case 'history':
        History.updateUI();
        break;
    }

    // ナビゲーションのアクティブ状態を更新
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.screen === screenId);
    });
  },

  // ホーム画面のUI更新
  updateHomeUI() {
    document.getElementById('home-rank').textContent = Player.getRank();
    document.getElementById('home-resources').textContent = `資源: ${Player.data.resources} pts`;
    document.getElementById('home-streak').textContent = Player.data.loginStreak;
  },

  // イベントリスナーの登録
  _bindEvents() {
    // ナビゲーションボタン
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.navigateTo(btn.dataset.screen);
      });
    });

    // 戻るボタン
    document.querySelectorAll('.back-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.navigateTo(btn.dataset.screen);
      });
    });

    // スプラッシュのスタートボタン
    document.getElementById('splash-start-btn').addEventListener('click', () => {
      this.startFromSplash();
    });

    // ログインボーナス受け取り
    document.getElementById('claim-bonus-btn').addEventListener('click', () => {
      LoginBonus.claim();
    });

    // 科目チェックボックスの変更
    document.querySelectorAll('#subject-checkboxes input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', () => {
        Mission.onSubjectChange();
      });
    });

    // 出撃開始
    document.getElementById('start-mission-btn').addEventListener('click', () => {
      Mission.start();
    });

    // 帰還
    document.getElementById('end-mission-btn').addEventListener('click', () => {
      Mission.end();
    });

    // リザルトからの遷移
    document.getElementById('result-to-gacha').addEventListener('click', () => {
      this.navigateTo('gacha');
    });

    document.getElementById('result-to-home').addEventListener('click', () => {
      this.navigateTo('home');
    });

    // ガチャ
    document.getElementById('gacha-single-btn').addEventListener('click', () => {
      Gacha.pull();
    });

    document.getElementById('gacha-triple-btn').addEventListener('click', () => {
      Gacha.pullTriple();
    });

    // カレンダー前後
    document.getElementById('cal-prev').addEventListener('click', () => {
      History.prevMonth();
    });

    document.getElementById('cal-next').addEventListener('click', () => {
      History.nextMonth();
    });
  }
};

// アプリ起動
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
