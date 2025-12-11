const app = getApp();

Page({
  data: {
    darkMode: false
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

  navigateToPage(e) {
    const target = e.currentTarget.dataset.page;
    const map = {
      agreement: '/pages/user-agreement/index',
      policy: '/pages/privacy-policy/index',
      rate: '/pages/rate/index',
      portfolio: '/pages/portfolio/index',
      sponsor: '/pages/sponsor/index'
    };
    if (map[target]) {
      wx.navigateTo({ url: map[target] });
    }
  }
});

