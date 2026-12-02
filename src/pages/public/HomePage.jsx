import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../../components/public/HeroSection';
import ArticleCard from '../../components/public/ArticleCard';
import { articleService } from '../../services/articleService';
import { categoryService } from '../../services/categoryService';
import { sampleArticles } from '../../data/sampleArticles';
import { sampleCategories } from '../../data/sampleCategories';

function HomePage() {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [latestArticles, setLatestArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        // Fetch featured from backend
        const featRes = await articleService.getFeaturedArticles();
        if (featRes.success && featRes.data.length > 0) {
          setFeaturedArticles(featRes.data);
        } else {
          setFeaturedArticles(sampleArticles.filter((a) => a.isFeatured));
        }

        // Fetch latest from backend
        const latestRes = await articleService.getArticles({ limit: 6 });
        if (latestRes.success && latestRes.data.length > 0) {
          setLatestArticles(latestRes.data);
        } else {
          setLatestArticles(sampleArticles.slice(0, 6));
        }

        // Fetch categories from backend
        const catRes = await categoryService.getCategories();
        if (catRes.success && catRes.data.length > 0) {
          setCategories(catRes.data);
        } else {
          setCategories(sampleCategories);
        }
      } catch (err) {
        // Fallback to sample data if server isn't reached
        setFeaturedArticles(sampleArticles.filter((a) => a.isFeatured));
        setLatestArticles(sampleArticles.slice(0, 6));
        setCategories(sampleCategories);
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const heroArticle = featuredArticles[0] || latestArticles[0];
  const secondaryFeatured = featuredArticles.slice(1, 3);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="homepage-root">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Articles Section */}
      <section className="section-block" style={{ padding: '64px 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '32px' }}>
            <span className="badge badge-primary" style={{ marginBottom: '8px' }}>Editor's Picks</span>
            <h2>Featured Technical Guides</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-base)' }}>
              Hand-picked architectural deep dives, benchmarks, and engineering blueprints.
            </p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
              Loading featured articles...
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '28px',
              }}
            >
              {heroArticle && (
                <div style={{ gridColumn: '1 / -1' }}>
                  <ArticleCard article={heroArticle} isHeroFeatured={true} />
                </div>
              )}

              {secondaryFeatured.map((article) => (
                <ArticleCard key={article._id || article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Latest Articles Section */}
      <section
        className="section-block"
        style={{
          padding: '72px 0',
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '36px',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <span className="badge badge-primary" style={{ marginBottom: '8px' }}>Recent Publications</span>
              <h2>Latest Technology Articles</h2>
              <p style={{ color: 'var(--color-text-muted)' }}>
                Fresh updates from across our core technology domains.
              </p>
            </div>
            <Link to="/blog" className="btn btn-outline">
              View All Articles →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '28px',
            }}
          >
            {latestArticles.map((article) => (
              <ArticleCard key={article._id || article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Browse by Category Section */}
      <section id="categories" className="section-block" style={{ padding: '72px 0', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px auto' }}>
            <span className="badge badge-primary" style={{ marginBottom: '8px' }}>Taxonomy</span>
            <h2>Explore by Engineering Domain</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Navigate technical topics by discipline to discover specialized tutorials and guides.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '24px',
            }}
          >
            {categories.map((cat) => (
              <Link
                key={cat._id || cat.id}
                to={`/category/${cat.slug}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '24px',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  transition: 'all var(--transition-normal)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{cat.icon || '💻'}</div>
                <h4 style={{ color: 'var(--color-text-primary)', marginBottom: '8px', fontSize: 'var(--text-lg)' }}>
                  {cat.name}
                </h4>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)', flex: 1, marginBottom: '16px' }}>
                  {cat.description}
                </p>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-semibold)', color: 'var(--color-primary)' }}>
                  {cat.articleCount || 0} Articles →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Newsletter Section */}
      <section
        id="newsletter"
        style={{
          padding: '80px 0',
          backgroundColor: 'var(--color-footer-bg)',
          color: '#ffffff',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '640px' }}>
          <span
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--font-semibold)',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              marginBottom: '16px',
              letterSpacing: '0.05em',
            }}
          >
            STAY AHEAD IN TECH
          </span>
          <h2 style={{ color: '#ffffff', fontSize: 'var(--text-3xl)', marginBottom: '16px' }}>
            Subscribe to TechPulse Weekly
          </h2>
          <p style={{ color: 'var(--color-footer-text)', fontSize: 'var(--text-base)', marginBottom: '32px' }}>
            Receive curated software design patterns, system architecture case studies, and engineering updates directly in your inbox. No spam.
          </p>

          {newsletterSubscribed ? (
            <div
              style={{
                backgroundColor: 'rgba(22, 163, 74, 0.15)',
                border: '1px solid var(--color-success)',
                color: '#4ade80',
                padding: '16px',
                borderRadius: 'var(--radius-md)',
                fontWeight: 'var(--font-medium)',
              }}
            >
              ✓ Thank you for subscribing! We have sent a confirmation email.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              style={{
                display: 'flex',
                gap: '12px',
                maxWidth: '480px',
                margin: '0 auto',
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              <input
                type="email"
                placeholder="Enter your engineering email..."
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                style={{
                  flex: '1 1 240px',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid #334155',
                  backgroundColor: '#1e293b',
                  color: '#ffffff',
                  fontSize: 'var(--text-sm)',
                  outline: 'none',
                }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
