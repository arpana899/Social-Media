import React, { useState, useEffect } from 'react';
import { Edit, Camera, MapPin, Calendar, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';
import { Button, Input, Textarea, Card, Avatar, Loading } from '../components/UI';
import ApiService from '../services/ApiService';

const Profile = () => {
  const { user } = useAuth();
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    bio: '',
    location: '',
  });
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchUserData();
    fetchUserPosts();
  }, []);

  const fetchUserData = async () => {
    // In a real app, you'd fetch user profile data from the backend
    // For now, we'll use mock data
    setProfileData({
      first_name: user?.first_name || 'John',
      last_name: user?.last_name || 'Doe',
      email: user?.email || 'john@example.com',
      bio: user?.bio || 'Welcome to my profile! I love sharing interesting content.',
      location: user?.location || 'New York, USA',
    });
  };

  const fetchUserPosts = async () => {
    try {
      const response = await ApiService.getPosts();
      
      if (response.ok) {
        const data = await response.json();
        // Filter posts by current user (in a real app, you'd have a specific endpoint)
        const allPosts = data.results || data || [];
        const myPosts = allPosts.filter(post => post.author?.username === user?.username);
        setUserPosts(myPosts);
      }
    } catch (error) {
      console.error('Error fetching user posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    
    try {
      // In a real app, you'd call an API to update profile
      // For now, we'll just simulate the update
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEditMode(false);
      // Show success message
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    fetchUserData(); // Reset form data
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loading size="lg" />
          <p className="mt-2 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="flex items-start space-x-6">
            {/* Profile Picture */}
            <div className="relative">
              <Avatar
                src={user?.profile_picture}
                alt={`${profileData.first_name} ${profileData.last_name}`}
                size="xl"
              />
              <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                <Camera size={16} />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              {!editMode ? (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h1 className="text-2xl font-bold text-gray-900">
                      {profileData.first_name} {profileData.last_name}
                    </h1>
                    <Button
                      onClick={() => setEditMode(true)}
                      variant="ghost"
                      size="sm"
                      className="flex items-center space-x-2"
                    >
                      <Edit size={16} />
                      <span>Edit Profile</span>
                    </Button>
                  </div>
                  
                  <p className="text-gray-600 mb-3">@{user?.username}</p>
                  
                  {profileData.bio && (
                    <p className="text-gray-800 mb-3">{profileData.bio}</p>
                  )}
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    {profileData.email && (
                      <div className="flex items-center space-x-1">
                        <Mail size={16} />
                        <span>{profileData.email}</span>
                      </div>
                    )}
                    {profileData.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin size={16} />
                        <span>{profileData.location}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>Joined January 2024</span>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      name="first_name"
                      value={profileData.first_name}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      label="Last Name"
                      name="last_name"
                      value={profileData.last_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    required
                  />
                  
                  <Input
                    label="Location"
                    name="location"
                    value={profileData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., New York, USA"
                  />
                  
                  <Textarea
                    label="Bio"
                    name="bio"
                    value={profileData.bio}
                    onChange={handleInputChange}
                    placeholder="Tell us about yourself..."
                    rows={3}
                  />
                  
                  <div className="flex justify-end space-x-3">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleCancelEdit}
                      disabled={isUpdating}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isUpdating}
                    >
                      {isUpdating ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Profile Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{userPosts.length}</div>
              <div className="text-sm text-gray-600">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-600">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-600">Following</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Posts Section */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">My Posts</h2>
        
        {userPosts.length === 0 ? (
          <Card className="p-8">
            <div className="text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-4">Share your first post to get started!</p>
              <Button onClick={() => window.location.href = '/create-post'}>
                Create Post
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            {userPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onUpdate={fetchUserPosts}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;