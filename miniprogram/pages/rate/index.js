const app = getApp();

Page({
  data: {
    rating: 0,
    feedback: '',
    darkMode: false,
    stars: [1, 2, 3, 4, 5]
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

  setRating(e) {
    const value = Number(e.currentTarget.dataset.value);
    this.setData({ rating: value });
  },

  onFeedbackInput(e) {
    this.setData({ feedback: e.detail.value });
  },

  submitRate() {
    if (this.data.rating <= 0) {
      wx.showToast({ title: '请先选择星级', icon: 'none' });
      return;
    }
    wx.showToast({ title: '感谢您的评价！', icon: 'none' });
    setTimeout(() => {
      wx.navigateBack();
    }, 1200);
  }
});
