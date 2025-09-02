import React, { useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { Card, Button, Input, Avatar } from './UI';
import ApiService from '../services/ApiService';

const PostCard = ({ post, onUpdate }) => {
  const [liked, setLiked] = useState(post.is_liked || false);
  const [likeCount, setLikeCount] = useState(post.like_count || 0);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);
  const [newComment, setNewComment] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async () => {
    if (isLiking) return;
    
    setIsLiking(true);
    try {
      const response = await ApiService.likePost(post.id);
      
      if (response.ok) {
        const data = await response.json();
        setLiked(!liked);
        setLikeCount(liked ? likeCount - 1 : likeCount + 1);
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      console.error('Error liking post:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || isCommenting) return;

    setIsCommenting(true);
    try {
      const response = await ApiService.commentPost(post.id, newComment.trim());
      
      if (response.ok) {
        const data = await response.json();
        setComments([...comments, data]);
        setNewComment('');
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      console.error('Error commenting on post:', error);
    } finally {
      setIsCommenting(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Card className="mb-4">
      <div className="p-4">
        {/* Post Header */}
        <div className="flex items-center space-x-3 mb-3">
          <Avatar
            src={post.author?.profile_picture}
            alt={post.author?.username || 'User'}
            size="md"
          />
          <div>
            <h3 className="font-medium text-gray-900">
              {post.author?.username || 'Unknown User'}
            </h3>
            <p className="text-sm text-gray-500">
              {post.created_at ? formatDate(post.created_at) : 'Just now'}
            </p>
          </div>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
          {post.image && (
            <img
              src={post.image}
              alt="Post content"
              className="mt-3 rounded-lg max-w-full h-auto"
            />
          )}
        </div>

        {/* Post Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>{likeCount} {likeCount === 1 ? 'like' : 'likes'}</span>
          <span>{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4 py-2 border-t border-gray-200">
          <Button
            onClick={handleLike}
            variant="ghost"
            size="sm"
            disabled={isLiking}
            className={`flex items-center space-x-2 ${
              liked ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
            <span>Like</span>
          </Button>
          
          <Button
            onClick={() => setShowComments(!showComments)}
            variant="ghost"
            size="sm"
            className="flex items-center space-x-2 text-gray-600"
          >
            <MessageCircle size={18} />
            <span>Comment</span>
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 border-t border-gray-200 pt-4">
            {/* Comment Form */}
            <form onSubmit={handleComment} className="mb-4">
              <div className="flex space-x-3">
                <Avatar size="sm" alt="You" />
                <div className="flex-1 flex space-x-2">
                  <Input
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    disabled={!newComment.trim() || isCommenting}
                    className="flex items-center space-x-1"
                  >
                    <Send size={16} />
                  </Button>
                </div>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-3">
              {comments.map((comment, index) => (
                <div key={comment.id || index} className="flex space-x-3">
                  <Avatar
                    src={comment.author?.profile_picture}
                    alt={comment.author?.username || 'User'}
                    size="sm"
                  />
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-lg px-3 py-2">
                      <p className="font-medium text-sm text-gray-900">
                        {comment.author?.username || 'Unknown User'}
                      </p>
                      <p className="text-gray-800 text-sm">{comment.content}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {comment.created_at ? formatDate(comment.created_at) : 'Just now'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default PostCard;