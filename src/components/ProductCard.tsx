import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/data/products';
import WhatsAppButton from './WhatsAppButton';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="product-card">
            <Link href={`/product/${product.id}`} className="product-image-link">
                <div className="image-zoom-container product-image-wrapper">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="product-image"
                    />
                </div>
            </Link>
            <div className="product-details">
                <div className="product-meta">
                    <span className="product-category">{product.category}</span>
                    <span className="product-price">₹{product.price}</span>
                </div>
                <h3 className="product-title">
                    <Link href={`/product/${product.id}`}>{product.name}</Link>
                </h3>
                <div className="product-sizes">
                    <span>Sizes: </span>
                    {product.sizes.join(', ')}
                </div>
                <div className="product-actions">
                    <Link href={`/product/${product.id}`} className="btn btn-secondary card-btn">
                        View
                    </Link>
                    <WhatsAppButton
                        productName={product.name}
                        className="card-btn-whatsapp"
                        text="Order"
                    />
                </div>
            </div>
        </div>
    );
}
