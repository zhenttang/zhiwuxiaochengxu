const app = getApp();
const api = require('../../utils/api');
const fallbackSponsors = require('../../data/sponsors.js');

Page({
  data: {
    list: [],
    darkMode: false,
    loading: false
  },

  async onLoad() {
    this.setData({
      darkMode: app.globalData.darkMode || false
    });
    await this.loadSponsors();
    this.updateTheme();
  },

  async onShow() {
    this.setData({
      darkMode: app.globalData.darkMode || false
    });
    await this.loadSponsors();
    this.updateTheme();
  },

  async loadSponsors() {
    this.setData({ loading: true });
    try {
      const list = await api.fetchSponsors();
      this.setData({ list: formatSponsors(list || []) });
    } catch (err) {
      this.setData({ list: formatSponsors(fallbackSponsors) });
      wx.showToast({
        title: err.message || '赞助数据加载失败，已使用本地数据',
        icon: 'none'
      });
    } finally {
      this.setData({ loading: false });
    }
  },

  updateTheme() {
    const darkMode = this.data.darkMode;
    wx.setNavigationBarColor({
      frontColor: darkMode ? '#ffffff' : '#000000',
      backgroundColor: darkMode ? '#111827' : '#FDFBF7'
    });
  },

  setDarkMode(value) {
    this.setData({ darkMode: value });
    this.updateTheme();
  }
});

function formatSponsors(list) {
  return (list || []).map(item => ({
    ...item,
    date: item.date ? String(item.date).slice(0, 10) : ''
  }));
}
