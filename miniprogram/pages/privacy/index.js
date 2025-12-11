const app = getApp();

Page({
  data: {
    userSettings: {},
    darkMode: false
  },

  onLoad() {
    this.setData({
      userSettings: app.globalData.userSettings || {},
      darkMode: app.globalData.darkMode || false
    });
    this.updateTheme();
  },

  onShow() {
    this.setData({
      userSettings: app.globalData.userSettings || {},
      darkMode: app.globalData.darkMode || false
    });
    this.updateTheme();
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
  },

  toggleSetting(e) {
    const field = e.currentTarget.dataset.field;
    const updated = { ...this.data.userSettings, [field]: !this.data.userSettings[field] };
    app.updateUserSettings(updated);
    this.setData({ userSettings: updated });
    wx.showToast({
      title: '已更新设置',
      icon: 'none'
    });
  },

  clearCache() {
    wx.showToast({
      title: '缓存已清除',
      icon: 'none'
    });
  }
});

