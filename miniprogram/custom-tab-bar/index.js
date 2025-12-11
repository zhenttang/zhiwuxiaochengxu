// custom-tab-bar/index.js
Component({
  data: {
    selected: 0,
    list: [
      {
        pagePath: "pages/index/index",
        text: "知识库",
        iconPath: "/assets/icons/book-open.svg"
      },
      {
        pagePath: "pages/bookmarks/index",
        text: "收藏",
        iconPath: "/assets/icons/bookmark.svg"
      },
      {
        pagePath: "pages/settings/index",
        text: "我的",
        iconPath: "/assets/icons/user.svg"
      }
    ]
  },

  attached() {
    // 获取当前页面栈
    const pages = getCurrentPages();
    const currentPage = pages[pages.length - 1];
    const route = currentPage?.route || '';
    let selected = 0;
    if (route.includes('bookmarks')) selected = 1;
    else if (route.includes('settings')) selected = 2;
    this.setData({ selected });
  },

  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index;
      const target = this.data.list[index]?.pagePath || this.data.list[0].pagePath;
      this.setData({ selected: index });
      wx.switchTab({ url: `/${target}` });
    }
  },
  
  pageLifetimes: {
    show() {
      // 页面显示时同步选中状态
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const route = currentPage?.route || '';
      let selected = 0;
      if (route.includes('bookmarks')) selected = 1;
      else if (route.includes('settings')) selected = 2;
      this.setData({ selected });
    }
  }
});
