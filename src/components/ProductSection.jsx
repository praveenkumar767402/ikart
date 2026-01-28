import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './ProductSection.css';

const products = [
    {
        id: 1,
        name: 'Neon Solid Oversi Hooded Hoodie',
        price: '$89.00',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80',
        badge: 'EXCLUSIVE',
        badgeColor: 'purple',
        creator: '@street_style'
    },
    {
        id: 2,
        name: 'Air Plus Valsaint Custom Sneakers',
        price: '$199.00',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
        badge: 'HOT DEAL',
        badgeColor: 'red',
        creator: '@street_style'
    },
    {
        id: 3,
        name: 'Luminous Glow Serum v2',
        price: '$45.00',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
        badge: 'BEST SELLER',
        badgeColor: 'green',
        creator: '@beauty_by_j'
    },
    {
        id: 4,
        name: 'Shadow RGB Mechanical Keyboard',
        price: '$159.00',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80',
        badge: 'NEW ARRIVAL',
        badgeColor: 'blue',
        creator: '@pro_gamer'
    },
    {
        id: 5,
        name: 'Urban Explorer Backpack',
        price: '$79.00',
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
        badge: 'TRENDING',
        badgeColor: 'orange',
        creator: '@life_with_leo'
    },
    {
        id: 6,
        name: 'Wireless Elite Earbuds Pro',
        price: '$129.00',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80',
        badge: 'EXCLUSIVE',
        badgeColor: 'purple',
        creator: '@tech_icon'
    },
    {
        id: 7,
        name: 'Premium Leather Wallet',
        price: '$59.00',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
        badge: 'HOT DEAL',
        badgeColor: 'red',
        creator: '@life_with_leo'
    },
    {
        id: 8,
        name: 'Smart Fitness Watch',
        price: '$249.00',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
        badge: 'NEW ARRIVAL',
        badgeColor: 'blue',
        creator: '@fit_sarah'
    }
];

export default function ProductSection() {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = 350;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="product-section">
            <div className="container">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Trending Creator Picks</h2>
                        <p className="section-subtitle">
                            Discover the hottest products recommended by top creators
                        </p>
                    </div>
                    <div className="scroll-controls">
                        <button
                            className="scroll-btn"
                            onClick={() => scroll('left')}
                            aria-label="Scroll left"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            className="scroll-btn"
                            onClick={() => scroll('right')}
                            aria-label="Scroll right"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                <div className="products-container" ref={scrollRef}>
                    <div className="products-scroll">
                        {products.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image-wrapper">
                                    <Link to={`/product/${product.id}`}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="product-image"
                                        />
                                        <span className={`product-badge badge-${product.badgeColor}`}>
                                            {product.badge}
                                        </span>
                                    </Link>
                                </div>
                                <div className="product-info">
                                    <div className="product-creator-wrapper">
                                        <Link to={`/creator/${product.creator}`} className="product-creator-link">
                                            by {product.creator}
                                        </Link>
                                    </div>
                                    <h3 className="product-name">
                                        <Link to={`/product/${product.id}`} className="product-link-overlay">
                                            {product.name}
                                        </Link>
                                    </h3>
                                    <div className="product-footer">
                                        <span className="product-price">{product.price}</span>
                                        <div className="product-rating">
                                            <Star size={16} fill="currentColor" />
                                            <span>{product.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
