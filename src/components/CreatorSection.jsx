import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CreatorSection.css';

const creators = [
    {
        id: 1,
        name: '@beauty_by_j',
        avatar: 'https://i.pravatar.cc/150?img=1',
        category: 'Beauty',
        followers: '2.4M',
        products: '150+ Items'
    },
    {
        id: 2,
        name: '@tech_icon',
        avatar: 'https://i.pravatar.cc/150?img=13',
        category: 'Tech',
        followers: '1.8M',
        products: '85+ Items'
    },
    {
        id: 3,
        name: '@beauty_lou_ah',
        avatar: 'https://i.pravatar.cc/150?img=5',
        category: 'Skincare',
        followers: '3.2M',
        products: '200+ Items'
    },
    {
        id: 4,
        name: '@street_style',
        avatar: 'https://i.pravatar.cc/150?img=8',
        category: 'Fashion',
        followers: '900K',
        products: '120+ Items'
    },
    {
        id: 5,
        name: '@life_with_leo',
        avatar: 'https://i.pravatar.cc/150?img=12',
        category: 'Lifestyle',
        followers: '1.5M',
        products: '95+ Items'
    },
    {
        id: 6,
        name: '@pro_gamer',
        avatar: 'https://i.pravatar.cc/150?img=14',
        category: 'Gaming',
        followers: '2.1M',
        products: '60+ Items'
    }
];

export default function CreatorSection() {
    return (
        <section className="creator-section">
            <div className="container">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Top Creators You Can Shop From</h2>
                        <p className="section-subtitle">
                            Explore products from the most loved creators of The Influencer Kart community
                        </p>
                    </div>
                    <Link to="/discover" className="view-all-link">
                        View All Creators
                        <ChevronRight size={20} />
                    </Link>
                </div>

                <div className="creator-grid">
                    {creators.map((creator, index) => (
                        <div
                            key={creator.id}
                            className={`creator-card animate-slideUp stagger-${index + 1}`}
                        >
                            <div className="creator-avatar-wrapper">
                                <img
                                    src={creator.avatar}
                                    alt={creator.name}
                                    className="creator-avatar"
                                />
                                <div className="creator-badge">{creator.category}</div>
                            </div>
                            <h3 className="creator-name">{creator.name}</h3>
                            <div className="creator-stats">
                                <span className="stat">{creator.followers} Followers</span>
                                <span className="stat-divider">•</span>
                                <span className="stat">{creator.products}</span>
                            </div>
                            <Link to={`/creator/${creator.name}`} className="btn btn-small btn-outline">Visit Shop</Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
