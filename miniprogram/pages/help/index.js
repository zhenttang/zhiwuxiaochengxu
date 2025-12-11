const app = getApp();

Page({
  data: {
    faqs: [
      { q: '如何判断植物是否需要浇水？', a: '最简单的方法是"指测法"。将手指插入土壤约2-3厘米，如果感觉干燥则需要浇水；如果湿润则暂缓。' },
      { q: '为什么我的植物叶子变黄了？', a: '叶片变黄通常有三个原因：浇水过多导致烂根、长期缺光、或底部老叶自然代谢。' },
      { q: '如何开启深色模式？', a: '进入"我的"页面，点击"深色模式"开关即可切换，也可跟随系统。' }
    ],
    openIndex: 0,
    feedback: '',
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

  toggleFaq(e) {
    const idx = e.currentTarget.dataset.index;
    this.setData({
      openIndex: this.data.openIndex === idx ? -1 : idx
    });
  },

  onFeedbackInput(e) {
    this.setData({ feedback: e.detail.value });
  },

  submitFeedback() {
    wx.showToast({
      title: '反馈已提交',
      icon: 'none'
    });
    this.setData({ feedback: '' });
  }
});

