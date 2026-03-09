"use client";

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import './page.css';

export default function Shop() {
    const [filter, setFilter] = useState<'All' | 'Jeans' | 'Shirts' | 'T-Shirts'>('All');

    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="shop-page section">
            <div className="container">
                <div className="section-header shop-header">
                    <h1>Our Collection</h1>
                    <p>Discover premium fashion curated just for you.</p>
                </div>

                <div className="filter-container">
                    {['All', 'Jeans', 'Shirts', 'T-Shirts'].map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat as any)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="shop-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="empty-state">
                        <p>No products found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
