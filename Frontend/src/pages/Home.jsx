// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import PostCard from '../components/PostCard';
import { Plus } from 'lucide-react';
import API from '../api/API';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Fetch posts
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await API.getPosts();
      setPosts(response.posts || []);
    } catch (err) {
      setError('Failed to load posts');
      console.error('Error fetching posts:', err);
      // For demo purposes, show sample posts if API fails
      setPosts(getSamplePosts());
    } finally {
      setLoading(false);
    }
  };

  // Sample posts for demo (remove when you have real data)
  const getSamplePosts = () => [
    {
      id: 1,
      user: {
        id: 2,
        username: 'jane_doe',
        profilePicture: 'https://ui-avatars.com/api/?name=Jane+Doe&background=random'
      },
      content: 'Beautiful sunset today! 🌅',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop',
      likes: 15,
      comments: 3,
      createdAt: '2024-01-15T10:30:00Z',
      isLiked: false
    },
    {
      id: 2,
      user: {
        id: 3,
        username: 'john_smith',
        profilePicture: 'https://ui-avatars.com/api/?name=John+Smith&background=random'
      },
      content: 'Working on my new project. Exciting times ahead! 💻',
      likes: 8,
      comments: 1,
      createdAt: '2024-01-15T08:15:00Z',
      isLiked: true
    }
  ];

  const handleLike = async (postId) => {
    try {
      const post = posts.find(p => p.id === postId);
      if (post.isLiked) {
        await API.unlikePost(postId);
      } else {
        await API.likePost(postId);
      }
      
      // Update local state
      setPosts(posts.map(p => 
        p.id === postId 
          ? { 
              ...p, 
              isLiked: !p.isLiked,
              likes: p.isLiked ? p.likes - 1 : p.likes + 1
            }
          : p
      ));
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto flex pt-16">
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 px-6 py-6">
          <div className="max-w-2xl mx-auto">
            {/* Welcome Message */}
            {user && (
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl mb-6">
                <h2 className="text-2xl font-bold mb-2">
                  Welcome back, {user.username}! 🎉
                </h2>
                <p className="opacity-90">
                  Check out what's happening in your network
                </p>
              </div>
            )}

            {/* Create Post Button */}
            <div className="bg-white rounded-xl p-6 shadow-sm border mb-6">
              <div className="flex items-center gap-4">
                <img
                  src={user?.profilePicture || `https://ui-avatars.com/api/?name=${user?.username}&background=random`}
                  alt={user?.username}
                  className="w-10 h-10 rounded-full"
                />
                <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-left px-4 py-3 rounded-full transition-colors">
                  What's on your mind, {user?.username}?
                </button>
                <button className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition-colors">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : error ? (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No posts yet</h3>
                <p className="text-gray-600 mb-4">Be the first to share something with your network!</p>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors">
                  Create Post
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {posts.map(post => (
                  <PostCard 
                    key={post.id} 
                    post={post} 
                    onLike={handleLike}
                  />
                ))}
              </div>
            )}

            {/* Load More Button */}
            {posts.length > 0 && (
              <div className="text-center mt-8">
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg transition-colors">
                  Load More Posts
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;