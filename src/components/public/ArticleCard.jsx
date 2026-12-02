import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';
import '../../styles/articleCard.css';

function ArticleCard({ article, isHeroFeatured = false }) {
  if (!article) return null;

  const {
    title,
    slug,
    excerpt,
    featuredImage,
    category,
    author,
    publishedAt,
    readTime,
  } = article;

  return (
    <article className={`article-card ${isHeroFeatured ? 'article-card-featured' : ''}`}>
      {/* Thumbnail Container */}
      <Link to={`/blog/${slug}`} className="card-image-link" tabIndex="-1">
        <div className="card-image-wrap">
          <img
            src={featuredImage}
            alt={title}
            className="card-image"
            loading="lazy"
          />
        </div>
      </Link>

      {/* Card Content Area */}
      <div className="card-body">
        {/* Category Pill Tag */}
        {category && (
          <Link
            to={`/category/${category.slug}`}
            className="badge badge-primary card-category"
          >
            {category.name}
          </Link>
        )}

        {/* Title */}
        <h3 className="card-title">
          <Link to={`/blog/${slug}`}>{title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="card-excerpt">{excerpt}</p>

        {/* Metadata Footer */}
        <div className="card-footer">
          <div className="card-author">
            {author?.avatar && (
              <img
                src={author.avatar}
                alt={author.name}
                className="author-avatar"
              />
            )}
            <span className="author-name">{author?.name || 'Editorial Team'}</span>
          </div>

          <div className="card-meta">
            <span className="card-date">{formatDate(publishedAt)}</span>
            <span className="meta-dot">•</span>
            <span className="card-read-time">{readTime || 5} min read</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
