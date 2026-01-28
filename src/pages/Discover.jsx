import { Search, Filter, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Discover.css';

// Expanded mock data for creators
const allCreators = [
    {
        id: 1,
        name: '@beauty_by_j',
        avatar: 'https://i.pravatar.cc/150?img=1',
        category: 'Beauty',
        followers: '2.4M',
        products: 156,
        bio: 'Makeup artist and skincare enthusiast sharing my favorite products.',
        trending: true
    },
    {
        id: 2,
        name: '@tech_icon',
        avatar: 'https://i.pravatar.cc/150?img=13',
        category: 'Tech',
        followers: '1.8M',
        products: 89,
        bio: 'Reviewing the latest gadgets and tech accessories.',
        trending: true
    },
    {
        id: 3,
        name: '@beauty_lou_ah',
        avatar: 'https://i.pravatar.cc/150?img=5',
        category: 'Skincare',
        followers: '3.2M',
        products: 204,
        bio: 'Clean beauty advocate. Glow from within.',
        trending: true
    },
    {
        id: 4,
        name: '@street_style',
        avatar: 'https://i.pravatar.cc/150?img=8',
        category: 'Fashion',
        followers: '900K',
        products: 124,
        bio: 'Urban fashion and streetwear curator.',
        trending: false
    },
    {
        id: 5,
        name: '@life_with_leo',
        avatar: 'https://i.pravatar.cc/150?img=12',
        category: 'Lifestyle',
        followers: '1.5M',
        products: 98,
        bio: 'Daily vlogs, home decor, and lifestyle tips.',
        trending: true
    },
    {
        id: 6,
        name: '@pro_gamer',
        avatar: 'https://i.pravatar.cc/150?img=14',
        category: 'Gaming',
        followers: '2.1M',
        products: 67,
        bio: 'Esports player and streamer setup expert.',
        trending: true
    },
    {
        id: 7,
        name: '@fit_sarah',
        avatar: 'https://i.pravatar.cc/150?img=24',
        category: 'Fitness',
        followers: '850K',
        products: 45,
        bio: 'Personal trainer. Health is wealth.',
        trending: false
    },
    {
        id: 8,
        name: '@chef_mike',
        avatar: 'https://i.pravatar.cc/150?img=53',
        category: 'Food',
        followers: '1.2M',
        products: 72,
        bio: 'Simple recipes for busy people. Foodie at heart.',
        trending: false
    },
    {
        id: 9,
        name: '@travel_dreams',
        avatar: 'https://i.pravatar.cc/150?img=43',
        category: 'Travel',
        followers: '3.5M',
        products: 110,
        bio: 'Exploring the world one city at a time.',
        trending: true
    },
    {
        id: 10,
        name: '@art_studio',
        avatar: 'https://i.pravatar.cc/150?img=31',
        category: 'Art',
        followers: '600K',
        products: 88,
        bio: 'Digital artist and illustrator. Creating magic.',
        trending: false
    },
    {
        id: 11,
        name: '@music_vibes',
        avatar: 'https://i.pravatar.cc/150?img=57',
        category: 'Music',
        followers: '1.9M',
        products: 55,
        bio: 'Producer and DJ. Sharing my studio gear.',
        trending: false
    },
    {
        id: 12,
        name: '@home_deco',
        avatar: 'https://i.pravatar.cc/150?img=49',
        category: 'Home',
        followers: '2.8M',
        products: 180,
        bio: 'Minimalist home design and organization.',
        trending: true
    }
];

export default function Discover() {
    return (
        <div className="discover-page animate-fadeIn">
            {/* Page Header */}
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Discover Creators</h1>
                    <p className="page-subtitle">
                        Find and follow your favorite influencers. Shop their exclusive collections.
                    </p>

                    {/* Filters Bar */}
                    <div className="filters-bar">
                        <div className="search-wrapper">
                            <Search size={20} />
                            <input type="text" placeholder="Search creators..." />
                        </div>

                        <div className="filter-actions">
                            <button className="btn btn-secondary filter-btn">
                                <Filter size={18} />
                                All Categories
                            </button>
                            <button className="btn btn-secondary filter-btn">
                                Sort By: Trending
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Creators Grid */}
            <div className="container">
                <div className="creators-grid-full">
                    {allCreators.map((creator, index) => (
                        <div
                            key={creator.id}
                            className={`creator-card-large animate-slideUp stagger-${(index % 6) + 1}`}
                        >
                            <div className="card-banner"></div>
                            <div className="card-content">
                                <div className="avatar-container">
                                    <img src={creator.avatar} alt={creator.name} className="creator-avatar" />
                                    {creator.trending && <span className="trending-badge">Trending</span>}
                                </div>

                                <h3 className="creator-name">{creator.name}</h3>
                                <span className="creator-category">{creator.category}</span>

                                <p className="creator-bio">{creator.bio}</p>

                                <div className="creator-stats-row">
                                    <div className="stat-item">
                                        <span className="stat-value">{creator.followers}</span>
                                        <span className="stat-label">Followers</span>
                                    </div>
                                    <div className="stat-separator"></div>
                                    <div className="stat-item">
                                        <span className="stat-value">{creator.products}</span>
                                        <span className="stat-label">Products</span>
                                    </div>
                                </div>

                                <Link to={`/creator/${creator.name}`} className="btn btn-primary btn-full">
                                    Visit Shop
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
