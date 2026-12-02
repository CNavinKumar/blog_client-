import React, { useState, useEffect } from 'react';
import ArticleCard from '../../components/public/ArticleCard';
import SearchBar from '../../components/common/SearchBar';
import CategoryFilter from '../../components/public/CategoryFilter';
import Pagination from '../../components/common/Pagination';
import { articleService } from '../../services/articleService';
import { categoryService } from '../../services/categoryService';
import { sampleArticles } from '../../data/sampleArticles';
import { sampleCategories } from '../../data/sampleCategories';

function BlogListingPage() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load Categories on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await categoryService.getCategories();
        if (res.success && res.data.length > 0) {
          setCategories(res.data);
        } else {
          setCategories(sampleCategories);
        }
      } catch (err) {
        setCategories(sampleCategories);
      }
    };
    loadCategories();
  }, []);

  // Fetch Articles on page, category, or search query changes
  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const res = await articleService.getArticles({
          page: currentPage,
          limit: 6,
          category: selectedCategory,
          search: searchQuery,
        });

        if (res.success) {
          setArticles(res.data);
          setTotalCount(res.total);
          setTotalPages(res.totalPages);
        } else {
          fallbackLocalFilter();
        }
      } catch (err) {
        fallbackLocalFilter();
      } finally {
        setLoading(false);
      }
    };

    const fallbackLocalFilter = () => {
      const filtered = sampleArticles.filter((art) => {
        const matchesCategory =
          selectedCategory === 'all' || art.category?.slug === selectedCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          art.title.toLowerCase().includes(q) ||
          art.excerpt.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
      });

      setTotalCount(filtered.length);
      setTotalPages(Math.ceil(filtered.length / 6) || 1);
      const start = (currentPage - 1) * 6;
      setArticles(filtered.slice(start, start + 6));
    };

    fetchArticles();
  }, [currentPage, selectedCategory, searchQuery]);

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleCategorySelect = (categorySlug) => {
    setSelectedCategory(categorySlug);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setCurrentPage(1);
  };

  return (
    <div className="blog-listing-page" style={{ padding: '56px 0 80px 0', backgroundColor: '#ffffff' }}>
      <div className="container">
        {/* Page Banner Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px auto' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            Engineering Publication
          </span>
          <h1 style={{ fontSize: 'var(--text-4xl)', marginBottom: '12px' }}>
            Technology Articles & Guides
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-base)' }}>
            Explore software development tutorials, cloud infrastructure blueprints,
            cybersecurity analysis, and AI research reports.
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            placeholder="Search by keywords (e.g. React, Kubernetes, JWT)..."
          />
        </div>

        {/* Category Pill Filters */}
        <div style={{ marginBottom: '36px' }}>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
          />
        </div>

        {/* Results Counter Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px',
            paddingBottom: '12px',
            borderBottom: '1px solid var(--color-border)',
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-muted)',
          }}
        >
          <span>
            Showing <strong style={{ color: 'var(--color-text-primary)' }}>{articles.length}</strong> of{' '}
            <strong style={{ color: 'var(--color-text-primary)' }}>{totalCount}</strong> articles
            {selectedCategory !== 'all' && ` in "${categories.find((c) => c.slug === selectedCategory)?.name}"`}
            {searchQuery && ` matching "${searchQuery}"`}
          </span>

          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-primary)',
                fontWeight: 'var(--font-semibold)',
                cursor: 'pointer',
                fontSize: 'var(--text-xs)',
              }}
            >
              Reset all filters ✕
            </button>
          )}
        </div>

        {/* Article Cards Grid or Empty State */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '64px', color: 'var(--color-text-muted)' }}>
            Loading articles from database...
          </div>
        ) : articles.length > 0 ? (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '28px',
              }}
            >
              {articles.map((article) => (
                <ArticleCard key={article._id || article.id} article={article} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div
            style={{
              padding: '64px 24px',
              textAlign: 'center',
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              margin: '24px 0',
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ marginBottom: '8px' }}>No matching articles found</h3>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '440px', margin: '0 auto 24px auto' }}>
              We could not find any articles matching your search criteria. Try a different keyword or reset filters.
            </p>
            <button type="button" onClick={handleResetFilters} className="btn btn-primary">
              View All Articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BlogListingPage;
