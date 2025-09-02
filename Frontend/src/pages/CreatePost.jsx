import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Image } from 'lucide-react';
import { Button, Textarea, Card } from '../components/UI';
import ApiService from '../services/ApiService';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleContentChange = (e) => {
    setContent(e.target.value);
    if (error) setError('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError('Image size should be less than 5MB');
        return;
      }
      
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Post content is required');
      return;
    }

    setIsLoading(true);
    try {
      const postData = {
        content: content.trim(),
      };

      // If image is selected, we'd need to handle file upload
      // For now, we'll just send the text content
      const response = await ApiService.createPost(postData);
      
      if (response.ok) {
        navigate('/', { 
          state: { message: 'Post created successfully!' } 
        });
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to create post');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      setError('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button
          onClick={() => navigate(-1)}
          variant="ghost"
          size="sm"
          className="flex items-center space-x-2"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </Button>
        <h1 className="text-2xl font-bold text-gray-900">Create New Post</h1>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {error}
            </div>
          )}

          {/* Content Input */}
          <Textarea
            label="What's on your mind?"
            value={content}
            onChange={handleContentChange}
            placeholder="Share your thoughts, experiences, or anything you'd like to post..."
            rows={6}
            className="resize-none"
            maxLength={500}
          />
          
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>{content.length}/500 characters</span>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Image (Optional)
            </label>
            
            {!imagePreview ? (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer flex flex-col items-center space-y-2"
                >
                  <Image size={32} className="text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Click to upload an image
                  </span>
                  <span className="text-xs text-gray-400">
                    PNG, JPG, GIF up to 5MB
                  </span>
                </label>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <Button
                  type="button"
                  onClick={removeImage}
                  variant="danger"
                  size="sm"
                  className="absolute top-2 right-2"
                >
                  Remove
                </Button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate(-1)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !content.trim()}
              className="min-w-24"
            >
              {isLoading ? 'Posting...' : 'Post'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Tips */}
      <Card className="mt-6 p-4 bg-blue-50 border-blue-200">
        <h3 className="text-sm font-medium text-blue-800 mb-2">
          Tips for great posts:
        </h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Be authentic and share your genuine thoughts</li>
          <li>• Use clear and engaging language</li>
          <li>• Add relevant images to make your post more appealing</li>
          <li>• Keep it respectful and follow community guidelines</li>
        </ul>
      </Card>
    </div>
  );
};

export default CreatePost;