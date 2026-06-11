import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard({ user }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    axios.get('/api/protected/bookings', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setBookings(res.data.bookings || []);
      })
      .catch(() => setBookings([]));
  }, []);

  return (
    <main className="dashboard-page">
      <div className="dashboard-shell">
        <section className="dashboard-header">
          <div>
            <span className="hero-eyebrow">Client dashboard</span>
            <h1>Welcome back, {user?.name || user?.email}</h1>
            <p className="dashboard-summary">
              Review your upcoming events, bookings, and profile details in one polished space.
            </p>
          </div>
        </section>

        <div className="dashboard-grid">
          <article className="info-card">
            <h3>Upcoming bookings</h3>
            {bookings.length === 0 ? (
              <p className="section-copy">No upcoming bookings.</p>
            ) : (
              <ul>
                {bookings.map((booking) => (
                  <li key={booking.id}>{booking.title}</li>
                ))}
              </ul>
            )}
          </article>

          <article className="info-card">
            <h3>Profile details</h3>
            <p className="section-copy">Name: {user?.name || 'N/A'}</p>
            <p className="section-copy">Email: {user?.email || 'N/A'}</p>
          </article>
        </div>
      </div>
    </main>
  );
}
