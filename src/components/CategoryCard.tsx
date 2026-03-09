import Link from 'next/link';
import Image from 'next/image';
import './CategoryCard.css';

interface CategoryCardProps {
    title: string;
    image: string;
    href: string;
}

export default function CategoryCard({ title, image, href }: CategoryCardProps) {
    return (
        <Link href={href} className="category-card">
            <div className="category-image-wrapper">
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="category-image"
                />
                <div className="category-overlay">
                    <h3 className="category-title">{title}</h3>
                    <span className="category-link-text">Shop Now</span>
                </div>
            </div>
        </Link>
    );
}
