const app = getApp();
const api = require('../../utils/api');
const fallbackArticles = require('../../data/articles.js').concat(require('../../data/custom-articles.js'));

// Build rich-text nodes supporting bold/highlight ranges.
function buildNodesFromBlock(block) {
  const text = block.value || block.text || '';
  const baseStyle = "font-size:30rpx;line-height:1.8;color:var(--text-secondary);";
  const defaultHL = "#fef3c7";
  const marks = [];

  (block.bold || []).forEach(b => {
    if (isValidRange(b, text.length)) marks.push({ ...b, type: 'bold' });
  });
  (block.highlight || []).forEach(h => {
    if (isValidRange(h, text.length)) marks.push({ ...h, type: 'highlight', color: h.color || defaultHL });
  });
  marks.sort((a, b) => a.start - b.start || b.end - a.end); // longer first when same start

  const nodes = [];
  let pos = 0;
  while (pos < text.length) {
    const nextBoundary = getNextBoundary(pos, marks, text.length);
    const slice = text.slice(pos, nextBoundary);
    const style = computeStyle(pos, marks, baseStyle);
    nodes.push({
      name: "span",
      attrs: { style },
      children: [{ type: "text", text: slice }]
    });
    pos = nextBoundary;
  }
  return nodes;
}

function isValidRange(r, len) {
  return r && Number.isInteger(r.start) && Number.isInteger(r.end) && r.start >= 0 && r.end > r.start && r.end <= len;
}

function getNextBoundary(pos, marks, len) {
  let boundary = len;
  marks.forEach(m => {
    if (m.start > pos && m.start < boundary) boundary = m.start;
    if (m.end > pos && m.end < boundary) boundary = m.end;
  });
  return boundary;
}

function computeStyle(pos, marks, base) {
  let style = base;
  let bold = false;
  let highlight = null;
  marks.forEach(m => {
    if (pos >= m.start && pos < m.end) {
      if (m.type === 'bold') bold = true;
      if (m.type === 'highlight') highlight = m.color;
    }
  });
  if (bold) style += "font-weight:700;color:var(--text-primary);";
  if (highlight) style += `background:${highlight};padding:4rpx 8rpx;border-radius:8rpx;color:var(--text-primary);`;
  return style;
}

function enrichArticle(article) {
  if (!article) return null;
  const content = (article.content || []).map((block) => {
    if (block.type === 'text') {
      return { ...block, nodes: buildNodesFromBlock(block) };
    }
    return block;
  });
  return { ...article, content };
}

Page({
  data: {
    article: null,
    bookmarked: [],
    darkMode: false,
    loading: false
  },

  async onLoad(options) {
    const id = options.id;
    this.setData({
      bookmarked: app.globalData.bookmarked || [],
      darkMode: app.globalData.darkMode || false
    });
    await this.loadArticle(id);
    this.updateTheme();
  },

  onShow() {
    this.setData({
      bookmarked: app.globalData.bookmarked || [],
      darkMode: app.globalData.darkMode || false
    });
    this.updateTheme();
  },

  async loadArticle(id) {
    if (!id) return;
    this.setData({ loading: true });
    try {
      const data = await api.fetchArticleDetail(id);
      const article = enrichArticle(normalizeArticle(data));
      this.setData({ article });
    } catch (err) {
      const fallback = fallbackArticles.find(a => a.id === id);
      if (fallback) {
        this.setData({ article: enrichArticle(normalizeArticle(fallback)) });
      } else {
        wx.showToast({
          title: err.message || '文章加载失败',
          icon: 'none'
        });
      }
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
  },

  goBack() {
    wx.navigateBack();
  },

  async toggleBookmark() {
    if (!this.data.article) return;
    try {
      const isAdding = await app.toggleBookmark(this.data.article.id);
      this.setData({ bookmarked: app.globalData.bookmarked });
      wx.showToast({
        title: isAdding ? '已添加到收藏' : '已移除收藏',
        icon: 'none'
      });
    } catch (err) {
      wx.showToast({
        title: err.message || '操作失败',
        icon: 'none'
      });
    }
  }
});

function normalizeArticle(raw) {
  if (!raw) return null;
  let content = raw.content || [];
  if (typeof content === 'string') {
    try {
      content = JSON.parse(content);
    } catch (e) {
      content = [];
    }
  }
  if (!Array.isArray(content)) {
    content = [];
  }

  const normalized = {
    ...raw,
    date: raw.date || (raw.createdAt ? String(raw.createdAt).slice(0, 10) : ''),
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    readTime: raw.readTime || raw.read_time || 0,
    content: content.map(item => {
      if (item.type === 'image' && item.value && !item.src) {
        return { ...item, src: item.value };
      }
      return item;
    })
  };
  return normalized;
}
