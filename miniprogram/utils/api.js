const config = require('../config');

const BASE_URL = (config.apiBase || '').replace(/\/$/, '');

function request({ url, method = 'GET', data = {} }) {
  return new Promise((resolve, reject) => {
    if (!BASE_URL) {
      reject(new Error('API base url is not configured'));
      return;
    }
    wx.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'content-type': 'application/json'
      },
      success(res) {
        const body = res.data || {};
        if (res.statusCode >= 200 && res.statusCode < 300 && body.code === 0) {
          resolve(body.data);
        } else {
          reject(new Error(body.msg || `请求失败 (${res.statusCode})`));
        }
      },
      fail(err) {
        reject(err);
      }
    });
  });
}

function fetchCategories() {
  return request({ url: '/categories' });
}

function fetchArticles(params = {}) {
  return request({ url: '/articles', data: params });
}

function fetchArticleDetail(id) {
  return request({ url: `/articles/${id}` });
}

function fetchBookmarks(userId) {
  return request({ url: '/bookmarks', data: { userId } });
}

function toggleBookmark(articleId, userId) {
  return request({
    url: `/bookmarks/${articleId}/toggle`,
    method: 'POST',
    data: { userId }
  });
}

function fetchSponsors() {
  return request({ url: '/sponsors' });
}

module.exports = {
  fetchCategories,
  fetchArticles,
  fetchArticleDetail,
  fetchBookmarks,
  toggleBookmark,
  fetchSponsors
};
