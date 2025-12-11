const app = getApp();
const api = require('../../utils/api');
// 本地数据作为后备
const localArticles = require('../../data/articles.js');
const localCustomArticles = require('../../data/custom-articles.js');
const localCategories = require('../../data/categories.js');

const TAB_ROUTES = {
  library: '/pages/index/index',
  bookmarks: '/pages/bookmarks/index',
  settings: '/pages/settings/index'
};

const TAB_MAP = { library: 0, bookmarks: 1, settings: 2 };

function resolveTabByRoute(route = '') {
  if (route.includes('bookmarks')) return 'bookmarks';
  if (route.includes('settings')) return 'settings';
  return 'library';
}

function createPage(defaultTab = 'library') {
  return {
    data: {
      darkMode: false,
      activeTab: defaultTab, // library, bookmarks, settings
      selectedCategory: { subCategories: [] },
      articles: [],
      categories: [],
      filteredArticles: [],
      subCategoryArticles: {}, // 存储每个子分类的文章
      searchQuery: '',
      isSearchMode: false,
      showFilters: false,
      filters: {
        difficulty: 'All',
        sunlight: 'All',
        time: 'All'
      },
      bookmarked: [],
      userSettings: {
        notifications: true,
        darkMode: false,
        publicProfile: true,
        showCollections: true,
        allowSearch: true
      },
      loading: {
        categories: false,
        articles: false,
        bookmarks: false
      },
      toast: {
        show: false,
        message: '',
        type: 'success'
      }
    },

    async onLoad(options) {
      const initialTab = resolveTabByRoute(this.route) || options?.tab || defaultTab;
      this.setData({
        bookmarked: app.globalData.bookmarked || [],
        darkMode: app.globalData.darkMode || false,
        userSettings: app.globalData.userSettings || this.data.userSettings,
        activeTab: initialTab
      });

      this.updateTheme();
      await this.bootstrap();
      this.syncTabBar(initialTab);
    },

    async onShow() {
      const currentTab = resolveTabByRoute(this.route) || this.data.activeTab;
      this.setData({
        bookmarked: app.globalData.bookmarked || [],
        darkMode: app.globalData.darkMode || false,
        userSettings: app.globalData.userSettings || this.data.userSettings,
        activeTab: currentTab
      });
      this.updateTheme();

      await this.syncBookmarks();
      if (currentTab === 'bookmarks') {
        await this.loadArticles('bookmarks');
      } else if (currentTab === 'library') {
        await this.loadArticles('library');
      }
      this.syncTabBar(currentTab);
    },

    async bootstrap() {
      await this.loadCategories();
      await this.syncBookmarks();
      await this.loadArticles('library');
    },

    setLoading(key, value) {
      this.setData({
        loading: {
          ...this.data.loading,
          [key]: value
        }
      });
    },

    async loadCategories() {
      this.setLoading('categories', true);
      try {
        const list = await api.fetchCategories();
        const target = (list && list.length ? list : localCategories) || [];
        this.setData({
          categories: target,
          selectedCategory: target[0] || { subCategories: [] }
        });
      } catch (err) {
        this.setData({
          categories: localCategories,
          selectedCategory: localCategories[0] || { subCategories: [] }
        });
        this.showToast(err.message || '分类数据加载失败，已切换到本地数据', 'error');
      } finally {
        this.setLoading('categories', false);
      }
    },

    async syncBookmarks() {
      this.setLoading('bookmarks', true);
      try {
        const list = await app.fetchBookmarks();
        this.setData({ bookmarked: list || [] });
      } catch (err) {
        this.setData({ bookmarked: app.globalData.bookmarked || [] });
      } finally {
        this.setLoading('bookmarks', false);
      }
    },

    buildArticleParams(mode = 'library') {
      const params = {};
      if (mode === 'bookmarks') {
        if (this.data.bookmarked.length > 0) {
          params.ids = this.data.bookmarked.join(',');
        }
        return params;
      }

      const hasCategory = this.data.selectedCategory && this.data.selectedCategory.subCategories;
      if (!this.data.isSearchMode && hasCategory) {
        const subCategoryIds = this.data.selectedCategory.subCategories.map(s => s.id);
        params.categories = subCategoryIds.join(',');
      }

      if (this.data.searchQuery.trim()) {
        params.q = this.data.searchQuery.trim();
      }

      if (this.data.filters.difficulty !== 'All') {
        params.difficulty = this.data.filters.difficulty;
      }
      if (this.data.filters.sunlight !== 'All') {
        params.sunlight = this.data.filters.sunlight;
      }
      if (this.data.filters.time !== 'All') {
        params.time = this.data.filters.time;
      }
      return params;
    },

    async loadArticles(mode = 'library') {
      const targetMode = mode || this.data.activeTab || 'library';
      if (targetMode === 'settings') return;

      const params = this.buildArticleParams(targetMode);
      if (targetMode === 'bookmarks' && !params.ids) {
        this.setData({
          articles: [],
          filteredArticles: [],
          subCategoryArticles: {}
        });
        return;
      }
      await this.fetchArticles(params, targetMode === 'library');
    },

    async fetchArticles(params = {}, useFallback = false) {
      this.setLoading('articles', true);
      try {
        const list = await api.fetchArticles(params);
        this.setData({
          articles: list || []
        });
      } catch (err) {
        if (useFallback) {
          const fallback = localArticles.concat(localCustomArticles);
          this.setData({ articles: fallback });
          this.showToast('已切换到本地知识库', 'error');
        } else {
          this.setData({ articles: [] });
          this.showToast(err.message || '文章加载失败', 'error');
        }
      } finally {
        this.filterArticles();
        this.setLoading('articles', false);
      }
    },

    // 更新主题
    updateTheme() {
      const darkMode = this.data.darkMode;
      wx.setNavigationBarColor({
        frontColor: darkMode ? '#ffffff' : '#000000',
        backgroundColor: darkMode ? '#111827' : '#FDFBF7'
      });
      this.setData({
        darkMode: darkMode
      });
    },

    setDarkMode(value) {
      this.setData({ darkMode: value });
      this.updateTheme();
    },

    syncTabBar(tab) {
      if (typeof this.getTabBar === 'function' && this.getTabBar()) {
        this.getTabBar().setData({
          selected: TAB_MAP[tab] || 0
        });
      }
    },

    // 切换Tab
    async switchTab(e) {
      const tab = e.currentTarget.dataset.tab || e.detail?.tab;
      const targetPath = TAB_ROUTES[tab] || TAB_ROUTES.library;
      const currentRoute = (getCurrentPages().slice(-1)[0] || {}).route || '';
      const currentPath = '/' + currentRoute;
      if (currentPath !== targetPath) {
        wx.switchTab({ url: targetPath });
        return;
      }

      this.setData({
        activeTab: tab
      });
      await this.loadArticles(tab);
      this.syncTabBar(tab);
    },

    // 选择分类
    async selectCategory(e) {
      const categoryId = e.currentTarget.dataset.id;
      const category = (this.data.categories || []).find(cat => cat.id === categoryId);
      this.setData({
        selectedCategory: category,
        isSearchMode: false,
        searchQuery: ''
      });
      await this.loadArticles('library');
    },

    // 搜索输入
    async onSearchInput(e) {
      const query = e.detail.value;
      this.setData({
        searchQuery: query,
        isSearchMode: !!query.trim()
      });
      await this.loadArticles('library');
    },

    // 清除搜索
    async clearSearch() {
      this.setData({
        searchQuery: '',
        isSearchMode: false
      });
      await this.loadArticles('library');
    },

    // 筛选文章
    filterArticles() {
      const hasCategory = this.data.selectedCategory && this.data.selectedCategory.subCategories;
      let result = this.data.articles || [];
      
      // 按分类筛选
      if (!this.data.isSearchMode && hasCategory) {
        const subCategoryIds = this.data.selectedCategory.subCategories.map(s => s.id);
        result = result.filter(a => subCategoryIds.includes(a.categoryId));
      }
      
      // 搜索筛选
      if (this.data.searchQuery.trim()) {
        const q = this.data.searchQuery.toLowerCase();
        result = result.filter(a => {
          const title = (a.title || '').toLowerCase();
          const subtitle = (a.subtitle || '').toLowerCase();
          const tags = Array.isArray(a.tags) ? a.tags : [];
          return title.includes(q) || subtitle.includes(q) || tags.some(t => (t || '').toLowerCase().includes(q));
        });
      }
      
      // 筛选条件
      if (this.data.filters.difficulty !== 'All') {
        result = result.filter(a => a.difficulty === this.data.filters.difficulty);
      }
      if (this.data.filters.sunlight !== 'All') {
        result = result.filter(a => a.sunlight === this.data.filters.sunlight);
      }
      if (this.data.filters.time !== 'All') {
        result = result.filter(a => 
          this.data.filters.time === 'Short' ? a.readTime < 5 : a.readTime >= 5
        );
      }
      
      // 计算每个子分类的文章
      const subCategoryArticles = {};
      if (hasCategory && !this.data.isSearchMode) {
        (this.data.selectedCategory.subCategories || []).forEach(sub => {
          subCategoryArticles[sub.id] = (result || []).filter(a => a.categoryId === sub.id);
        });
      }
      
      this.setData({
        filteredArticles: result,
        subCategoryArticles: subCategoryArticles
      });
    },

    // 打开文章
    openArticle(e) {
      const articleId = e.detail.id || e.currentTarget.dataset.id;
      if (!articleId) return;
      wx.navigateTo({
        url: `/pages/article-detail/index?id=${articleId}`
      });
    },

    // 切换收藏
    async toggleBookmark(e) {
      const articleId = e.detail.id || e.currentTarget.dataset.id;
      if (!articleId) return;
      try {
        const isAdding = await app.toggleBookmark(articleId);
        this.setData({
          bookmarked: app.globalData.bookmarked
        });
        
        if (isAdding) {
          this.showToast('已添加到收藏');
        } else {
          this.showToast('已移除收藏', 'error');
        }

        if (this.data.activeTab === 'bookmarks') {
          await this.loadArticles('bookmarks');
        }
      } catch (err) {
        this.showToast(err.message || '收藏失败', 'error');
      }
    },

    // 显示筛选面板
    showFilterPanel() {
      this.setData({
        showFilters: true
      });
    },

    // 关闭筛选面板
    closeFilterPanel() {
      this.setData({
        showFilters: false
      });
    },

    // 筛选条件改变
    async onFilterChange(e) {
      const filters = e.detail;
      this.setData({
        filters: filters
      });
      await this.loadArticles('library');
    },

    // 设置中心交互
    toggleNotification() {
      const next = !this.data.userSettings.notifications;
      const updated = { ...this.data.userSettings, notifications: next };
      app.updateUserSettings(updated);
      this.setData({ userSettings: updated });
      this.showToast(`消息通知已${next ? '开启' : '关闭'}`);
    },

    toggleDarkModeSetting() {
      app.toggleDarkMode();
      this.setData({
        darkMode: app.globalData.darkMode,
        userSettings: app.globalData.userSettings
      });
      this.updateTheme();
    },

    openSubPage(e) {
      const target = e.currentTarget.dataset.page;
      const pageMap = {
        privacy: '/pages/privacy/index',
        help: '/pages/help/index',
        about: '/pages/about/index'
      };
      if (pageMap[target]) {
        wx.navigateTo({ url: pageMap[target] });
      }
    },

    logout() {
      this.showToast('已安全退出');
      setTimeout(() => {
        wx.switchTab({ url: TAB_ROUTES.library });
      }, 800);
    },

    // 显示Toast
    showToast(message, type = 'success') {
      this.setData({
        toast: {
          show: true,
          message: message,
          type: type
        }
      });
      
      setTimeout(() => {
        this.setData({
          'toast.show': false
        });
      }, 2500);
    }
  };
}

module.exports = createPage;
