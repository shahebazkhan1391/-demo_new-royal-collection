import Link from 'next/link';
import './HeroBanner.css';

export default function HeroBanner() {
    return (
        <section className="hero-banner">
            <div className="hero-image-overlay"></div>
            <div className="hero-content container">
                <h1>New Royal Collection</h1>
                <p>Premium Men's Fashion in Aurangabad</p>
                <div className="hero-actions">
                    <Link href="/shop" className="btn btn-primary hero-btn">
                        Shop Collection
                    </Link>
                    <Link href="/contact" className="btn btn-secondary hero-btn-secondary">
                        Visit Store
                    </Link>
                </div>
            </div>
        </section>
    );
}
