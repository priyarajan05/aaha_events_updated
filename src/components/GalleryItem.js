import React from 'react';

export default function GalleryItem({ src, alt }) {
  return (
    <div className="gallery-item">
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}
