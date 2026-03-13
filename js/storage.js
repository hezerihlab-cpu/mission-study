/* ========================================
   localStorage 管理
   ======================================== */

const Storage = {
  _getKey(key) {
    return 'ms_' + key;
  },

  save(key, data) {
    try {
      localStorage.setItem(this._getKey(key), JSON.stringify(data));
    } catch (e) {
      console.error('Storage save error:', e);
    }
  },

  load(key) {
    try {
      const data = localStorage.getItem(this._getKey(key));
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Storage load error:', e);
      return null;
    }
  },

  remove(key) {
    localStorage.removeItem(this._getKey(key));
  },

  // 全データクリア（デバッグ用）
  clearAll() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith('ms_'));
    keys.forEach(k => localStorage.removeItem(k));
  }
};
