import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import { categoryService } from '../../services/categoryService';

function ArticleFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditMode);
  const [errorMessage, setErrorMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featuredImage: '',
    category: '',
    status: 'draft',
    isFeatured: false,
    seo: {
      metaTitle: '',
      metaDescription: '',
    },
  });

  // Load categories and existing article if editing
  useEffect(() => {
    const initData = async () => {
      try {
        const catRes = await categoryService.getCategories();
        if (catRes.success) {
          setCategories(catRes.data);
          setFormData((prev) => ({
            ...prev,
            category: prev.category || (catRes.data.length > 0 ? catRes.data[0]._id : ''),
          }));
        }

        if (isEditMode) {
          const artRes = await articleService.getArticleById(id);
          if (artRes.success && artRes.data) {
            const art = artRes.data;
            setFormData({
              title: art.title || '',
              slug: art.slug || '',
              excerpt: art.excerpt || '',
              content: art.content || '',
              featuredImage: art.featuredImage || '',
              category: art.category?._id || art.category || '',
              status: art.status || 'draft',
              isFeatured: Boolean(art.isFeatured),
              seo: {
                metaTitle: art.seo?.metaTitle || '',
                metaDescription: art.seo?.metaDescription || '',
              },
            });
          }
        }
      } catch (err) {
        setErrorMessage(`Error loading form data: ${err.message}`);
      } finally {
        setFetchLoading(false);
      }
    };

    initData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('seo.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        seo: { ...prev.seo, [field]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.title || !formData.content || !formData.excerpt || !formData.featuredImage) {
      setErrorMessage('Please fill in all mandatory fields (Title, Excerpt, Content, Image).');
      return;
    }

    setLoading(true);
    try {
      if (isEditMode) {
        await articleService.updateArticle(id, formData);
      } else {
        await articleService.createArticle(formData);
      }
      navigate('/admin/articles');
    } catch (err) {
      setErrorMessage(err.message || 'Failed to save article.');
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading article details...</div>;
  }

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-3xl)', marginBottom: '4px' }}>
            {isEditMode ? 'Edit Article' : 'Create New Article'}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', margin: 0 }}>
            {isEditMode ? 'Update article content, metadata, or status' : 'Draft or publish a new technical article'}
          </p>
        </div>
        <Link to="/admin/articles" className="btn btn-outline" style={{ fontSize: 'var(--text-xs)' }}>
          ← Back to Articles
        </Link>
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div
          style={{
            backgroundColor: 'var(--color-error-bg)',
            color: 'var(--color-error)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '24px',
            fontSize: 'var(--text-sm)',
            border: '1px solid #fecaca',
          }}
        >
          ⚠️ {errorMessage}
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="admin-table-card" style={{ padding: '32px' }}>
        {/* Title */}
        <div className="form-group">
          <label className="form-label" htmlFor="title">
            Article Title *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Architecting Scalable Micro-Frontends with React"
            className="form-control"
          />
        </div>

        {/* Slug */}
        <div className="form-group">
          <label className="form-label" htmlFor="slug">
            URL Slug (Leave blank to auto-generate from title)
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            value={formData.slug}
            onChange={handleChange}
            placeholder="e.g. architecting-scalable-micro-frontends-react"
            className="form-control"
          />
        </div>

        {/* Category & Status Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="category">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="form-control"
              required
            >
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="status">
              Publication Status *
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-control"
            >
              <option value="draft">🟡 Draft (Unpublished)</option>
              <option value="published">🟢 Published (Live publicly)</option>
              <option value="scheduled">🔵 Scheduled (Future release)</option>
            </select>
          </div>
        </div>

        {/* Featured Image URL */}
        <div className="form-group">
          <label className="form-label" htmlFor="featuredImage">
            Featured Image URL *
          </label>
          <input
            id="featuredImage"
            name="featuredImage"
            type="url"
            required
            value={formData.featuredImage}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/..."
            className="form-control"
          />
          {formData.featuredImage && (
            <div style={{ marginTop: '12px', width: '200px', height: '112px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
              <img
                src={formData.featuredImage}
                alt="Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}
        </div>

        {/* Excerpt */}
        <div className="form-group">
          <label className="form-label" htmlFor="excerpt">
            Short Description / Excerpt * (Max 350 chars)
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            required
            rows="3"
            maxLength="350"
            value={formData.excerpt}
            onChange={handleChange}
            placeholder="Brief 2-to-3 line summary displayed on article cards..."
            className="form-control"
          />
        </div>

        {/* Article Body Content */}
        <div className="form-group">
          <label className="form-label" htmlFor="content">
            Full Article Content (HTML / Rich Text) *
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows="12"
            value={formData.content}
            onChange={handleChange}
            placeholder="<h2>1. Introduction</h2><p>Write your detailed article body content here...</p>"
            className="form-control"
            style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem' }}
          />
        </div>

        {/* Featured Checkbox */}
        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            id="isFeatured"
            name="isFeatured"
            type="checkbox"
            checked={formData.isFeatured}
            onChange={handleChange}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <label htmlFor="isFeatured" style={{ fontSize: 'var(--text-sm)', cursor: 'pointer', fontWeight: 'var(--font-medium)' }}>
            Mark as Featured Article (Highlight on Homepage Marquee)
          </label>
        </div>

        {/* SEO Collapsible Section */}
        <fieldset
          style={{
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
            marginBottom: '32px',
          }}
        >
          <legend style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', textTransform: 'uppercase', padding: '0 8px', color: 'var(--color-primary)' }}>
            🔍 SEO Metadata (Optional)
          </legend>

          <div className="form-group">
            <label className="form-label" htmlFor="metaTitle">
              Custom Meta Title
            </label>
            <input
              id="metaTitle"
              name="seo.metaTitle"
              type="text"
              maxLength="70"
              value={formData.seo.metaTitle}
              onChange={handleChange}
              placeholder="Defaults to article title"
              className="form-control"
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="metaDescription">
              Meta Description
            </label>
            <textarea
              id="metaDescription"
              name="seo.metaDescription"
              rows="2"
              maxLength="160"
              value={formData.seo.metaDescription}
              onChange={handleChange}
              placeholder="Defaults to excerpt (max 160 chars)"
              className="form-control"
            />
          </div>
        </fieldset>

        {/* Submit Actions */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <Link to="/admin/articles" className="btn btn-outline">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '12px 28px' }}>
            {loading ? 'Saving to Database...' : isEditMode ? 'Update Article' : 'Save Article'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ArticleFormPage;
