import { apiRequest } from './api';

export const articleService = {
  // Public: Get published articles with pagination, category filter & search
  async getArticles({ page = 1, limit = 6, category = 'all', search = '' } = {}) {
    let query = `?page=${page}&limit=${limit}`;
    if (category && category !== 'all') {
      query += `&category=${encodeURIComponent(category)}`;
    }
    if (search && search.trim()) {
      query += `&search=${encodeURIComponent(search.trim())}`;
    }
    return await apiRequest(`/articles${query}`);
  },

  // Public: Get single article by slug
  async getArticleBySlug(slug) {
    return await apiRequest(`/articles/${encodeURIComponent(slug)}`);
  },

  // Public: Get featured articles
  async getFeaturedArticles() {
    return await apiRequest('/articles/featured');
  },

  // Public: Get related articles by slug
  async getRelatedArticles(slug) {
    return await apiRequest(`/articles/${encodeURIComponent(slug)}/related`);
  },

  // Public: Get previous & next articles
  async getArticleNavigation(slug) {
    return await apiRequest(`/articles/${encodeURIComponent(slug)}/navigation`);
  },

  // Admin: Get all articles (including drafts & scheduled)
  async getAdminArticles({ page = 1, limit = 10, status = 'all', search = '' } = {}) {
    let query = `?page=${page}&limit=${limit}`;
    if (status && status !== 'all') {
      query += `&status=${encodeURIComponent(status)}`;
    }
    if (search && search.trim()) {
      query += `&search=${encodeURIComponent(search.trim())}`;
    }
    return await apiRequest(`/articles/admin/all${query}`);
  },

  // Admin: Get single article by ID
  async getArticleById(id) {
    return await apiRequest(`/articles/admin/${id}`);
  },

  // Admin: Create article
  async createArticle(articleData) {
    return await apiRequest('/articles/admin', {
      method: 'POST',
      body: JSON.stringify(articleData),
    });
  },

  // Admin: Update article
  async updateArticle(id, articleData) {
    return await apiRequest(`/articles/admin/${id}`, {
      method: 'PUT',
      body: JSON.stringify(articleData),
    });
  },

  // Admin: Delete article
  async deleteArticle(id) {
    return await apiRequest(`/articles/admin/${id}`, {
      method: 'DELETE',
    });
  },

  // Admin: Get dashboard metrics
  async getDashboardStats() {
    return await apiRequest('/articles/admin/stats');
  },
};
