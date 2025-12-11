const app = getApp();

Page({
  data: {
    darkMode: false,
    services: [
      { icon: '📱', title: '小程序开发', desc: '微信/抖音/支付宝' },
      { icon: '🖥', title: 'Web 应用', desc: 'React/Vue/Next.js' },
      { icon: '✏️', title: 'UI/UX 设计', desc: 'Figma/原型设计' },
      { icon: '🗄', title: '后端开发', desc: 'Node/Python/Go' }
    ],
    techStack: ['React Native', 'UniApp', 'Taro', 'Node.js', 'TypeScript', 'TailwindCSS', 'Flutter', 'Spring Boot'],
    cases: [
      { title: 'E-Shop 商城小程序', tag: '已上线', desc: '包含完整购物车、支付、订单管理功能的电商解决方案。', stack: 'UniApp · Vue 3' },
      { title: 'Smart Fit 健身助手', tag: '20w+ 用户', desc: '集成数据图表分析、动作库视频播放的运动健康应用。', stack: 'React Native · D3.js' }
    ]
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

  copyContact() {
    wx.setClipboardData({
      data: '微信：plantdev',
      success: () => {
        wx.showToast({ title: '已复制微信号', icon: 'none' });
      }
    });
  }
});

