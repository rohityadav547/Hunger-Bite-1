import React, { useEffect, useState, useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

export default function Home() {
  const [dishes, setDishes] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [dishesRes, reviewsRes] = await Promise.all([
          fetch('/api/dishes'),
          fetch('/api/reviews')
        ]);
        const dishesData = await dishesRes.json();
        const reviewsData = await reviewsRes.json();
        setDishes(dishesData);
        setReviews(reviewsData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <section className="hero">
        <h1>Hunger Bite</h1>
        <p>
          Discover delicious pizza, pasta, boba tea, burgers, rolls, waffles, and bold beverages.
          Add your favorites to the cart, checkout securely, and enjoy fast delivery from Hunger Bite.
        </p>
      </section>

      <section>
        <h2 className="section-title">Featured Dishes</h2>
        {loading ? (
          <p>Loading menu...</p>
        ) : (
          <div className="cards-grid">
            {dishes.map((dish) => (
              <article key={dish._id} className="card">
                <img src={dish.image} alt={dish.name} />
                <div className="card-body">
                  <span className="tag">{dish.category}</span>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <p><strong>${dish.price.toFixed(2)}</strong></p>
                  <button className="button" onClick={() => addItem(dish)}>
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section style={{ marginTop: '36px' }}>
        <h2 className="section-title">Customer Reviews</h2>
        <div className="review-list">
          {reviews.map((review, index) => (
            <div key={index} className="review-card">
              <h4>{review.author}</h4>
              <p>{'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
