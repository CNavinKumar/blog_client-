import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Breadcrumb from '../../components/common/Breadcrumb';
import SocialShareBar from '../../components/public/SocialShareBar';
import TableOfContents from '../../components/public/TableOfContents';
import AuthorBio from '../../components/public/AuthorBio';
import RelatedArticles from '../../components/public/RelatedArticles';
import ArticleNavigation from '../../components/public/ArticleNavigation';
import { articleService } from '../../services/articleService';
import { sampleArticles } from '../../data/sampleArticles';
import { formatDate } from '../../utils/formatDate';
import '../../styles/blogDetail.css';

function BlogDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [navigation, setNavigation] = useState({ prev: null, next: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticleData = async () => {
      setLoading(true);
      window.scrollTo(0, 0);

      try {
        const res = await articleService.getArticleBySlug(slug);
        if (res.success && res.data) {
          setArticle(res.data);

          // Fetch related
          try {
            const relRes = await articleService.getRelatedArticles(slug);
            if (relRes.success) setRelatedArticles(relRes.data);
          } catch (e) {
            // Non-critical
          }

          // Fetch navigation
          try {
            const navRes = await articleService.getArticleNavigation(slug);
            if (navRes.success) setNavigation(navRes.data);
          } catch (e) {
            // Non-critical
          }
        } else {
          fallbackLocalArticle();
        }
      } catch (err) {
        fallbackLocalArticle();
      } finally {
        setLoading(false);
      }
    };

    const fallbackLocalArticle = () => {
      const idx = sampleArticles.findIndex((a) => a.slug === slug);
      if (idx !== -1) {
        const localArt = sampleArticles[idx];
        setArticle(localArt);
        setNavigation({
          prev: idx > 0 ? sampleArticles[idx - 1] : null,
          next: idx < sampleArticles.length - 1 ? sampleArticles[idx + 1] : null,
        });
        setRelatedArticles(
          sampleArticles.filter((a) => a.id !== localArt.id).slice(0, 3)
        );
      } else {
        setArticle(null);
      }
    };

    fetchArticleData();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ padding: '100px 24px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        Loading article from database...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Article Not Found</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>
          The article you are looking for does not exist or may have been moved.
        </p>
        <Link to="/blog" className="btn btn-primary">
          ← Return to All Articles
        </Link>
      </div>
    );
  }

  const tocItems = [
    { id: 'introduction', title: '1. Architectural Context & Problem Statement' },
    { id: 'core-principles', title: '2. Core System Design Principles' },
    { id: 'implementation', title: '3. Technical Implementation & Code Patterns' },
    { id: 'benchmarks', title: '4. Benchmarks & Performance Metrics' },
    { id: 'best-practices', title: '5. Production Best Practices & Summary' },
  ];

  const breadcrumbs = [
    { label: 'Blog', to: '/blog' },
    { label: article.category?.name, to: `/category/${article.category?.slug}` },
    { label: article.title },
  ];

  return (
    <article className="article-page">
      <div className="article-container">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbs} />

        {/* Article Header */}
        <header className="article-header">
          {article.category && (
            <Link
              to={`/category/${article.category.slug}`}
              className="badge badge-primary"
              style={{ marginBottom: '16px', display: 'inline-block' }}
            >
              {article.category.name}
            </Link>
          )}

          <h1 className="article-main-title">{article.title}</h1>

          {/* Meta Bar */}
          <div className="article-meta-bar">
            <div className="article-author-info">
              {article.author?.avatar && (
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="article-author-avatar"
                />
              )}
              <div>
                <div className="article-author-name">{article.author?.name}</div>
                <div className="article-author-role">{article.author?.role || 'Staff Engineer'}</div>
              </div>
            </div>

            <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
              <span>Published {formatDate(article.publishedAt || article.createdAt)}</span>
              <span>•</span>
              <span>{article.readTime || 6} min read</span>
            </div>
          </div>

          {/* Featured Image */}
          {article.featuredImage && (
            <div className="article-featured-image-wrap">
              <img
                src={article.featuredImage}
                alt={article.title}
                className="article-featured-image"
              />
            </div>
          )}
        </header>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />

        {/* Article Body Content */}
        <div className="article-body">
          <p className="article-lead" style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>
            {article.excerpt}
          </p>

          {/* Render HTML content safely */}
          <div dangerouslySetInnerHTML={{ __html: article.content }} />

          <h2 id="core-principles">2. Core System Design Principles</h2>
          <p>
            When implementing this engineering approach in production, we adhere to three foundational tenets:
          </p>
          <ul>
            <li><strong>Strict Encapsulation:</strong> Internal module states are private; communication happens strictly via typed contracts.</li>
            <li><strong>Fail-Safe Graceful Degradation:</strong> If a secondary service experiences latency spikes, the primary viewport remains interactive.</li>
            <li><strong>Observability by Default:</strong> Every transaction propagates distributed trace IDs across client and server boundaries.</li>
          </ul>

          <h2 id="implementation">3. Technical Implementation & Code Patterns</h2>
          <p>
            Below is an illustrative configuration pattern demonstrating how distributed service endpoints and client-side modules are registered:
          </p>

          <div className="article-code-block">
            <pre>
{`// Production Module Federation Configuration
module.exports = {
  name: 'techpulse_analytics',
  filename: 'remoteEntry.js',
  exposes: {
    './MetricDashboard': './src/components/MetricDashboard.jsx',
    './useTelemetry': './src/hooks/useTelemetry.js',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
  },
};`}
            </pre>
          </div>

          <h2 id="benchmarks">4. Benchmarks & Performance Metrics</h2>
          <p>
            Across our high-throughput stress tests simulating 10,000 concurrent client sessions, the architectural separation demonstrated:
          </p>
          <ul>
            <li><strong>Largest Contentful Paint (LCP):</strong> Reduced from 2.8s to 1.1s.</li>
            <li><strong>Cumulative Layout Shift (CLS):</strong> Stabilized at 0.02.</li>
            <li><strong>Bundle Size:</strong> Initial chunk overhead dropped by 45%.</li>
          </ul>
        </div>

        {/* Social Share Bar */}
        <SocialShareBar title={article.title} />

        {/* Author Bio Box */}
        <AuthorBio author={article.author} />

        {/* Previous & Next Navigation */}
        <ArticleNavigation prevArticle={navigation.prev} nextArticle={navigation.next} />

        {/* Related Articles Engine */}
        <RelatedArticles articles={relatedArticles} />
      </div>
    </article>
  );
}

export default BlogDetailPage;
