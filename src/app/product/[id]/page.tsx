import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import WhatsAppButton from '@/components/WhatsAppButton';
import './page.css';

interface ProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = products.find(p => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="product-page section">
            <div className="container">
                <div className="breadcrumb">
                    <Link href="/">Home</Link>
                    <span className="separator">/</span>
                    <Link href="/shop">Shop</Link>
                    <span className="separator">/</span>
                    <span className="current">{product.name}</span>
                </div>

                <div className="product-layout">
                    <div className="product-gallery">
                        <div className="main-image-wrapper">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="main-image"
                            />
                        </div>
                    </div>

                    <div className="product-info">
                        <span className="product-category-label">{product.category}</span>
                        <h1 className="product-title-large">{product.name}</h1>
                        <p className="product-price-large">₹{product.price}</p>

                        <div className="product-description">
                            <p>{product.description}</p>
                        </div>

                        <div className="product-options">
                            <h3 className="options-title">Available Sizes</h3>
                            <div className="sizes-list">
                                {product.sizes.map(size => (
                                    <span key={size} className="size-badge">{size}</span>
                                ))}
                            </div>
                        </div>

                        <div className="product-actions-large">
                            <WhatsAppButton
                                productName={product.name}
                                className="btn-large-whatsapp"
                                text="Order on WhatsApp"
                            />
                        </div>

                        <div className="product-features">
                            <div className="feature">
                                <span className="feature-icon">✓</span>
                                <span>Premium Quality Material</span>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">✓</span>
                                <span>Easy Return Policy</span>
                            </div>
                            <div className="feature">
                                <span className="feature-icon">✓</span>
                                <span>Fast WhatsApp Ordering</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
