import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  const [imgSrc, setImgSrc] = useState(category.image);

  return (
    <Link 
      to={`/shop?category=${category.slug}`} 
      className="category-card-wrapper d-block text-decoration-none zoom-in"
    >
      <div className="category-card shadow-sm rounded-lg overflow-hidden position-relative" style={{ height: '200px', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Background Image */}
        <img 
          src={imgSrc} 
          alt={category.name} 
          className="category-image w-100 h-100 object-fit-cover"
          onError={() => setImgSrc('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop')}
          loading="lazy"
        />
        
        {/* Gradient Overlay */}
        <div className="category-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-4" style={{ background: 'linear-gradient(to top, rgba(5,7,15,0.9), transparent)' }}>
          <h4 className="category-title text-white fw-bold mb-1">{category.name}</h4>
          <span className="category-cta text-warning fw-semibold d-flex align-items-center gap-1">
            Explore Collection &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
