import React from 'react';

// Hero background — luxury event ballroom with golden ambient lighting
const heroBg = 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80';

const services = [
  {
    title: 'Design & Styling',
    description: 'Elevated décor, memorable atmospheres, and refined visual storytelling for every celebration.',
    icon: '🎨',
  },
  {
    title: 'Full-Service Planning',
    description: 'End-to-end coordination, vendor management, and flawless execution from concept to close.',
    icon: '📋',
  },
  {
    title: 'Luxury Production',
    description: 'Premium lighting, stage design, AV direction, and immersive guest experiences.',
    icon: '✨',
  },
];

const categories = [
  {
    title: 'Weddings',
    description: 'Timeless ceremonies and lavish receptions with bespoke craftsmanship.',
    // Romantic outdoor wedding ceremony with florals and white draping
    image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Corporate Events',
    description: 'Executive launches, brand forums, and guest experiences with polished precision.',
    // Corporate conference with large LED screen and audience
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Cultural Evenings',
    description: 'Rich performances, community storytelling, and elevated festival spaces.',
    // Vibrant cultural dance performance with colorful stage lighting
    image: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Celebrations',
    description: 'Intimate occasions and milestone soirées crafted with elegance and joy.',
    // Elegant birthday party setup with candles and balloon arch
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Stage Productions',
    description: 'Dynamic performances, concerts, and premiere experiences with dramatic flair.',
    // Live concert with dramatic beam lighting and packed crowd
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Décor & Production',
    description: 'Luxury furniture, floral artistry, lighting, and flawless finishing details.',
    // Luxury table setting with tall floral centerpieces and candlelight
    image: 'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=1000&q=80',
  },
];

const heroStats = [
  { value: '450+', label: 'Events executed' },
  { value: '98%', label: 'Client satisfaction' },
  { value: '120', label: 'Trusted vendors' },
];

const aboutHighlights = [
  { title: 'A curated process', description: 'Personalized journeys that start with your vision and follow through with exacting care.' },
  { title: 'Crafted environments', description: 'Rich textures, elegant palettes, and premium staging that feel intentionally layered.' },
  { title: 'Reliable leadership', description: 'One dedicated team overseeing every detail, timeline, and guest experience.' },
];

const achievements = [
  { value: '460+', label: 'Events crafted' },
  { value: '115', label: 'Luxury venues secured' },
  { value: '9.8/10', label: 'Average client rating' },
  { value: '12', label: 'Industry awards' },
];

const galleryImages = [
  // Grand ballroom wedding reception with chandelier and round tables
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80', alt: 'Grand ballroom wedding reception' },
  // Concert stage with dramatic colored beam lights
  { src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1200&q=80', alt: 'Concert stage dramatic lighting' },
  // Luxury outdoor wedding arch with white florals and greenery
  { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80', alt: 'Luxury outdoor wedding floral arch' },
  // Modern corporate event networking lounge with ambient lighting
  { src: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80', alt: 'Corporate networking event lounge' },
  // Elegant gala dinner with long tables and candelabras
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80', alt: 'Elegant gala dinner long tables' },
  // Premium party rooftop with fairy lights and city skyline
  { src: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80', alt: 'Premium rooftop party with city view' },
];

const testimonials = [
  { quote: 'Aaha Events elevated our launch with seamless service and beautifully composed details.', name: 'Priya Sharma' },
  { quote: 'Their team delivered an unforgettable wedding day that felt luxurious yet deeply personal.', name: 'Anjali & Rohit' },
  { quote: 'Every guest commented on the refined atmosphere and effortless planning.', name: 'Aditya Mehta' },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section
        id="home"
        className="hero-screen"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(23, 20, 17, 0.76), rgba(23, 20, 17, 0.16)), url(${heroBg})`,
        }}
      >
        <div className="hero-content container">
          <span className="hero-eyebrow">Luxury event management</span>
          <h1 className="hero-title">Refined gatherings, flawlessly delivered.</h1>
          <p className="hero-copy">
            Aaha Events blends premium hospitality, thoughtful design, and meticulous planning to craft unforgettable weddings, corporate celebrations, and cultural showcases.
          </p>

          <div className="hero-actions">
            <a href="/#contact" className="btn btn-primary">Book a consultation</a>
            <a href="/#services" className="btn btn-secondary">Explore services</a>
          </div>

          <div className="hero-statbar">
            {heroStats.map((item) => (
              <div className="hero-stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section section--light">
        <div className="section-header container">
          <span className="section-eyebrow">Our services</span>
          <h2 className="section-title">Premium service showcase</h2>
          <p className="section-description">
            Our suite of services is built for discerning clients who want a warm, polished, and fully supported experience.
          </p>
        </div>

        <div className="feature-grid container">
          {services.map((item) => (
            <article className="feature-card" key={item.title}>
              <span className="feature-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="categories" className="section section--soft">
        <div className="section-header container">
          <span className="section-eyebrow">Event categories</span>
          <h2 className="section-title">Modern image-driven categories</h2>
          <p className="section-description">
            Each category is designed with a premium approach to ambiance, style, and guest experience.
          </p>
        </div>

        <div className="categories-grid container">
          {categories.map((item) => (
            <article
              className="category-card"
              key={item.title}
              style={{ backgroundImage: `url(${item.image})` }}
            >

              <div className="category-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="section section--light">
        <div className="section-header container">
          <span className="section-eyebrow">About us</span>
          <h2 className="section-title">A refined approach to event curation</h2>
          <p className="section-description">
            We create meaningful event journeys with a hospitality-first mindset, careful attention to detail, and premium execution at every touchpoint.
          </p>
        </div>

        <div className="about-grid container">
          <div className="about-copy">
            <p className="section-copy">
              Our team pairs creative direction, operational precision, and luxury styling to deliver memorable experiences that feel elegant, personal, and effortless.
            </p>
          </div>
          <div className="about-highlights">
            {aboutHighlights.map((item) => (
              <div className="about-card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark stats-section">
        <div className="section-header container light">
          <span className="section-eyebrow">Proven performance</span>
          <h2 className="section-title">Statistics and achievements</h2>
          <p className="section-description">
            Aaha Events is built on strong client relationships, repeat referrals, and award-winning delivery.
          </p>
        </div>

        <div className="achievement-grid container">
          {achievements.map((item) => (
            <div className="achievement-card" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="section section--light">
        <div className="section-header container">
          <span className="section-eyebrow">Gallery</span>
          <h2 className="section-title">Luxury imagery from real events</h2>
          <p className="section-description">
            See the polished atmosphere, dimensional lighting, and thoughtful details that define our work.
          </p>
        </div>

        <div className="gallery-grid container">
          {galleryImages.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="section section--soft testimonial-section">
        <div className="section-header container">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="section-title">What our clients say</h2>
          <p className="section-description">
            Honest praise from the clients who trusted us with their most important moments.
          </p>
        </div>

        <div className="testimonial-grid container">
          {testimonials.map((item) => (
            <div className="testimonial-card" key={item.name}>
              <p>{item.quote}</p>
              <strong>{item.name}</strong>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section section--dark contact-panel container">
        <div className="contact-copy">
          <span className="hero-eyebrow">Ready to begin?</span>
          <h2>Let's design your next unforgettable event.</h2>
          <p>
            Connect with our team for a personalized consultation, venue scouting, and premium planning strategy.
          </p>
        </div>
        <div className="contact-actions">
          <a href="/#home" className="btn btn-primary">Book a consultation</a>
          <p className="contact-note">Prefer a tailored proposal? We will respond within one business day.</p>
        </div>
      </section>
    </main>
  );
}
