import HeroBanner from '@/components/HeroBanner';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import './page.css';

export default function Home() {
  const categories = [
    {
      title: 'Jeans',
      image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTV8fGplYW5zfGVufDB8fHx8MTc3MzA2NDM1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/shop?category=Jeans'
    },
    {
      title: 'Shirts',
      image: 'https://plus.unsplash.com/premium_photo-1678218594563-9fe0d16c6838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8c2hpcnR8ZW58MHx8fHwxNzczMDY0NDE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/shop?category=Shirts'
    },
    {
      title: 'T-Shirts',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dHNoaXJ0fGVufDB8fHx8MTc4MDk0NTIw&ixlib=rb-4.1.0&q=80&w=1080',
      href: '/shop?category=T-Shirts'
    }
  ];

  return (
    <>
      <HeroBanner />

      {/* Featured Categories */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Explore our latest arrivals</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, index) => (
              <CategoryCard
                key={index}
                title={cat.title}
                image={cat.image}
                href={cat.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Trending Now</h2>
            <p>Our most popular pieces</p>
          </div>
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section reviews-section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>What Our Customers Say</h2>
          </div>
          <div className="reviews-grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="review-card">
                <div className="review-stars">★★★★★</div>
                <p className="review-text">"The quality of the jeans is simply amazing. Perfect fit and very comfortable. Will definitely shop here again!"</p>
                <div className="review-author">- Happy Customer {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Location */}
      <section className="section location-section">
        <div className="container">
          <div className="section-header">
            <h2>Visit Our Store</h2>
            <p>Paithan Gate, Aurangabad</p>
          </div>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15008.281861962351!2d75.31294879007469!3d19.879109787114757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdba2a1d9b326cf%3A0xe5479ea298ec4ef4!2sPaithan%20Gate%2C%20Aurangabad%2C%20Maharashtra%20431001!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Store Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
