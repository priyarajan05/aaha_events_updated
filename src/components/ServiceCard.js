import React from 'react';

export default function ServiceCard({ title, description, icon, image }) {
  return (
    <article className="service-card" style={{ backgroundImage: `url(${image})` }}>
      <div className="service-card__overlay" />
      <div className="service-card__content">
        <span className="service-card__icon">{icon}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}
