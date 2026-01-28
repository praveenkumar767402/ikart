import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Truck, ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './ProductDetails.css';

// Centralized mock data (ideally this would be in a data store)
const allProducts = [
    {
        id: 1,
        name: 'Neon Solid Oversized Hoodie',
        price: '$89.00',
        originalPrice: '$120.00',
        rating: 4.7,
        reviews: 128,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
        category: 'Fashion',
        creator: '@street_style',
        description: 'Elevate your street style with this premium oversized hoodie. Made from heavy-weight cotton blend for maximum comfort and durability. Features a kangaroo pocket, ribbed cuffs, and a bold neon colorway that stands out.',
        features: ['100% Cotton Blend', 'Oversized Fit', 'Machine Washable', 'Heavy-weight Fabric'],
        images: [
            'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80'
        ]
    },
    {
        id: 2,
        name: 'Air Plus Valsaint Sneakers',
        price: '$199.00',
        rating: 4.6,
        reviews: 85,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
        category: 'Fashion',
        creator: '@street_style',
        description: 'Designed for the urban runner. The Air Plus Valsaint features breathable mesh upper, responsive cushioning, and a durable rubber outsole. Perfect for daily wear or your next run.',
        features: ['Breathable Mesh', 'Responsive Cushioning', 'Durable Outsole', 'Lightweight Design'],
        images: [
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
            'https://images.unsplash.com/photo-1560769629-975e13f0c470?w=800&q=80',
            'https://images.unsplash.com/photo-1627633276633-8743162799c9?w=800&q=80'
        ]
    },
    // ... adding more simple mocks for fallback
];

// Fallback for demo if id not found in detailed list, allows seeing the layout with generic data
const getProduct = (id) => {
    const found = allProducts.find(p => p.id == id || p.name === id);
    if (found) return found;

    // Generic fallback generator
    return {
        id: id,
        name: 'Premium Creator Product',
        price: '$99.00',
        rating: 4.8,
        reviews: 42,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
        category: 'Lifestyle',
        creator: '@influencer_star',
        description: 'This is a premium product curated by your favorite creator. High quality, exclusive, and limited edition.',
        features: ['Premium Quality', 'Exclusive Design', 'Limited Edition', 'Creator Verified'],
        images: [
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
            'https://images.unsplash.com/photo-1572635196237-14b3f281e960?w=800&q=80'
        ]
    };
};

export default function ProductDetails() {
    const { id } = useParams();
    const { addToCart, addToWishlist } = useStore();
    const product = getProduct(id);

    // Suggested products logic (just random/filtered in real app)
    const suggestedProducts = [
        { id: 3, name: 'Luminous Glow Serum v2', price: '$45.00', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', creator: '@beauty_by_j' },
        { id: 4, name: 'Shadow RGB Keyboard', price: '$159.00', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80', creator: '@pro_gamer' },
        { id: 5, name: 'Urban Explorer Backpack', price: '$79.00', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80', creator: '@life_with_leo' },
        { id: 6, name: 'Wireless Elite Earbuds', price: '$129.00', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80', creator: '@tech_icon' },
    ];

    return (
        <div className="product-details-page animate-fadeIn">
            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb">
                    <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span className="current">{product.name}</span>
                </div>

                {/* Main Product Layout */}
                <div className="product-grid">
                    {/* Left: Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image-wrapper">
                            <img src={product.image} alt={product.name} className="main-image" />
                        </div>
                        <div className="thumbnail-list">
                            {product.images?.map((img, i) => (
                                <button key={i} className={`thumbnail-btn ${i === 0 ? 'active' : ''}`}>
                                    <img src={img} alt={`View ${i}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="product-info-column">
                        <div className="product-header">
                            <span className="product-category-badge">{product.category}</span>
                            <h1 className="product-title-large">{product.name}</h1>
                            <div className="product-meta-row">
                                <Link to={`/creator/${product.creator}`} className="creator-link-large">
                                    by {product.creator}
                                </Link>
                                <span className="divider">•</span>
                                <div className="rating-badge">
                                    <Star size={16} fill="currentColor" />
                                    <span>{product.rating}</span>
                                    <span className="review-count">({product.reviews} reviews)</span>
                                </div>
                            </div>
                        </div>

                        <div className="product-price-section">
                            <span className="current-price">{product.price}</span>
                            {product.originalPrice && (
                                <span className="original-price">{product.originalPrice}</span>
                            )}
                        </div>

                        <p className="product-description">{product.description}</p>

                        <div className="product-features">
                            {product.features?.map((feature, i) => (
                                <div key={i} className="feature-item">
                                    <ShieldCheck size={16} />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="product-actions">
                            <button
                                className="btn btn-primary btn-large btn-add-cart"
                                onClick={() => addToCart(product)}
                            >
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>
                            <button
                                className="btn btn-secondary btn-icon-only"
                                onClick={() => addToWishlist(product)}
                            >
                                <Heart size={20} />
                            </button>
                        </div>

                        <div className="product-delivery-info">
                            <div className="delivery-item">
                                <Truck size={20} />
                                <div>
                                    <span className="d-title">Free Shipping</span>
                                    <span className="d-desc">On orders over $100</span>
                                </div>
                            </div>
                            <div className="delivery-item">
                                <RefreshCw size={20} />
                                <div>
                                    <span className="d-title">Free Returns</span>
                                    <span className="d-desc">Within 30 days</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Suggested Products */}
                <div className="suggested-products-section">
                    <div className="section-header">
                        <h2 className="section-title">You Might Also Like</h2>
                        <Link to="/shop" className="view-all-link">
                            View All <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="suggested-grid">
                        {suggestedProducts.map((p) => (
                            <Link to={`/product/${p.id}`} key={p.id} className="suggested-card">
                                <div className="s-image-wrapper">
                                    <img src={p.image} alt={p.name} />
                                </div>
                                <div className="s-info">
                                    <h4 className="s-title">{p.name}</h4>
                                    <span className="s-creator">by {p.creator}</span>
                                    <span className="s-price">{p.price}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
