from django.urls import path
from MyUser.views import (
    # greeting,
    # user_greeting, 
    # check_eligible, 
    register, 
    login, 
    get_all_users, 
    # get_by_id, 
    # get_by_name, 
    # filter_by_username
)
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    # Public endpoints
    # path('greeting/', greeting, name='greeting'),
    # path('user_greeting/', user_greeting, name='user_greeting'),
    # path('check_eligible/', check_eligible, name='check_eligible'),
    
    # Authentication endpoints
    path('register/', register, name='register'),   # Register and get tokens
    path('login/', login, name='login'),           # Login and get tokens
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'), # Refresh JWT
    
    # User data endpoints (protected)
    path('get_all_users/', get_all_users, name='get_all_users'),
    # path('get_user_by_id/<int:user_id>/', get_by_id, name='get_by_id'),
    # path('get_user_by_name/<str:username>/', get_by_name, name='get_by_name'),
    # path('filter_by_username/', filter_by_username, name='filter_by_username'),
]
