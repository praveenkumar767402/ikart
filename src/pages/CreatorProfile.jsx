import { useParams, Link } from 'react-router-dom';
import { MapPin, Link as LinkIcon, ShoppingBag, Users, Star, ShoppingCart } from 'lucide-react';
import './CreatorProfile.css';

// Mock data (in a real app this would come from an API based on the ID)
const creatorsData = {
    'beauty_by_j': {
        name: 'Beauty By J',
        handle: '@beauty_by_j',
        avatar: 'https://i.pravatar.cc/150?img=1',
        banner: 'https://images.unsplash.com/photo-1522335789203-abd65232a21d?w=1600&q=80',
        bio: 'Professional Makeup Artist 💄 | Skincare Enthusiast ✨ | Sharing my holy grail products that actually work.',
        location: 'Los Angeles, CA',
        website: 'beautybyj.com',
        stats: {
            followers: '2.4M',
            products: 156,
            likes: '8.5M'
        },
        products: [
            { id: 3, name: 'Luminous Glow Serum v2', price: '$45.00', rating: 4.9, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', badge: 'BEST SELLER', badgeColor: 'green' },
            { id: 10, name: 'Hydrating Face Mist', price: '$28.00', rating: 4.4, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&q=80' },
            { id: 13, name: 'Velvet Matte Lipstick', price: '$22.00', rating: 4.8, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&q=80', badge: 'NEW', badgeColor: 'purple' },
            { id: 14, name: 'Rose Gold Brush Set', price: '$55.00', rating: 4.7, image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=400&q=80' }
        ]
    },
    'street_style': {
        name: 'Street Style Icon',
        handle: '@street_style',
        avatar: 'https://i.pravatar.cc/150?img=8',
        banner: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80',
        bio: 'Urban fashion curator 👟 | Streetwear addict | helping you find the freshest fits.',
        location: 'New York, NY',
        website: 'streetstyle.co',
        stats: {
            followers: '900K',
            products: 124,
            likes: '3.2M'
        },
        products: [
            { id: 1, name: 'Neon Solid Hoodie', price: '$89.00', rating: 4.7, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80', badge: 'EXCLUSIVE', badgeColor: 'purple' },
            { id: 2, name: 'Air Plus Sneakers', price: '$199.00', rating: 4.6, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80', badge: 'HOT', badgeColor: 'red' },
            { id: 9, name: 'Vintage Denim Jacket', price: '$120.00', rating: 4.5, image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80' },
            { id: 15, name: 'Cargo Joggers', price: '$65.00', rating: 4.3, image: 'https://images.unsplash.com/photo-1552160753-117159d7419d?w=400&q=80' }
        ]
    },
    'default': {
        name: 'Tech Reviewer',
        handle: '@tech_icon', // Default fallback
        avatar: 'https://i.pravatar.cc/150?img=13',
        banner: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80',
        bio: 'Tech enthusiast & reviewer 📱 | Unboxing the future one gadget at a time.',
        location: 'San Francisco, CA',
        website: 'techicon.nav',
        stats: {
            followers: '1.8M',
            products: 89,
            likes: '5.6M'
        },
        products: [
            { id: 4, name: 'Shadow RGB Keyboard', price: '$159.00', rating: 4.8, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80', badge: 'TOP RATED', badgeColor: 'blue' },
            { id: 6, name: 'Wireless Earbuds Pro', price: '$129.00', rating: 4.7, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80' },
            { id: 8, name: 'Smart Fitness Watch', price: '$249.00', rating: 4.8, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
            { id: 16, name: '4K Webcam', price: '$99.00', rating: 4.5, image: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?w=400&q=80' }
        ]
    },
    'beauty_lou_ah': {
        name: 'Lou Ah Beauty',
        handle: '@beauty_lou_ah',
        avatar: 'https://i.pravatar.cc/150?img=5',
        banner: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=1600&q=80',
        bio: 'Clean beauty advocate. Glow from within. ✨',
        location: 'Miami, FL',
        website: 'louahbeauty.com',
        stats: { followers: '3.2M', products: 204, likes: '12M' },
        products: [
            { id: 3, name: 'Luminous Glow Serum v2', price: '$45.00', rating: 4.9, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', badge: 'BEST SELLER', badgeColor: 'green' },
            { id: 10, name: 'Hydrating Face Mist', price: '$28.00', rating: 4.4, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400&q=80' }
        ]
    },
    'life_with_leo': {
        name: 'Life With Leo',
        handle: '@life_with_leo',
        avatar: 'https://i.pravatar.cc/150?img=12',
        banner: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1600&q=80',
        bio: 'Daily vlogs, home decor, and lifestyle tips. 🏡',
        location: 'Austin, TX',
        website: 'withleo.com',
        stats: { followers: '1.5M', products: 98, likes: '4.1M' },
        products: [
            { id: 1, name: 'Neon Solid Hoodie', price: '$89.00', rating: 4.7, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80' },
            { id: 16, name: '4K Webcam', price: '$99.00', rating: 4.5, image: 'https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?w=400&q=80' }
        ]
    }
};



export default function CreatorProfile() {
    const { id } = useParams();

    // Clean up the ID
    const lookupId = id?.replace('@', '') || 'default';

    // Smart Fallback Generation
    const getCreator = (key) => {
        console.log('Looking up creator:', key);
        if (creatorsData[key]) return creatorsData[key];

        console.log('Creator not found, generating fallback for:', key);
        // Generate generic profile for unknown creators
        const genericName = key.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        // Safer access to fallback products
        const fallbackProducts = creatorsData['street_style']?.products || creatorsData['default']?.products || [];

        return {
            name: genericName,
            handle: `@${key}`,
            avatar: `https://i.pravatar.cc/150?u=${key}`,
            banner: 'https://images.unsplash.com/photo-1557683311-eac922347aa1?w=1600&q=80',
            bio: `Welcome to my official shop! Curating the best products for you.`,
            location: 'Global',
            website: `${key}.com`,
            stats: { followers: '10K+', products: '10+', likes: '50K+' },
            products: fallbackProducts // Fallback products
        };
    };

    const creator = getCreator(lookupId);

    return (
        <div className="creator-profile animate-fadeIn">
            {/* Banner */}
            <div className="profile-banner-container">
                <img src={creator.banner} alt="Banner" className="profile-banner" />
                <div className="banner-overlay"></div>
            </div>

            <div className="container">
                {/* Profile Header Card */}
                <div className="profile-header-card">
                    <div className="profile-avatar-wrapper">
                        <img src={creator.avatar} alt={creator.name} className="profile-avatar" />
                    </div>

                    <div className="profile-info">
                        <div className="profile-main">
                            <h1 className="profile-name">{creator.name}</h1>
                            <span className="profile-handle">{creator.handle}</span>
                        </div>

                        <p className="profile-bio">{creator.bio}</p>

                        <div className="profile-meta">
                            <span className="meta-item">
                                <MapPin size={16} /> {creator.location}
                            </span>
                            <span className="meta-item">
                                <LinkIcon size={16} /> {creator.website}
                            </span>
                        </div>

                        <div className="profile-stats">
                            <div className="p-stat">
                                <span className="p-stat-value">{creator.stats.followers}</span>
                                <span className="p-stat-label">Followers</span>
                            </div>
                            <div className="p-stat">
                                <span className="p-stat-value">{creator.stats.products}</span>
                                <span className="p-stat-label">Products</span>
                            </div>
                            <div className="p-stat">
                                <span className="p-stat-value">{creator.stats.likes}</span>
                                <span className="p-stat-label">Likes</span>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button className="btn btn-primary">Follow</button>
                            <button className="btn btn-secondary">Share Profile</button>
                        </div>
                    </div>
                </div>

                {/* Creator's Products */}
                <div className="creator-products-section">
                    <h2 className="section-title">Curated Collection</h2>
                    <div className="products-grid-full">
                        {creator.products.map((product, index) => (
                            <div key={product.id} className={`product-card-large animate-slideUp stagger-${index + 1}`}>
                                <Link to={`/product/${product.id}`} className="product-image-container">
                                    <img src={product.image} alt={product.name} className="product-image-large" />
                                    {product.badge && (
                                        <span className={`product-badge badge-${product.badgeColor}`}>
                                            {product.badge}
                                        </span>
                                    )}
                                    <div className="product-overlay">
                                        <button className="btn btn-primary add-to-cart-btn">
                                            <ShoppingCart size={18} /> Add to Cart
                                        </button>
                                    </div>
                                </Link>
                                <div className="product-details">
                                    <h3 className="product-title">
                                        <Link to={`/product/${product.id}`} className="title-link-profile">
                                            {product.name}
                                        </Link>
                                    </h3>
                                    <div className="product-price-row">
                                        <span className="price">{product.price}</span>
                                        <div className="rating">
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
        </div>
    );
}
