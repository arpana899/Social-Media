from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView
from .views import PostViewSet, follow_user, like_post, comment_post
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'posts', PostViewSet)

urlpatterns = [
    path('', include(router.urls)), 
    path('follow/<int:user_id>/', follow_user, name='follow-user'),
    path('like/<int:post_id>/', like_post, name='like-post'),
    path('comment/<int:post_id>/', comment_post, name='comment_post'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

]

