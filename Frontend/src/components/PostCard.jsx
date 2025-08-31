// src/components/PostCard.jsx
import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, MoreHorizontal } from 'lucide-react';
import CommentSection from './CommentSection';

const PostCard = ({ post, onLike }) => {
  const [showComments, setShowComments] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Post by ${post.user.username}`,
        text: post.content,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={post.user.profilePicture}
            alt={post.user.username}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h4 className="font-semibold text-gray-800">{post.user.username}</h4>
            <p className="text-sm text-gray-600">{formatTime(post.createdAt)}</p>
          </div>
        </div>
        
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-600" />
          </button>
          
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-10">
              <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                Report Post
              </button>
              <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                Hide Post
              </button>
              <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors">
                Unfollow {post.user.username}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-800 leading-relaxed">{post.content}</p>
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="px-4 pb-3">
          <img
            src={post.image}
            alt="Post content"
            className="w-full rounded-lg object-cover max-h-96"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Like Button */}
            <button
              onClick={() => onLike(post.id)}
              className={`flex items-center gap-2 transition-colors ${
                post.isLiked 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart 
                className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} 
              />
              <span className="text-sm font-medium">{post.likes}</span>
            </button>

            {/* Comment Button */}
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{post.comments}</span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors"
            >
              <Share className="w-5 h-5" />
            </button>
          </div>

          {/* Bookmark Button */}
          <button className="text-gray-600 hover:text-yellow-500 transition-colors">
            <Bookmark className="w-5 h-5" />
          </button>
        </div>

        {/* Like Count */}
        {post.likes > 0 && (
          <div className="mt-2">
            <p className="text-sm text-gray-600">
              {post.likes === 1 ? '1 like' : `${post.likes} likes`}
            </p>
          </div>
        )}
      </div>

      {/* Comments Section */}
      {showComments && (
        <CommentSection postId={post.id} />
      )}

      {/* Quick Comment Input */}
      <div className="px-4 py-3 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <img
            src={JSON.parse(localStorage.getItem('user') || '{}').profilePicture || 
                 `https://ui-avatars.com/api/?name=${JSON.parse(localStorage.getItem('user') || '{}').username}&background=random`}
            alt="Your profile"
            className="w-8 h-8 rounded-full"
          />
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                // Handle comment submission
                console.log('Comment:', e.target.value);
                e.target.value = '';
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PostCard;