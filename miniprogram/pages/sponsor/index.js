const app = getApp();

Page({
  data: {
    darkMode: false,
    amounts: ['¥ 5', '¥ 10', '¥ 50'],
    selectedAmount: '¥ 10'
  },

  onLoad() {
    this.setData({ darkMode: app.globalData.darkMode || false });
    this.updateTheme();
  },

  onShow() {
    this.setData({ darkMode: app.globalData.darkMode || false });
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

  selectAmount(e) {
    const amount = e.currentTarget.dataset.amount;
    this.setData({ selectedAmount: amount });
  },

  payNow() {
    wx.showToast({
      title: '调起支付接口...',
      icon: 'none'
    });
  },

  goHistory() {
    wx.navigateTo({ url: '/pages/sponsor-history/index' });
  }
});

