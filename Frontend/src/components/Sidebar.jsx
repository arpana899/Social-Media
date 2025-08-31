// src/components/Sidebar.jsx
import React, { useState, useEffect } from 'react';
import { Home, Search, Heart, User, Plus, Compass, Settings, Bookmark } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import FollowCard from './FollowCard';

const Sidebar = () => {
  const [user, setUser] = useState(null);
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const location = useLocation();

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Load suggested users (mock data for demo)
    setSuggestedUsers([
      {
        id: 4,
        username: 'alice_wonder',
        profilePicture: 'https://ui-avatars.com/api/?name=Alice+Wonder&background=random',
        followers: 152,
        isFollowing: false
      },
      {
        id: 5,
        username: 'bob_builder',
        profilePicture: 'https://ui-avatars.com/api/?name=Bob+Builder&background=random',
        followers: 89,
        isFollowing: false
      },
      {
        id: 6,
        username: 'charlie_brown',
        profilePicture: 'https://ui-avatars.com/api/?name=Charlie+Brown&background=random',
        followers: 234,
        isFollowing: true
      }
    ]);
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const menuItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Search, label: 'Explore', path: '/explore' },
    { icon: Heart, label: 'Notifications', path: '/notifications' },
    { icon: User, label: 'Profile', path: `/profile/${user?.id}` },
    { icon: Bookmark, label: 'Saved', path: '/saved' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white h-screen sticky top-16 p-6 border-r overflow-y-auto">
      {/* Navigation Menu */}
      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Create Post Button */}
      <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 mb-8">
        <Plus className="w-5 h-5" />
        Create Post
      </button>

      {/* User Info */}
      {user && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <img
              src={user.profilePicture || `https://ui-avatars.com/api/?name=${user.username}&background=random`}
              alt={user.username}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h4 className="font-semibold text-gray-800">{user.username}</h4>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
          
          <div className="flex justify-between mt-4 text-center">
            <div>
              <p className="font-semibold text-gray-800">12</p>
              <p className="text-xs text-gray-600">Posts</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">145</p>
              <p className="text-xs text-gray-600">Following</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">89</p>
              <p className="text-xs text-gray-600">Followers</p>
            </div>
          </div>
        </div>
      )}

      {/* Suggested Users */}
      <div className="bg-white border rounded-lg p-4">
        <h3 className="font-semibold text-gray-800 mb-4">Suggested for you</h3>
        <div className="space-y-3">
          {suggestedUsers.map(suggestedUser => (
            <FollowCard 
              key={suggestedUser.id} 
              user={suggestedUser}
              onFollow={(userId) => {
                // Update local state
                setSuggestedUsers(users => 
                  users.map(u => 
                    u.id === userId 
                      ? { ...u, isFollowing: !u.isFollowing }
                      : u
                  )
                );
              }}
            />
          ))}
        </div>
        
        <button className="text-blue-500 text-sm hover:text-blue-700 mt-3">
          See all suggestions
        </button>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <h4 className="font-semibold text-gray-800 mb-2">Your Activity</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Posts this week</span>
            <span className="font-semibold">3</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Likes received</span>
            <span className="font-semibold">24</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Comments made</span>
            <span className="font-semibold">8</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;