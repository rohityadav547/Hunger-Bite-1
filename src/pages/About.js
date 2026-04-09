import React from 'react';

export default function About() {
  return (
    <div>
      <section className="hero">
        <h1>About Hunger Bite</h1>
        <p>
          Hunger Bite was built for food lovers who want a fast, tasty online ordering experience.
          Our menu includes mouth-watering pizza, comforting pasta, refreshing boba tea, crunchy burgers,
          fresh rolls, warm waffles, and cold beverages.
        </p>
      </section>

      <section>
        <h2 className="section-title">Why choose us?</h2>
        <div className="cards-grid">
          <div className="card">
            <div className="card-body">
              <h3>Quality meals</h3>
              <p>Every dish is prepared with fresh ingredients and bold, comforting flavor.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Easy ordering</h3>
              <p>Browse the menu, add to cart, and pay securely in just a few clicks.</p>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h3>Fast service</h3>
              <p>We take care of your meal from kitchen to delivery with dependable speed.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
