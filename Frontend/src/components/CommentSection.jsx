// src/components/CommentSection.jsx
import React, { useState, useEffect } from 'react';
import { Send, Heart, Trash2, MoreHorizontal } from 'lucide-react';
import API from '../api/API';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get current user
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Load comments
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await API.getComments(postId);
      setComments(response.comments || []);
    } catch (error) {
      console.error('Error fetching comments:', error);
      // For demo purposes, show sample comments
      setComments(getSampleComments());
    } finally {
      setLoading(false);
    }
  };

  // Sample comments for demo
  const getSampleComments = () => [
    {
      id: 1,
      user: {
        id: 7,
        username: 'emma_watson',
        profilePicture: 'https://ui-avatars.com/api/?name=Emma+Watson&background=random'
      },
      content: 'Amazing shot! 📸',
      likes: 2,
      isLiked: false,
      createdAt: '2024-01-15T11:00:00Z'
    },
    {
      id: 2,
      user: {
        id: 8,
        username: 'daniel_craig',
        profilePicture: 'https://ui-avatars.com/api/?name=Daniel+Craig&background=random'
      },
      content: 'Love the colors in this photo!',
      likes: 1,
      isLiked: true,
      createdAt: '2024-01-15T11:15:00Z'
    }
  ];

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    setSubmitting(true);
    
    try {
      const response = await API.addComment(postId, {
        content: newComment.trim()
      });
      
      // Add new comment to the list
      const comment = response.comment || {
        id: Date.now(), // Temporary ID
        user: user,
        content: newComment.trim(),
        likes: 0,
        isLiked: false,
        createdAt: new Date().toISOString()
      };
      
      setComments([comment, ...comments]);
      setNewComment('');
      
    } catch (error) {
      console.error('Error adding comment:', error);
      // For demo purposes, still add the comment locally
      const comment = {
        id: Date.now(),
        user: user,
        content: newComment.trim(),
        likes: 0,
        isLiked: false,
        createdAt: new Date().toISOString()
      };
      setComments([comment, ...comments]);
      setNewComment('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikeComment = async (commentId) => {
    try {
      // Update local state immediately for better UX
      setComments(comments.map(comment => 
        comment.id === commentId 
          ? { 
              ...comment, 
              isLiked: !comment.isLiked,
              likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
            }
          : comment
      ));
      
      // Make API call (implement like comment endpoint)
      // await API.likeComment(commentId);
      
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await API.deleteComment(commentId);
        setComments(comments.filter(comment => comment.id !== commentId));
      } catch (error) {
        console.error('Error deleting comment:', error);
        // For demo purposes, still remove from UI
        setComments(comments.filter(comment => comment.id !== commentId));
      }
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return `${diffInMinutes}m`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d`;
    }
  };

  return (
    <div className="border-t border-gray-100 bg-gray-50">
      {/* Comments List */}
      <div className="max-h-80 overflow-y-auto p-4">
        {loading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
          </div>
        ) : comments.length === 0 ? (
          <p className="text-center text-gray-600 py-4">No comments yet. Be the first to comment!</p>
        ) : (
          <div className="space-y-4">
            {comments.map(comment => (
              <div key={comment.id} className="flex gap-3">
                <img
                  src={comment.user.profilePicture}
                  alt={comment.user.username}
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="bg-white rounded-lg px-3 py-2">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-gray-800">
                        {comment.user.username}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-800">{comment.content}</p>
                  </div>
                  
                  {/* Comment Actions */}
                  <div className="flex items-center gap-4 mt-1 ml-3">
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center gap-1 text-xs transition-colors ${
                        comment.isLiked 
                          ? 'text-red-500 hover:text-red-600' 
                          : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-3 h-3 ${comment.isLiked ? 'fill-current' : ''}`} />
                      {comment.likes > 0 && <span>{comment.likes}</span>}
                    </button>
                    
                    <button className="text-xs text-gray-500 hover:text-gray-700">
                      Reply
                    </button>
                    
                    {user && user.id === comment.user.id && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="text-xs text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Comment Form */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmitComment} className="flex gap-3">
          <img
            src={user?.profilePicture || `https://ui-avatars.com/api/?name=${user?.username}&background=random`}
            alt="Your profile"
            className="w-8 h-8 rounded-full flex-shrink-0"
          />
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              disabled={submitting}
            />
            <button
              type="submit"
              disabled={submitting || !newComment.trim()}
              className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors"
            >
              {submitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CommentSection;