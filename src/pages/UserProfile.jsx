import { useState } from 'react';
import { User, Package, MapPin, Settings, LogOut, ChevronRight, Edit2, Save, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserProfile.css';

export default function UserProfile() {
    const { user, logout, updateProfile } = useAuth();
    const [activeTab, setActiveTab] = useState('orders');
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Edit Form State
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        bio: user?.bio || 'No bio yet.',
        location: user?.location || 'Unknown Location'
    });

    // Mock Orders & Addresses (Still mocked for now as they are complex entities)
    const orders = [
        {
            id: '#ORD-7782',
            date: 'Oct 24, 2025',
            status: 'Delivered',
            total: '$134.00',
            items: ['Neon Solid Oversized Hoodie by @street_style', 'Luminous Glow Serum v2 by @beauty_by_j']
        },
        {
            id: '#ORD-7541',
            date: 'Sept 12, 2025',
            status: 'Delivered',
            total: '$79.00',
            items: ['Urban Explorer Backpack by @life_with_leo']
        }
    ];

    const addresses = [
        { id: 1, type: 'Home', text: '123 Creator Blvd, Los Angeles, CA 90210' },
        { id: 2, type: 'Work', text: '456 Tech Park, San Francisco, CA 94016' }
    ];

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateProfile(formData);
            setIsEditing(false);
        } catch (error) {
            alert('Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) return null; // Should be handled by ProtectedRoute

    return (
        <div className="user-profile-page animate-fadeIn">
            <div className="container">
                <h1 className="page-title">My Account</h1>

                <div className="profile-layout">
                    {/* Sidebar Navigation */}
                    <aside className="profile-sidebar">
                        <div className="user-mini-card">
                            <img src={user.avatar} alt={user.name} className="mini-avatar" />
                            <div className="mini-info">
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                            </div>
                        </div>

                        <nav className="profile-nav">
                            <button
                                className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                                onClick={() => setActiveTab('orders')}
                            >
                                <Package size={20} /> Orders
                            </button>
                            <button
                                className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
                                onClick={() => setActiveTab('addresses')}
                            >
                                <MapPin size={20} /> Addresses
                            </button>
                            <button
                                className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                                onClick={() => setActiveTab('settings')}
                            >
                                <Settings size={20} /> Settings
                            </button>
                            <div className="nav-divider"></div>
                            <button className="nav-item logout" onClick={logout}>
                                <LogOut size={20} /> Log Out
                            </button>
                        </nav>
                    </aside>

                    {/* Main Content Area */}
                    <main className="profile-content">

                        {/* ORDERS SECTION */}
                        {activeTab === 'orders' && (
                            <section className="profile-section">
                                <h2 className="section-header">Order History</h2>
                                <div className="orders-list">
                                    {orders.map((order) => (
                                        <div key={order.id} className="order-card">
                                            <div className="order-header">
                                                <div>
                                                    <span className="order-id">{order.id}</span>
                                                    <span className="order-date">{order.date}</span>
                                                </div>
                                                <span className={`order-status status-${order.status.toLowerCase()}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="order-items">
                                                {order.items.map((item, idx) => (
                                                    <div key={idx} className="order-item-line">• {item}</div>
                                                ))}
                                            </div>
                                            <div className="order-footer">
                                                <span className="order-total">Total: {order.total}</span>
                                                <Link to="#" className="btn-link">View Details <ChevronRight size={16} /></Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* ADDRESSES SECTION */}
                        {activeTab === 'addresses' && (
                            <section className="profile-section">
                                <h2 className="section-header">Saved Addresses</h2>
                                <div className="addresses-grid">
                                    {addresses.map((addr) => (
                                        <div key={addr.id} className="address-card">
                                            <div className="address-type">{addr.type}</div>
                                            <p className="address-text">{addr.text}</p>
                                            <div className="address-actions">
                                                <button className="btn-link">Edit</button>
                                                <button className="btn-link text-danger">Delete</button>
                                            </div>
                                        </div>
                                    ))}
                                    <button className="add-address-btn">
                                        <div className="plus-icon">+</div>
                                        <span>Add New Address</span>
                                    </button>
                                </div>
                            </section>
                        )}

                        {/* SETTINGS / PROFILE EDIT SECTION */}
                        {activeTab === 'settings' && (
                            <section className="profile-section">
                                <div className="section-header-row">
                                    <h2 className="section-header" style={{ margin: 0 }}>Profile Settings</h2>
                                    {!isEditing ? (
                                        <button className="btn btn-secondary btn-sm" onClick={() => setIsEditing(true)}>
                                            <Edit2 size={16} /> Edit Profile
                                        </button>
                                    ) : (
                                        <div className="edit-actions">
                                            <button className="btn btn-ghost btn-sm" onClick={() => setIsEditing(false)}>
                                                <X size={16} /> Cancel
                                            </button>
                                            <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={isSaving}>
                                                <Save size={16} /> {isSaving ? 'Saving...' : 'Save Changes'}
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className={`settings-form ${isEditing ? 'editing' : 'viewing'}`}>
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            disabled={!isEditing}
                                            className="profile-input"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            disabled={!isEditing}
                                            className="profile-input"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Bio</label>
                                        <textarea
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            disabled={!isEditing}
                                            className="profile-input"
                                            rows="3"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Location</label>
                                        <input
                                            type="text"
                                            value={formData.location}
                                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                            disabled={!isEditing}
                                            className="profile-input"
                                        />
                                    </div>
                                </div>
                            </section>
                        )}

                    </main>
                </div>
            </div>
        </div>
    );
}
