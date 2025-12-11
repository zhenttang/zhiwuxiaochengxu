// app.js
const config = require('./config');
const api = require('./utils/api');

App({
  globalData: {
    apiBase: config.apiBase,
    userId: config.userId || 1,
    darkMode: false,
    bookmarked: [], // 收藏的文章ID列表
    userSettings: {
      notifications: true,
      darkMode: false,
      publicProfile: true,
      showCollections: true,
      allowSearch: true
    }
  },

  onLaunch() {
    const storedSettings = wx.getStorageSync('userSettings') || null;
    const darkMode = wx.getStorageSync('darkMode');
    const bookmarked = wx.getStorageSync('bookmarked') || [];

    const mergedSettings = storedSettings ? { ...this.globalData.userSettings, ...storedSettings } : this.globalData.userSettings;
    const resolvedDarkMode = typeof darkMode === 'boolean' ? darkMode : mergedSettings.darkMode || false;

    this.globalData.darkMode = resolvedDarkMode;
    this.setBookmarks(bookmarked);
    this.globalData.userSettings = {
      ...mergedSettings,
      darkMode: resolvedDarkMode
    };
  },

  // 切换深色模式
  toggleDarkMode() {
    this.globalData.darkMode = !this.globalData.darkMode;
    this.globalData.userSettings.darkMode = this.globalData.darkMode;
    wx.setStorageSync('darkMode', this.globalData.darkMode);
    wx.setStorageSync('userSettings', this.globalData.userSettings);

    const pages = getCurrentPages();
    pages.forEach(page => {
      if (page.setDarkMode) {
        page.setDarkMode(this.globalData.darkMode);
      }
    });
  },

  setBookmarks(ids = []) {
    this.globalData.bookmarked = ids;
    wx.setStorageSync('bookmarked', ids);
  },

  async fetchBookmarks() {
    const res = await api.fetchBookmarks(this.globalData.userId);
    const ids = (res && res.articleIds) || [];
    this.setBookmarks(ids);
    return ids;
  },

  // 切换收藏
  async toggleBookmark(articleId) {
    if (!articleId) return false;
    const res = await api.toggleBookmark(articleId, this.globalData.userId);
    const added = res && res.added;
    const next = new Set(this.globalData.bookmarked || []);
    if (added) {
      next.add(articleId);
    } else {
      next.delete(articleId);
    }
    this.setBookmarks(Array.from(next));
    return added;
  },

  // 更新用户设置并同步存储
  updateUserSettings(newSettings = {}) {
    this.globalData.userSettings = {
      ...this.globalData.userSettings,
      ...newSettings
    };
    wx.setStorageSync('userSettings', this.globalData.userSettings);
  }
});
