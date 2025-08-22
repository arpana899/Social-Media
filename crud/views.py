from django.shortcuts import render
from rest_framework import viewsets, permissions
from .serializer import PostSerializer, CommentSerializer
from django.contrib.auth.models import User
from .models import Post, Follow, Like, Comment
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
# Create your views here.
class PostViewSet(viewsets.ModelViewSet):
    queryset= Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user) 


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def follow_user(request, user_id):
    target_user = get_object_or_404(User, id=user_id)
     
    if request.user == target_user:
        return Response({"error": "You cannot follow yourself"}, status=status.HTTP_400_BAD_REQUEST)
    
    follow, created = Follow.objects.get_or_create(follower=request.user, following=target_user)
    if not created:
        follow.delete()
        return Response({"message": "Unfollowed"}, status=status.HTTP_200_OK)
    return Response({"message": "Followed"}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def like_post(request, post_id):
    post = get_object_or_404(Post, id=post_id)

    like, created = Like.objects.get_or_create(user=request.user, post=post)
    if not created:
        like.delete()
        return Response({"message": "Unliked"}, status=status.HTTP_200_OK)
    return Response({"message": "Liked"}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def comment_post(request, post_id):
    post = get_object_or_404(Post, id=post_id)
    
    content = request.data.get('content')  # Get the comment text
    if not content:
        return Response({"error": "Content is required"}, status=400)

    comment = Comment.objects.create(user=request.user, post=post, content=content)
    
    serializer = CommentSerializer(comment)
    return Response(serializer.data, status=201)