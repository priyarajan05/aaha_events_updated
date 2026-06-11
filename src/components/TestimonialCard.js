import React from 'react';

export default function TestimonialCard({ quote, author, role }) {
  return (
    <article className="testimonial-card">
      <p>{quote}</p>
      <div className="testimonial-meta">
        <strong>{author}</strong>
        {role && <span>{role}</span>}
      </div>
    </article>
  );
}
