import { Search, Filter, ShoppingCart, Star } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import './Shopping.css';

const allProducts = [
    // Fashion
    {
        id: 1,
        name: 'Neon Solid Oversized Hoodie',
        price: '$89.00',
        rating: 4.7,
        reviews: 128,
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80',
        category: 'Fashion',
        badge: 'EXCLUSIVE',
        badgeColor: 'purple',
        creator: '@street_style'
    },
    {
        id: 2,
        name: 'Air Plus Valsaint Sneakers',
        price: '$199.00',
        rating: 4.6,
        reviews: 85,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
        category: 'Fashion',
        badge: 'HOT DEAL',
        badgeColor: 'red',
        creator: '@street_style'
    },
    {
        id: 9,
        name: 'Vintage Denim Jacket',
        price: '$120.00',
        rating: 4.5,
        reviews: 42,
        image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80',
        category: 'Fashion',
        creator: '@street_style'
    },

    // Beauty & Skincare
    {
        id: 3,
        name: 'Luminous Glow Serum v2',
        price: '$45.00',
        rating: 4.9,
        reviews: 340,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
        category: 'Beauty',
        badge: 'BEST SELLER',
        badgeColor: 'green',
        creator: '@beauty_by_j'
    },
    {
        id: 10,
        name: 'Hydrating Face Mist',
        price: '$28.00',
        rating: 4.4,
        reviews: 95,
        image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&q=80',
        category: 'Beauty',
        creator: '@beauty_lou_ah'
    },

    // Tech & Gaming
    {
        id: 4,
        name: 'Shadow RGB Keyboard',
        price: '$159.00',
        rating: 4.8,
        reviews: 210,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80',
        category: 'Tech',
        badge: 'NEW ARRIVAL',
        badgeColor: 'blue',
        creator: '@pro_gamer'
    },
    {
        id: 6,
        name: 'Wireless Elite Earbuds Pro',
        price: '$129.00',
        rating: 4.7,
        reviews: 156,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80',
        category: 'Tech',
        badge: 'EXCLUSIVE',
        badgeColor: 'purple',
        creator: '@tech_icon'
    },
    {
        id: 8,
        name: 'Smart Fitness Watch',
        price: '$249.00',
        rating: 4.8,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
        category: 'Tech',
        badge: 'NEW ARRIVAL',
        badgeColor: 'blue',
        creator: '@fit_sarah'
    },

    // Accessories & Lifestyle
    {
        id: 5,
        name: 'Urban Explorer Backpack',
        price: '$79.00',
        rating: 4.5,
        reviews: 67,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
        category: 'Lifestyle',
        badge: 'TRENDING',
        badgeColor: 'orange',
        creator: '@life_with_leo'
    },
    {
        id: 7,
        name: 'Premium Leather Wallet',
        price: '$59.00',
        rating: 4.6,
        reviews: 45,
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
        category: 'Lifestyle',
        badge: 'HOT DEAL',
        badgeColor: 'red',
        creator: '@life_with_leo'
    },
    {
        id: 11,
        name: 'Ceramic Coffee Set',
        price: '$65.00',
        rating: 4.8,
        reviews: 32,
        image: 'https://images.unsplash.com/photo-1579930722761-71bd4fa55243?w=400&q=80',
        category: 'Home',
        creator: '@home_deco'
    },
    {
        id: 12,
        name: 'Minimalist Desk Lamp',
        price: '$85.00',
        rating: 4.7,
        reviews: 54,
        image: 'https://images.unsplash.com/photo-1507473888900-52e1ad145986?w=400&q=80',
        category: 'Home',
        creator: '@home_deco'
    }
];

export default function Shopping() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';

    // Filter products based on search query
    const filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.creator.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSearchChange = (e) => {
        const query = e.target.value;
        if (query) {
            setSearchParams({ search: query });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div className="shopping-page animate-fadeIn">
            {/* Page Header */}
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Shop Products</h1>
                    <p className="page-subtitle">
                        {searchQuery
                            ? `Showing results for "${searchQuery}"`
                            : "Curated collections from the world's best creators."}
                    </p>

                    {/* Filters Bar */}
                    <div className="filters-bar">
                        <div className="search-wrapper">
                            <Search size={20} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                            />
                        </div>

                        <div className="filter-actions">
                            <button className="btn btn-secondary filter-btn">
                                <Filter size={18} />
                                All Categories
                            </button>
                            <button className="btn btn-secondary filter-btn">
                                Sort By: Recent
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className="container">
                {filteredProducts.length > 0 ? (
                    <div className="products-grid-full">
                        {filteredProducts.map((product, index) => (
                            <div
                                key={product.id}
                                className={`product-card-large animate-slideUp stagger-${(index % 6) + 1}`}
                            >
                                <Link to={`/product/${product.id}`} className="product-image-container">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="product-image-large"
                                    />

                                    {product.badge && (
                                        <span className={`product-badge badge-${product.badgeColor}`}>
                                            {product.badge}
                                        </span>
                                    )}

                                    <div className="product-overlay">
                                        <button className="btn btn-primary add-to-cart-btn">
                                            <ShoppingCart size={18} />
                                            Add to Cart
                                        </button>
                                    </div>
                                </Link>

                                <div className="product-details">
                                    <div className="product-meta">
                                        <span className="product-category">{product.category}</span>
                                        <span className="product-creator">
                                            by <Link to={`/creator/${product.creator}`} className="creator-link-shop">{product.creator}</Link>
                                        </span>
                                    </div>

                                    <h3 className="product-title">
                                        <Link to={`/product/${product.id}`} className="title-link-shop">
                                            {product.name}
                                        </Link>
                                    </h3>

                                    <div className="product-price-row">
                                        <span className="price">{product.price}</span>
                                        <div className="rating">
                                            <Star size={16} fill="currentColor" />
                                            <span>{product.rating}</span>
                                            <span className="reviews">({product.reviews})</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results" style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-secondary)' }}>
                        <h2>No products found matching "{searchQuery}"</h2>
                        <p>Try checking your spelling or using different keywords.</p>
                        <button
                            className="btn btn-secondary"
                            style={{ marginTop: '1rem' }}
                            onClick={() => setSearchParams({})}
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
