// src/components/FollowCard.jsx
import React, { useState } from 'react';
import { UserPlus, UserMinus } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../api/API';

const FollowCard = ({ user, onFollow }) => {
  const [loading, setLoading] = useState(false);
  const [isFollowing, setIsFollowing] = useState(user.isFollowing);

  const handleFollowToggle = async () => {
    setLoading(true);
    
    try {
      if (isFollowing) {
        await API.unfollowUser(user.id);
      } else {
        await API.followUser(user.id);
      }
      
      setIsFollowing(!isFollowing);
      onFollow && onFollow(user.id);
    } catch (error) {
      console.error('Error toggling follow:', error);
      // For demo purposes, still toggle the state even if API fails
      setIsFollowing(!isFollowing);
      onFollow && onFollow(user.id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link to={`/profile/${user.id}`}>
          <img
            src={user.profilePicture}
            alt={user.username}
            className="w-10 h-10 rounded-full hover:ring-2 hover:ring-blue-300 transition-all"
          />
        </Link>
        <div className="flex-1">
          <Link 
            to={`/profile/${user.id}`}
            className="hover:underline"
          >
            <h4 className="font-semibold text-gray-800 text-sm">
              {user.username}
            </h4>
          </Link>
          <p className="text-xs text-gray-600">
            {user.followers} {user.followers === 1 ? 'follower' : 'followers'}
          </p>
        </div>
      </div>
      
      <button
        onClick={handleFollowToggle}
        disabled={loading}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
          isFollowing
            ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            : 'bg-blue-500 text-white hover:bg-blue-600'
        }`}
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <>
            {isFollowing ? (
              <>
                <UserMinus className="w-4 h-4" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                Follow
              </>
            )}
          </>
        )}
      </button>
    </div>
  );
};

export default FollowCard;