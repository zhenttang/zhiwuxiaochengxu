// components/article-card/index.js
Component({
  properties: {
    article: {
      type: Object,
      value: {}
    },
    bookmarked: {
      type: Array,
      value: []
    },
    darkMode: {
      type: Boolean,
      value: false
    }
  },

  data: {
    isBookmarked: false
  },

  observers: {
    'bookmarked, article.id': function(bookmarked, articleId) {
      this.setData({
        isBookmarked: bookmarked && bookmarked.indexOf(articleId) > -1
      });
    }
  },

  methods: {
    onCardTap() {
      this.triggerEvent('open', {
        id: this.properties.article.id
      });
    },

    onBookmarkTap(e) {
      e.stopPropagation();
      this.triggerEvent('toggleBookmark', {
        id: this.properties.article.id
      });
    }
  }
});

