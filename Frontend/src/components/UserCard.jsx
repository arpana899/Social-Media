import React, { useState } from 'react';
import { UserPlus, UserMinus } from 'lucide-react';
import { Card, Button, Avatar } from './UI';
import ApiService from '../services/ApiService';

const UserCard = ({ user, onUpdate }) => {
  const [isFollowing, setIsFollowing] = useState(user.is_following || false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFollow = async () => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await ApiService.followUser(user.id);
      
      if (response.ok) {
        const data = await response.json();
        setIsFollowing(!isFollowing);
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      console.error('Error following user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar
            src={user.profile_picture}
            alt={user.username}
            size="lg"
          />
          <div>
            <h3 className="font-medium text-gray-900">{user.username}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            {user.bio && (
              <p className="text-sm text-gray-600 mt-1">{user.bio}</p>
            )}
            <div className="flex space-x-4 mt-2 text-sm text-gray-500">
              <span>{user.followers_count || 0} followers</span>
              <span>{user.following_count || 0} following</span>
              <span>{user.posts_count || 0} posts</span>
            </div>
          </div>
        </div>
        
        <Button
          onClick={handleFollow}
          disabled={isLoading}
          variant={isFollowing ? 'secondary' : 'primary'}
          className="flex items-center space-x-2"
        >
          {isFollowing ? (
            <>
              <UserMinus size={16} />
              <span>Unfollow</span>
            </>
          ) : (
            <>
              <UserPlus size={16} />
              <span>Follow</span>
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default UserCard;