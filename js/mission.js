/* ========================================
   出撃（学習タイマー）
   ======================================== */

const Mission = {
  startTime: null,
  timerInterval: null,

  // 選択中の科目を取得（複数）
  _getSelectedSubjects() {
    const checkboxes = document.querySelectorAll('#subject-checkboxes input[type="checkbox"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
  },

  // がんばるチャレンジがONか
  _isChallengeActive() {
    return document.getElementById('challenge-check').checked;
  },

  // 科目選択の変更時
  onSubjectChange() {
    const selected = this._getSelectedSubjects();
    const btn = document.getElementById('start-mission-btn');
    const hint = document.getElementById('subject-hint');

    if (selected.length === 0) {
      btn.disabled = true;
      hint.textContent = '1つ以上えらんでね';
    } else {
      btn.disabled = false;
      hint.textContent = '';
    }
  },

  // 出撃開始
  start() {
    if (this._getSelectedSubjects().length === 0) return;

    this.startTime = Date.now();

    document.getElementById('mission-standby').classList.add('hidden');
    document.getElementById('mission-active').classList.remove('hidden');
    document.getElementById('mission-result').classList.add('hidden');

    this.timerInterval = setInterval(() => this._updateTimer(), 1000);
  },

  // タイマー更新（時間の記録用。報酬には影響しない）
  _updateTimer() {
    const elapsed = Date.now() - this.startTime;
    const totalSec = Math.floor(elapsed / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;

    document.getElementById('mission-timer').textContent =
      String(min).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
  },

  // 帰還
  end() {
    clearInterval(this.timerInterval);
    this.timerInterval = null;

    const elapsed = Date.now() - this.startTime;
    const totalSec = Math.floor(elapsed / 1000);
    const durationMin = Math.floor(totalSec / 60);
    const remainSec = totalSec % 60;
    const subjects = this._getSelectedSubjects();
    const isChallenge = this._isChallengeActive();

    // 報酬：固定報酬 + がんばりボーナス（任意）
    const baseReward = MISSION_REWARD;
    const challengeBonus = isChallenge ? CHALLENGE_BONUS : 0;
    const totalReward = baseReward + challengeBonus;

    // 結果表示
    document.getElementById('mission-active').classList.add('hidden');
    document.getElementById('mission-result').classList.remove('hidden');

    // 肯定メッセージ（ランダム）
    const msg = RESULT_MESSAGES[Math.floor(Math.random() * RESULT_MESSAGES.length)];
    document.getElementById('result-message').textContent = msg;

    document.getElementById('result-time').textContent = `${durationMin}分${remainSec}秒`;
    document.getElementById('result-base').textContent = `+${baseReward} pts`;

    // チャレンジ行の表示/非表示
    const challengeRow = document.getElementById('result-challenge-row');
    if (isChallenge) {
      challengeRow.classList.remove('hidden');
    } else {
      challengeRow.classList.add('hidden');
    }

    document.getElementById('result-total').textContent = `+${totalReward} pts`;

    // 連続出撃・累計の表示
    const streakEl = document.getElementById('result-streak');
    const streak = Player.data.loginStreak;
    const totalMissions = Player.data.totalMissions + 1;
    if (streak >= 3) {
      streakEl.textContent = `${streak}日連続出撃中！`;
    } else if (totalMissions % 10 === 0) {
      streakEl.textContent = `通算${totalMissions}回目の出撃！`;
    } else {
      streakEl.textContent = '';
    }

    // データ保存
    Player.addResources(totalReward);
    Player.addMission(durationMin);

    const missions = Storage.load('missions') || [];
    missions.push({
      id: 'mission_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      subjects: subjects,
      isChallenge: isChallenge,
      durationMin: durationMin,
      totalReward: totalReward,
      timestamp: Date.now()
    });
    Storage.save('missions', missions);

    this._updateActivityLog(durationMin, subjects, isChallenge);
  },

  // リセット
  reset() {
    document.getElementById('mission-standby').classList.remove('hidden');
    document.getElementById('mission-active').classList.add('hidden');
    document.getElementById('mission-result').classList.add('hidden');
    document.getElementById('mission-timer').textContent = '00:00';
    document.getElementById('subject-hint').textContent = '';

    document.querySelectorAll('#subject-checkboxes input[type="checkbox"]').forEach(cb => {
      cb.checked = false;
    });
    document.getElementById('challenge-check').checked = false;
    document.getElementById('start-mission-btn').disabled = true;
  },

  // アクティビティログ更新
  _updateActivityLog(durationMin, subjects, isChallenge) {
    const today = new Date().toISOString().split('T')[0];
    const logs = Storage.load('activity_logs') || [];
    let todayLog = logs.find(l => l.date === today);

    if (todayLog) {
      todayLog.missions++;
      todayLog.totalMin += durationMin;
      if (isChallenge) todayLog.hasChallenge = true;
      subjects.forEach(s => {
        if (!todayLog.subjects.includes(s)) {
          todayLog.subjects.push(s);
        }
      });
    } else {
      logs.push({
        date: today,
        missions: 1,
        totalMin: durationMin,
        subjects: [...subjects],
        hasChallenge: isChallenge
      });
    }

    Storage.save('activity_logs', logs);
  }
};
